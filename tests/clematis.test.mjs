import test from 'node:test'
import assert from 'node:assert/strict'
import { Matrix4, Texture, Vector3 } from 'three'
import { exhibit, profile } from '../src/botany/catalogue.ts'

function study(name) {
  const index = profile(name).variants.indexOf('Clematis')
  assert.ok(index >= 0)
  const clock = {}
  const plant = exhibit(name, index, new Texture(), { value: 1 }, clock)
  const stages = Object.fromEntries(profile(name, index).stages.map(([time, label]) => [label, time]))
  return { plant, stages, seek: time => clock.seek(time, 0) }
}

const sepals = head => head.children.filter(c => c.name.startsWith('Clematis sepal '))
const radial = v => Math.hypot(v.x, v.z)
function spine(mesh) {
  const { widthSegments: w, heightSegments: h } = mesh.geometry.parameters
  return Array.from({ length: h+1 }, (_, j) =>
    new Vector3().fromBufferAttribute(mesh.geometry.attributes.position, (h-j)*(w+1) + w/2))
}

test('Clematis opens the eight sides of its closed bud while keeping their feet and lengths', () => {
  const { plant, seek, stages } = study('Flower study')
  const blades = sepals(plant)
  assert.equal(blades.length, 8)
  const length = path => path.slice(1).reduce((sum, p, i) => sum + p.distanceTo(path[i]), 0)
  seek(stages.Bud)
  const closed = blades.map(spine)
  for (const [i, path] of closed.entries()) {
    const back = plant.getObjectByName('Clematis keel '+i)
    assert.equal(back.geometry.attributes.position, blades[i].geometry.attributes.position)
    assert.ok(radial(path.at(-1)) < 1e-5 && path.at(-1).y > 0.8)
  }
  seek(0.35)
  const tips = blades.map(b => radial(spine(b).at(-1)))
  assert.ok(Math.min(...tips.filter((_,i) => i%2 === 0)) > Math.max(...tips.filter((_,i) => i%2)))
  seek(stages.Opening)
  const opening = blades.map(spine)
  seek(stages.Bloom)
  for (const [i, blade] of blades.entries()) {
    const open = spine(blade)
    assert.ok(radial(open.at(-1)) > 0.98)
    for (const path of [opening[i], open]) {
      assert.ok(Math.abs(length(path) - length(closed[i])) < 0.005)
      assert.ok(path[0].equals(closed[i][0]))
    }
  }
  seek(stages.Opening)
  assert.deepEqual(blades.map(spine), opening)
})

test('the stamen brush spreads while each anther remains seated on its filament', () => {
  const { plant, seek } = study('Flower study')
  const threads = plant.getObjectByName('Clematis filaments')
  const tips = plant.getObjectByName('Clematis anthers')
  assert.equal(threads.count, tips.count)
  const matrix = new Matrix4()
  const spread = age => {
    seek(age)
    let reach = 0
    for (let i = 0; i < threads.count; i++) {
      threads.getMatrixAt(i, matrix)
      const end = new Vector3(0, 1, 0).applyMatrix4(matrix)
      tips.getMatrixAt(i, matrix)
      reach = Math.max(reach, radial(new Vector3().setFromMatrixPosition(matrix)))
      assert.ok(end.applyMatrix4(matrix.invert()).length() < 1)
    }
    return reach
  }
  assert.ok(spread(1) > 2*spread(0))
})

test('three leaf stalks wind around the stake and carry their leaves clear of the wood', () => {
  const { plant, seek } = study('Stem study')
  const stake = plant.getObjectByName('Stake')
  const { radiusTop, height } = stake.geometry.parameters
  const gap = v => Math.hypot(v.x-stake.position.x, v.z-stake.position.z) - radiusTop
  const grips = plant.children.filter(c => c.name.startsWith('Gripping petiole '))
  assert.equal(grips.length, 3)
  for (const grip of grips) {
    const { path, radius } = grip.geometry.parameters
    const points = path.getSpacedPoints(100)
    assert.ok(points.every(v => gap(v) >= radius-0.0001))
    assert.ok(points.filter(v => gap(v) < radius+0.001).length > 40)
  }
  const v = new Vector3()
  for (const age of [0.12, 0.16, 0.21, 0.29, 0.34, 0.42, 0.5, 1]) {
    seek(age)
    for (const grip of grips) {
      const leaf = plant.getObjectByName('Leaf 0.'+grip.name.split(' ').at(-1)+'.1')
      assert.equal(leaf.visible, grip.visible)
      if (!grip.visible) continue
      const { path, tubularSegments, radialSegments } = grip.geometry.parameters
      const reach = grip.geometry.drawRange.count/(tubularSegments*radialSegments*6)
      assert.ok(leaf.position.distanceTo(path.getPointAt(reach)) <= path.getLength()/tubularSegments + 1e-5)
    }
    for (const leaf of plant.children.filter(c => c.visible && c.name.startsWith('Leaf '))) {
      leaf.updateMatrix()
      for (const mesh of leaf.children) {
        for (let i = 0; i < mesh.geometry.attributes.position.count; i++) {
          mesh.getVertexPosition(i, v).applyMatrix4(leaf.matrix)
          if (v.y < stake.position.y + height/2) assert.ok(gap(v) > 0)
        }
      }
    }
  }
})

test('the climber carries the close-up motion on three separately timed, outward-facing stalks', () => {
  const { plant, stages, seek } = study('Stem study')
  const close = study('Flower study')
  const heads = [5, 3, 7].map(n => plant.getObjectByName('Clematis '+n))
  seek(stages.Climb)
  assert.ok(heads.every(head => !head.visible))
  seek(stages.Buds)
  assert.ok(heads.every(head => head.visible))
  const pose = age => {
    seek(age)
    return heads.map(head => [head.position.toArray(), head.quaternion.toArray(), sepals(head).map(spine)])
  }
  const opening = pose(stages.Opening)
  const extent = head => radial(spine(sepals(head)[0]).at(-1))
  assert.ok(extent(heads[0]) > 0.8 && extent(heads[1]) < 0.3 && extent(heads[2]) < 0.01)
  pose(stages.Bloom)
  assert.ok(extent(heads[1]) > 1 && extent(heads[2]) < 0.2)
  const axes = heads.map(head => new Vector3(0, 1, 0).applyQuaternion(head.quaternion))
  for (const [i, head] of heads.entries()) {
    const node = [5, 3, 7][i]
    const path = plant.getObjectByName('Clematis stalk '+node).geometry.parameters.path
    assert.ok(path.getPointAt(0).distanceTo(plant.getObjectByName('Leaf 0.'+node+'.0').position) < 1e-6)
    assert.ok(path.getPointAt(1).distanceTo(head.position) < 1e-6)
    assert.ok(path.getTangentAt(1).dot(axes[i]) > 0.999)
    assert.ok(axes.slice(i+1).every(other => axes[i].angleTo(other) > 0.35))
  }
  for (const age of [0, 0.45, 0.6, 1]) {
    seek(0.71+0.28*age)
    close.seek(age)
    const large = sepals(close.plant)
    for (const [i, blade] of sepals(heads[0]).entries()) {
      assert.ok(spine(blade).at(-1).distanceTo(spine(large[i]).at(-1)) < 0.01)
    }
  }
  seek(0)
  assert.deepEqual(pose(stages.Opening), opening)
})
