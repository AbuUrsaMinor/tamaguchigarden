import test from 'node:test'
import assert from 'node:assert/strict'
import { forestFloor, ground } from '../src/botany/forestFloor.ts'
import { dewcaps, whispergrass } from '../src/botany/undergrowth.ts'
import { meadow } from '../src/botany/meadow.ts'

test('the meadow repeats across visits and fits the instance buffers', () => {
  const first = meadow()
  const second = meadow()
  assert.ok(first.children.length > 0)
  first.children.forEach((batch, i) => {
    if (!batch.isInstancedMesh) {
      const { position, normal, color } = batch.geometry.attributes
      assert.ok(position.array.every(Number.isFinite) && normal.array.every(Number.isFinite))
      assert.ok(color.array.every(Number.isFinite))
      assert.ok(batch.geometry.drawRange.count <= batch.geometry.index.count)
      assert.deepEqual(position.array, second.children[i].geometry.attributes.position.array)
      return
    }
    assert.ok(batch.count > 0 && batch.count <= batch.instanceMatrix.count)
    assert.ok(batch.instanceMatrix.array.every(Number.isFinite))
    assert.ok(batch.geometry.attributes.position.array.every(Number.isFinite))
    assert.equal(batch.count, second.children[i].count)
    assert.deepEqual(batch.instanceMatrix.array, second.children[i].instanceMatrix.array)
    assert.deepEqual(batch.instanceColor.array, second.children[i].instanceColor.array)
  })
})

test('Velvetmoss starts with Tufts and returns to the same patch after comparisons', () => {
  const { group, setMoss } = forestFloor()
  const shoots = group.getObjectByName('Velvetmoss')
  const rock = group.getObjectByName('rock').geometry.attributes.position
  const snapshot = () => ({
    shoots: shoots.instanceMatrix.array.slice(0, shoots.count * 16),
    colours: shoots.instanceColor.array.slice(0, shoots.count * 3),
    rock: rock.array.slice(),
  })
  const original = snapshot()
  const tufts = shoots.count
  assert.ok(tufts > 0)
  assert.ok(original.shoots.every(Number.isFinite))
  setMoss('Cushions')
  const cushions = shoots.count
  assert.ok(cushions > tufts)
  setMoss('Carpet')
  assert.ok(shoots.count > cushions)
  assert.ok(shoots.count < shoots.instanceMatrix.count, 'avoid truncating coverage')
  setMoss('Tufts')
  assert.deepEqual(snapshot(), original)
})

test('the breeze changes blade angles while grass stays rooted in the terrain', () => {
  const { grass, breeze } = whispergrass()
  const positions = grass.children.map(bunch => bunch.position.clone())
  const angles = () => grass.children.map(bunch => bunch.rotation.z)
  breeze(0)
  const initial = angles()
  breeze(2)
  assert.notDeepEqual(angles(), initial)
  assert.ok(angles().every(a => Math.abs(a) < 0.07))
  grass.children.forEach(({ position }, i) => {
    assert.deepEqual(position, positions[i])
    assert.ok(Math.abs(position.y - ground(position.x, position.z)) < 0.07)
  })
  breeze(0)
  assert.deepEqual(angles(), initial)
})

test('each Dewcap grows from the ground to the centre of its cap', () => {
  const cluster = dewcaps()
  const stalks = cluster.children.filter(child => child.isMesh)
  const caps = cluster.children.filter(child => child.isGroup)
  assert.equal(stalks.length, 6)
  assert.equal(stalks.length, caps.length)
  stalks.forEach(({ geometry }, i) => {
    const stem = geometry.parameters.path
    const base = stem.getPoint(0)
    assert.ok(base.y <= ground(base.x, base.z))
    assert.ok(stem.getPoint(1).distanceTo(caps[i].position) < 1e-6)
    assert.ok(caps[i].children[0].geometry.attributes.position.array.every(Number.isFinite))
  })
})

test('Velvetmoss spreads in patches before the tufts fill out at fixed positions', () => {
  const { group, growMoss } = forestFloor(true)
  const tufts = group.getObjectByName('Velvetmoss')
  const film = group.getObjectByName('rock').geometry.attributes.color.array
  const matrices = tufts.instanceMatrix.array
  const mature = matrices.slice()
  const covered = film.slice()
  const grow = growMoss()
  grow(0)
  assert.notDeepEqual(film, covered)
  const bare = film.slice()
  grow(0.33)
  assert.notDeepEqual(film, bare)
  assert.notDeepEqual(film, covered)
  const early = matrices.slice()
  let open = 0
  for (let i = 0; i < tufts.count; i++) {
    const at = i*16
    assert.deepEqual(early.slice(at+12, at+15), mature.slice(at+12, at+15))
    if (early[at+5]) open++
  }
  assert.ok(open > 0 && open < tufts.count)
  grow(1)
  assert.deepEqual(matrices, mature)
  assert.deepEqual(film, covered)
  grow(0.33)
  assert.deepEqual(matrices, early)
})

test('Whispergrass adds separate rooted blades before the stalks and seeds', () => {
  const { grass, seek } = whispergrass(true)
  const [leaves, ear] = grass.children
  const [stem, seeds] = ear.children
  const pos = leaves.geometry.attributes.position
  const mature = pos.array.slice()
  seek(0.2)
  const early = pos.array.slice()
  let visible = 0
  const stride = pos.count/57
  assert.ok(stride >= 3*40)
  for (let i = 0; i < pos.count; i += stride) {
    assert.deepEqual(early.slice(i*3,i*3+9), mature.slice(i*3,i*3+9))
    if (pos.getY(i+stride-2) > 0) visible++
  }
  assert.ok(visible > 0 && visible < pos.count/stride)
  assert.equal(ear.visible, false)
  seek(0.6)
  assert.ok(ear.visible && stem.geometry.drawRange.count > 0)
  assert.ok(stem.geometry.drawRange.count < stem.geometry.index.count)
  assert.equal(seeds.instanceMatrix.array[0], 0)
  seek(1)
  assert.deepEqual(pos.array, mature)
  assert.equal(stem.geometry.drawRange.count, stem.geometry.index.count)
  assert.ok(seeds.instanceMatrix.array[0] > 0)
  seek(0.2)
  assert.deepEqual(pos.array, early)
})

test('Dewcap bells unroll their rims and expose the gills before fading', () => {
  const steps = []
  const cluster = dewcaps(steps, true)
  const hood = cluster.children[1]
  const bell = hood.children[0]
  steps[0]({ height: 0.6, width: 0.35, fade: 0 })
  assert.deepEqual(bell.morphTargetInfluences, [1, 0])
  const edge = (bell.geometry.parameters.widthSegments + 1)*17
  const closed = bell.geometry.morphAttributes.position[0]
  const mature = bell.geometry.attributes.position
  assert.ok(closed.getX(edge) < mature.getX(edge)*0.4)
  assert.ok(closed.getY(edge) < mature.getY(edge))
  steps[0]({ height: 1, width: 1, fade: 0 })
  assert.deepEqual(bell.morphTargetInfluences, [0, 0])
  steps[0]({ height: 0.4, width: 0.62, fade: 0.6 })
  assert.equal(bell.morphTargetInfluences[1], 0.6)
})

test('a rosette adds folded leaves around a fixed centre and opens each in place', () => {
  const steps = []
  const rosette = meadow(steps, 'Rosette').getObjectByName('Rosettes')
  const seek = steps[0]
  seek(0.2)
  const young = rosette.count
  const first = rosette.instanceMatrix.array.slice(0, 16)
  const folds = rosette.morphTexture.image.data
  const pose = folds.slice(0, 6)
  seek(1)
  assert.ok(young > 0 && young < rosette.count)
  assert.equal(rosette.count, 11)
  assert.notDeepEqual(folds.slice(0, 6), pose)
  assert.deepEqual(rosette.instanceMatrix.array.slice(12, 15), first.slice(12, 15))
  seek(0.2)
  assert.deepEqual(folds.slice(0, 6), pose)
  assert.deepEqual(rosette.instanceMatrix.array.slice(0, 16), first)
})
