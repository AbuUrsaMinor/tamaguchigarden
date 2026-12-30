import test from 'node:test'
import assert from 'node:assert/strict'
import { Matrix4, Texture, Vector3 } from 'three'
import { exhibit, profile } from '../src/botany/catalogue.ts'
import { disposeMeshes } from '../src/rendering/living.ts'

function study(name) {
  const index = profile(name).variants.indexOf('Dandelion')
  assert.ok(index >= 0)
  const clock = {}
  const plant = exhibit(name, index, new Texture(), { value: 1 }, clock)
  const stages = Object.fromEntries(profile(name, index).stages.map(([time, label]) => [label, time]))
  const part = name => plant.getObjectByName('Dandelion '+name)
  return { plant, part, stages, seek: time => clock.seek(time, 0) }
}

function at(mesh, i, y = 0) {
  const m = new Matrix4()
  mesh.getMatrixAt(i, m)
  return new Vector3(0, y, 0).applyMatrix4(m)
}

function distanceFromCentre(point, mesh) {
  return point.clone().sub(mesh.position).divide(mesh.scale).length()
}

test('the outer rays lead, then the bracts close again over the spent florets', () => {
  const { plant, part, stages, seek } = study('Flower study')
  const rays = part('rays')
  const bracts = plant.children.filter(c => c.name === 'Inner bract')
  const tip = b => b.getVertexPosition(4, new Vector3())
  seek(stages.Bud)
  assert.ok(bracts.every(b => tip(b).y > 0.48))
  const sites = Array.from({ length: rays.count }, (_, i) => at(rays, i))
  assert.ok(sites.every(site => Math.abs(distanceFromCentre(site, part('receptacle')) - 1) < 1e-5))
  seek(stages.Opening)
  const open = i => rays.morphTexture.image.data[i*2+1]
  assert.ok(open(0) < 0.05 && open(rays.count-1) > 0.7)
  seek(stages.Bloom)
  assert.ok(bracts.every(b => tip(b).y < 0))
  const colour = rays.instanceColor.array.slice()
  seek(stages.Closed)
  assert.ok(bracts.every(b => tip(b).y > 0.48))
  assert.ok(!part('pappus').visible)
  assert.notDeepEqual(rays.instanceColor.array, colour)
  assert.ok(sites.every((p,i) => at(rays, i).equals(p) && open(i) < 0.01))
  seek(stages.Seeds)
  assert.ok(!rays.visible && bracts.every(b => tip(b).y < -0.5))
})

test('fruit, fine beak and tuft stay joined as the flat flower centre becomes a globe', () => {
  const { plant, part, seek } = study('Flower study')
  const seeds = part('fruits'), shafts = part('beaks'), hair = part('pappus').geometry.attributes.position
  const core = part('receptacle'), base = part('cup')
  const leaves = plant.children.filter(c => c.name.endsWith('bract'))
  assert.equal(part('rays').count, seeds.count)
  assert.equal(shafts.count, seeds.count)
  const stride = hair.count/seeds.count
  assert.ok(stride > 0 && Number.isInteger(stride))
  const anchor = new Vector3()
  for (let frame = 68; frame <= 100; frame++) {
    seek(frame/100)
    for (const leaf of leaves) {
      const foot = leaf.getVertexPosition(leaf.geometry.attributes.position.count-5, anchor).multiply(leaf.scale)
      assert.ok(distanceFromCentre(foot, base) < 1)
    }
    for (let i = 0; i < seeds.count; i++) {
      assert.ok(distanceFromCentre(at(seeds, i, -1), core) < 1)
      assert.ok(distanceFromCentre(at(seeds, i, 1), core) > 1)
      assert.ok(at(shafts, i).distanceTo(at(seeds, i, 1)) < 0.01)
      assert.ok(anchor.fromBufferAttribute(hair, i*stride).distanceTo(at(shafts, i, 1)) < 1e-5)
    }
  }
  assert.ok(at(shafts, 0, 1).y > 0.8 && at(shafts, seeds.count-1, 1).y < -0.5)
  const minRadius = Math.min(...Array.from({ length: seeds.count }, (_, i) => at(shafts, i, 1).distanceTo(core.position)))
  assert.ok(minRadius > 0.75)
})

test('the rosette precedes the scape, which stays attached and lifts the same seed head higher', () => {
  const stem = study('Stem study'), close = study('Flower study')
  const head = stem.part('head'), stalk = stem.part('scape')
  stem.seek(stem.stages.Leaves)
  assert.ok(!head.visible && !stalk.visible)
  assert.ok(stem.plant.children.filter(c => c.name.startsWith('Dandelion leaf') && c.visible).length >= 8)
  const { tubularSegments, radialSegments } = stalk.geometry.parameters
  const top = tubularSegments*(radialSegments+1)
  const point = k => new Vector3().fromBufferAttribute(stalk.geometry.attributes.position, k)
  const heights = {}
  for (const stage of ['Bud', 'Bloom', 'Closed', 'Seeds']) {
    stem.seek(stem.stages[stage])
    close.seek(close.stages[stage])
    assert.ok(head.visible && stalk.visible)
    const centre = point(top).lerp(point(top+radialSegments/2), 0.5)
    assert.ok(head.position.distanceTo(centre) < 1e-5)
    heights[stage] = centre.y
    const name = stage === 'Seeds' ? 'beaks' : 'rays'
    assert.deepEqual(stem.part(name).instanceMatrix.array, close.part(name).instanceMatrix.array)
  }
  assert.ok(heights.Closed < heights.Bloom && heights.Seeds > heights.Bloom+0.7)
})

test('rewinding restores all seed hairs and switching studies releases their buffers', () => {
  const { plant, part, seek } = study('Flower study')
  const hairs = part('pappus')
  const pose = time => {
    seek(time)
    return [hairs.geometry.attributes.position.array.slice(), hairs.material.opacity,
      part('fruits').instanceMatrix.array.slice(), part('beaks').instanceMatrix.array.slice()]
  }
  const unfurling = pose(0.836)
  const globe = pose(1)
  seek(0)
  assert.ok(!hairs.visible)
  assert.deepEqual(pose(0.836), unfurling)
  assert.deepEqual(pose(1), globe)
  let released = 0
  for (const resource of [hairs.geometry, hairs.material]) resource.addEventListener('dispose', () => released++)
  disposeMeshes(plant)
  assert.equal(released, 2)
})
