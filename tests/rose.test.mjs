import test from 'node:test'
import assert from 'node:assert/strict'
import { Raycaster, Texture, Vector3 } from 'three'
import { exhibit, profile } from '../src/botany/catalogue.ts'
import { stemNames } from '../src/botany/organStudies.ts'
import { roseCane, stemPlan } from '../src/botany/stemRecipe.ts'

function rose() {
  const clock = {}
  const index = profile('Flower study').variants.indexOf('Rose')
  const { stages } = profile('Flower study', index)
  const head = exhibit('Flower study', index, new Texture(), { value: 1 }, clock)
  const blades = prefix => head.children.filter(c => c.name.startsWith(prefix))
  return { head, clock, sepals: blades('Sepal '), petals: blades('Rose petal '),
    reveal: stages.find(([, label]) => label === 'Reveal')[0],
    opening: stages.find(([, label]) => label === 'Opening')[0] }
}

function tip({ geometry }) {
  return new Vector3().fromBufferAttribute(geometry.attributes.position, geometry.parameters.widthSegments/2)
}
const reach = blade => Math.hypot(tip(blade).x, tip(blade).z)

test('Rose first shows pink between upright sepals, before their pointed tips turn out', () => {
  const { head, clock, petals, sepals, reveal } = rose()
  clock.seek(0, 0)
  assert.equal(sepals.length, 5)
  assert.equal(petals.length, 32)
  head.updateMatrixWorld()
  const ray = new Raycaster()
  const target = head.localToWorld(new Vector3(0, 0.4, 0))
  for (const elevation of [0, 0.7, 1.4]) {
    for (let i = 0; i < 16; i++) {
      const dir = new Vector3().setFromSphericalCoords(1, Math.PI/2 - elevation, Math.PI*i/8)
      ray.set(target.clone().addScaledVector(dir, 4), dir.negate())
      assert.ok(sepals.includes(ray.intersectObject(head)[0].object))
    }
  }
  const folded = petals.map(tip)
  clock.seek(0.18, 0)
  assert.deepEqual(petals.map(tip), folded)
  // Sample the sides of the bud at the same height as the petals loosen.
  function pinkAt(age) {
    clock.seek(age, 0)
    let pink = 0
    for (let i = 0; i < 20; i++) {
      const dir = new Vector3().setFromSphericalCoords(1, Math.PI/2, Math.PI*i/10)
      ray.set(target.clone().addScaledVector(dir, 4), dir.negate())
      if (petals.includes(ray.intersectObject(head)[0].object)) pink++
    }
    return pink
  }
  const slits = pinkAt(reveal)
  assert.ok(slits > 0 && slits < 10)
  assert.ok(sepals.every(s => tip(s).y > 0.72 && reach(s) < 0.2))
  assert.ok(petals.every(p => reach(p) < 0.1))
  assert.ok(pinkAt(0.31) > slits)
  assert.ok(sepals.some(s => tip(s).y > 0.7) && sepals.some(s => reach(s) > 0.4))
  assert.equal(pinkAt(reveal), slits)
  for (const age of [0.11, reveal, 0.33, 0.45, 1]) {
    clock.seek(age, 0)
    for (const { geometry } of sepals) {
      const { position } = geometry.attributes
      const end = new Vector3().fromBufferAttribute(position, 0)
      const other = new Vector3().fromBufferAttribute(position, geometry.parameters.widthSegments)
      assert.ok(end.distanceTo(other) < 0.08)
    }
  }
})

test('Rose opens from the outside in, holds its attachments and rewinds', () => {
  const { petals, sepals, clock, opening } = rose()
  const blades = [...sepals, ...petals]
  const feet = () => blades.map(({ geometry }) => geometry.attributes.position.array.slice(-3*(geometry.parameters.widthSegments+1)))
  const shape = () => blades.map(({ geometry }) => geometry.attributes.position.array.slice())
  clock.seek(0, 0)
  const base = feet()
  const bud = shape()
  clock.seek(opening, 0)
  const parting = shape()
  assert.deepEqual(feet(), base)
  assert.ok(reach(petals[0]) > 0.4 && tip(petals[0]).y > 0.5)
  assert.ok(petals.slice(5).every(p => reach(p) < 0.3))
  assert.ok(petals.slice(-6).every(p => reach(p) < 0.09))
  clock.seek(0.54, 0)
  assert.ok(reach(petals[0]) > 0.65 && tip(petals[0]).y < 0.4)
  assert.ok(tip(petals[12]).y > 0.55)
  clock.seek(1, 0)
  assert.deepEqual(feet(), base)
  assert.ok(sepals.every(s => tip(s).y < 0))
  assert.ok(petals.slice(0, 5).every(p => reach(p) > 0.64))
  assert.ok(petals.slice(-6).every(p => reach(p) < 0.18))
  clock.seek(opening, 0)
  assert.deepEqual(shape(), parting)
  clock.seek(0, 0)
  assert.deepEqual(shape(), bud)
})

function floweringCane() {
  const clock = {}
  const index = stemNames.indexOf('Rose')
  const plant = exhibit('Stem study', index, new Texture(), { value: 1 }, clock)
  const stages = Object.fromEntries(profile('Stem study', index).stages.map(([age, key]) => [key, age]))
  const shoots = stemPlan(roseCane).slice(1)
  const heads = shoots.map(({ rank }) => plant.getObjectByName('Rose '+rank))
  return { clock, plant, shoots, heads, stages }
}

test('each rose rides a curved stalk from a settled side shoot, turning separately towards the light', () => {
  const { clock, plant, shoots, heads, stages } = floweringCane()
  clock.seek(stages.Leaves, 0)
  assert.equal(heads.length, 4)
  assert.ok(heads.every(head => !head.visible))
  const up = new Vector3(0, 1, 0)
  const facing = head => up.clone().applyQuaternion(head.quaternion)
  for (const age of [0.64, 0.68, stages.Buds, stages.Opening, stages.Bloom]) {
    clock.seek(age, 0)
    for (const [i, head] of heads.entries()) {
      const { rank, path, nodes } = shoots[i]
      const stalk = plant.getObjectByName('Rose stalk '+rank)
      assert.equal(stalk.visible, head.visible)
      if (!head.visible) continue
      const { path: curve, tubularSegments, radialSegments } = stalk.geometry.parameters
      const joint = plant.getObjectByName('Leaf '+rank+'.'+nodes+'.0')
      assert.ok(joint.position.distanceTo(path.getPointAt(1)) < 1e-6)
      assert.ok(joint.position.distanceTo(curve.getPointAt(0)) < 1e-6)
      const reach = stalk.geometry.drawRange.count/(tubularSegments*radialSegments*6)
      const socket = head.position.clone().addScaledVector(facing(head), -0.26*head.scale.y)
      assert.ok(socket.distanceTo(curve.getPointAt(reach)) < curve.getLength()/tubularSegments + 1e-6)
    }
  }
  assert.ok(heads.every(head => head.visible))
  const faces = heads.map(facing)
  for (const [i, face] of faces.entries()) {
    assert.ok(face.y > 0.5 && face.z > 0)
    assert.ok(faces.slice(0, i).every(other => face.angleTo(other) > 0.18))
  }
})

test('the cane staggers the close-up rose motion and restores the opening pose on rewind', () => {
  const { heads, stages, clock } = floweringCane()
  const close = rose()
  const outer = heads.map(head => head.getObjectByName('Rose petal 0'))
  const pose = age => {
    clock.seek(age, 0)
    return heads.map((head, i) => [head.position.toArray(), head.scale.x, head.quaternion.toArray(),
      outer[i].geometry.attributes.position.array.slice(), head.getObjectByName('Sepal 0').geometry.attributes.position.array.slice()])
  }
  pose(stages.Buds)
  assert.ok(outer.every(p => reach(p) < 0.1))
  const opening = pose(stages.Opening)
  assert.ok(reach(outer[0]) > 0.4 && outer.slice(1).every(p => reach(p) < 0.2))
  const bloom = pose(stages.Bloom)
  assert.ok(outer.slice(0, 2).every(p => reach(p) > 0.65))
  assert.ok(reach(outer[2]) > 0.25 && reach(outer[2]) < 0.5)
  assert.ok(reach(outer[3]) < 0.1)
  for (const age of [0, close.reveal, close.opening, 0.54, 1]) {
    close.clock.seek(age, 0)
    clock.seek(0.73 + age*0.26, 0)
    for (const [i, petal] of close.petals.entries()) {
      const blade = heads[0].getObjectByName('Rose petal '+i)
      assert.ok(tip(blade).distanceTo(tip(petal)) < 0.045)
    }
  }
  pose(stages.Shoot)
  assert.deepEqual(pose(stages.Opening), opening)
  assert.deepEqual(pose(stages.Bloom), bloom)
})
