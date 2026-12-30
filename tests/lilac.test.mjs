import test from 'node:test'
import assert from 'node:assert/strict'
import { Matrix4, Mesh, Texture, Vector3 } from 'three'
import { exhibit, profile } from '../src/botany/catalogue.ts'

function study(name) {
  const index = profile(name).variants.indexOf('Lilac')
  assert.ok(index >= 0)
  const clock = {}
  const plant = exhibit(name, index, new Texture(), { value: 1 }, clock)
  const stages = Object.fromEntries(profile(name, index).stages.map(([age, key]) => [key, age]))
  return { plant, stages, seek: age => clock.seek(age, 0) }
}

function pos(mesh, i, y = 0) {
  const matrix = new Matrix4()
  mesh.getMatrixAt(i, matrix)
  return new Vector3(0, y, 0).applyMatrix4(matrix)
}

// The last four grids are the lips, ordered tip to foot. In both levels
// of detail the central rib runs along the middle column of each grid.
function lips(mesh, rows, columns) {
  const stride = columns+1
  const grid = (rows+1)*stride
  return Array.from({ length: 4 }, (_, i) => {
    const first = mesh.geometry.attributes.position.count - (4-i)*grid
    const point = (r, c = columns/2) => mesh.getVertexPosition(first+r*stride+c, new Vector3())
    return { point, tip: point(0), foot: point(rows) }
  })
}

test('Lilac opens four touching lobes around one fixed tube', () => {
  const { plant, seek, stages } = study('Flower study')
  const flower = plant.getObjectByName('Lilac floret')
  seek(stages.Bud)
  const closed = lips(flower, 40, 40)
  for (const [i, lip] of closed.entries()) {
    assert.ok(lip.tip.y > 1.3)
    const next = closed[(i+1)%4]
    for (let r = 0; r <= 40; r++) assert.ok(lip.point(r, 40).distanceTo(next.point(r, 0)) < 1e-5)
  }
  seek(stages.Opening)
  const middle = lips(flower, 40, 40)
  seek(stages.Bloom)
  const radius = v => Math.hypot(v.x, v.z)
  for (const [i, lip] of lips(flower, 40, 40).entries()) {
    assert.ok(radius(lip.tip) > 0.75)
    assert.ok(radius(middle[i].tip) > 0.3 && radius(middle[i].tip) < radius(lip.tip))
    assert.ok(lip.foot.distanceTo(closed[i].foot) < 1e-6)
    assert.ok(lip.foot.distanceTo(middle[i].foot) < 1e-6)
  }
})

test('Lilac establishes opposite leaves and grows each fork before its buds', () => {
  const { plant, seek, stages } = study('Stem study')
  const branches = plant.getObjectByName('Lilac branches')
  const flowers = plant.getObjectByName('Lilac florets')
  seek(stages.Leaves)
  assert.equal(branches.count, 0)
  assert.equal(flowers.count, 0)
  const leaves = plant.children.filter(o => o.name.startsWith('Leaf '))
  assert.equal(leaves.length, 8)
  for (let i = 0; i < leaves.length; i += 2) {
    const a = leaves[i], b = leaves[i+1]
    assert.ok(a.visible && b.visible && a.position.equals(b.position))
    const axis = leaf => new Vector3(0, 1, 0).applyQuaternion(leaf.quaternion)
    assert.ok(axis(a).dot(axis(b)) < -0.5)
  }
  seek(0.47)
  assert.ok(branches.count > 0 && flowers.count === 0)
  for (const age of [0.5, 0.56, stages.Buds, stages.Opening, stages.Bloom]) {
    seek(age)
    assert.ok(flowers.count > 0)
    const ends = [leaves.at(-1).position]
    const attached = point => ends.some(end => end.distanceTo(point) < 1e-5)
    for (let i = 0; i < branches.count; i++) {
      assert.ok(attached(pos(branches, i)))
      ends.push(pos(branches, i, 1))
    }
    for (let i = 0; i < flowers.count; i++) assert.ok(attached(pos(flowers, i)))
  }
})

test('Lilac opens up the panicle in waves, shares the close-up folds and rewinds', () => {
  const { plant, seek, stages } = study('Stem study')
  const close = study('Flower study')
  const floret = close.plant.getObjectByName('Lilac floret')
  const flowers = plant.getObjectByName('Lilac florets')
  const sample = new Mesh(flowers.geometry, flowers.material)
  const snapshot = () => [flowers.instanceMatrix.array.slice(), flowers.instanceColor.array.slice(),
    flowers.morphTexture.image.data.slice()]
  seek(0.54)
  const early = flowers.count
  seek(stages.Opening)
  assert.ok(early > 0 && early < flowers.count)
  assert.ok(flowers.count > 200)
  assert.equal(flowers.morphTexture.image.height, flowers.count)
  const opening = snapshot()
  const centres = []
  let buds = 0, spreading = 0, open = 0
  for (let i = 0; i < flowers.count; i++) {
    flowers.getMorphAt(i, sample)
    const weights = sample.morphTargetInfluences
    const age = weights.reduce((sum, w, j) => sum + w*(j+1)/weights.length, 0)
    const mouth = pos(flowers, i, 0.8)
    assert.ok(centres.every(other => mouth.distanceTo(other) > 0.17))
    centres.push(mouth)
    if (age === 0) buds++
    else if (age === 1) open++
    else spreading++
    if (mouth.y > 1.65) assert.ok(age < 0.4)
    if (mouth.y < 0.55) assert.ok(age > 0.4)
    close.seek(age)
    const large = lips(floret, 40, 40)
    for (const [j, lip] of lips(sample, 10, 6).entries()) {
      assert.ok(lip.tip.distanceTo(large[j].tip) < 1e-5)
      assert.ok(lip.foot.distanceTo(large[j].foot) < 1e-5)
    }
  }
  assert.ok(buds > 0 && spreading > 0 && open > 0)
  seek(stages.Bloom)
  const bloom = snapshot()
  assert.deepEqual(bloom[0], opening[0])
  assert.notDeepEqual(bloom[1], opening[1])
  assert.notDeepEqual(bloom[2], opening[2])
  seek(stages.Shoot)
  assert.equal(flowers.count, 0)
  seek(stages.Opening)
  assert.deepEqual(snapshot(), opening)
})
