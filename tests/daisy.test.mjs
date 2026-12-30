import test from 'node:test'
import assert from 'node:assert/strict'
import { Matrix4, Mesh, Texture, Vector3 } from 'three'
import { exhibit, profile } from '../src/botany/catalogue.ts'

function daisy() {
  const clock = {}
  const { variants, stages } = profile('Flower study')
  const index = variants.indexOf('Daisy')
  assert.ok(index >= 0)
  const head = exhibit('Flower study', index, new Texture(), { value: 1 }, clock)
  return { head, clock, opening: stages.find(([, label]) => label === 'Opening')[0] }
}

test('Daisy opens the outside rays first while keeping both rings seated and each blade the same length', () => {
  const { head, clock, opening } = daisy()
  const rays = head.children.filter(part => part.name.startsWith('Ray '))
  assert.equal(rays.length, 26)
  function sample(age) {
    clock.seek(age, 0)
    return rays.map(({ geometry }) => {
      const { widthSegments: w, heightSegments: h } = geometry.parameters
      const spine = Array.from({ length: h+1 }, (_, row) =>
        new Vector3().fromBufferAttribute(geometry.attributes.position, row*(w+1) + w/2))
      const length = spine.slice(1).reduce((sum, p, i) => sum + p.distanceTo(spine[i]), 0)
      return { seat: spine[h], reach: Math.hypot(spine[0].x, spine[0].z), length }
    })
  }
  const bud = sample(0)
  const parting = sample(opening)
  const open = sample(1)
  for (const [i, ray] of bud.entries()) {
    assert.ok(ray.reach < 0.001 && open[i].reach > 0.8)
    for (const pose of [parting[i], open[i]]) {
      assert.deepEqual(pose.seat, ray.seat)
      assert.ok(Math.abs(pose.length-ray.length) < 0.001)
    }
  }
  const reaches = ring => parting.filter((_, i) => i%2 === ring).map(ray => ray.reach)
  assert.ok(Math.min(...reaches(0)) > Math.max(...reaches(1)))
  assert.deepEqual(sample(opening), parting)
  assert.deepEqual(sample(0), bud)
})

test('Daisy disc florets open from rim to centre on fixed seats and replay exactly', () => {
  const { head, clock, opening } = daisy()
  const disc = head.getObjectByName('Disc florets')
  const pollen = head.getObjectByName('Pollen')
  const sample = new Mesh(disc.geometry, disc.material)
  const seats = disc.instanceMatrix.array.slice()
  function snapshot(age) {
    clock.seek(age, 0)
    assert.deepEqual(disc.instanceMatrix.array, seats)
    const spread = Array.from({ length: disc.count }, (_, i) => {
      disc.getMorphAt(i, sample)
      const seat = new Matrix4()
      disc.getMatrixAt(i, seat)
      const { x, z } = new Vector3().setFromMatrixPosition(seat)
      return { radius: Math.hypot(x, z), amount: sample.morphTargetInfluences[0] }
    })
    return { spread, colours: disc.instanceColor.array.slice(), pollen: pollen.instanceMatrix.array.slice() }
  }
  const bud = snapshot(0)
  assert.ok(bud.spread.every(f => f.amount === 0))
  const first = snapshot(opening)
  assert.ok(first.spread.some(f => f.amount > 0 && f.amount < 1))
  assert.ok(first.spread.some(f => f.radius > 0.24 && f.amount === 1))
  assert.ok(first.spread.every(f => f.radius > 0.15 || f.amount === 0))
  const later = snapshot(0.75)
  assert.ok(later.spread.every(f => f.radius < 0.15 || f.amount === 1))
  assert.ok(later.spread.some(f => f.amount === 0))
  assert.ok(snapshot(1).spread.every(f => f.amount === 1))
  assert.deepEqual(snapshot(opening), first)
  assert.deepEqual(snapshot(0), bud)
})
