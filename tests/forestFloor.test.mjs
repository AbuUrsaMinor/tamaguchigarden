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
