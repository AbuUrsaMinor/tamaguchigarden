import test from 'node:test'
import assert from 'node:assert/strict'
import { Texture } from 'three'
import { advance, startWorld, isWorld, sites } from '../src/botany/world.ts'
import { calendarDay, forecast, resume } from '../src/botany/calendar.ts'
import { disposeMeshes, livingScene } from '../src/rendering/living.ts'

test('one month away equals daily visits including a calendar change', () => {
  const opening = new Date(2026, 2, 15, 23, 58)
  const initial = resume(undefined, opening, 873312)
  const later = new Date(2026, 3, 14, 0, 1)
  assert.equal(calendarDay(later)-calendarDay(opening), 30)
  const jump = resume(initial, later, 100)
  let daily = initial
  for (let d = 1; d <= 30; d++) daily = resume(structuredClone(daily), new Date(2026, 2, 15+d), d)
  assert.equal(jump.world.day, 31)
  assert.deepEqual(jump, daily)
  assert.equal(resume(jump, later, 7), jump)
  assert.equal(resume(jump, opening, 7), jump)
  assert.equal(initial.world.day, 1)
})

test('forecast checkpoints reproduce arbitrary dates and never change the saved world', () => {
  const home = advance(startWorld(23), 31)
  const before = structuredClone(home)
  const see = forecast(home)
  for (const n of [99, 0, 12, 30, 364, 1094, 18, 99]) {
    const preview = see(n)
    assert.deepEqual(preview, advance(before, n))
    preview.beds.length = 0
  }
  assert.deepEqual(home, before)
  assert.throws(() => advance(home, -1))
  assert.throws(() => advance(home, 1.1))
  assert.throws(() => resume({ date: 13000, world: { ...home, version: 9 } }, new Date(), 1))
  assert.throws(() => resume({ date: 13000, world: { ...home, beds: [] } }, new Date(), 1))
})

test('the hundred-day clearing conserves occupants and records compatible parents', () => {
  let world = startWorld(873312)
  const families = new Map()
  for (let day = 1; day <= 100; day++) {
    assert.ok(isWorld(world))
    assert.equal(world.day, day)
    const plants = world.beds.flatMap(b => b.plant ? [b.plant] : [])
    assert.equal(plants.length, 3 + world.totals.births - world.totals.deaths)
    assert.equal(new Set(plants.map(p => p.id)).size, plants.length)
    for (const plant of plants) {
      families.set(plant.id, plant.genome.family)
      for (const parent of plant.parents) assert.equal(families.get(parent), plant.genome.family)
      if (plant.pollen) {
        assert.equal(plant.genome.family, 'Moonveil')
        assert.notEqual(plant.pollen.id, plant.id)
      }
    }
    for (const seed of world.bank) {
      assert.ok(seed.expires >= day)
      for (const parent of seed.parents) assert.equal(families.get(parent), seed.genome.family)
    }
    for (const bed of world.beds) {
      for (const value of [bed.light, bed.water, bed.nutrients]) assert.ok(value >= 0 && value <= 1)
      assert.ok(bed.litter >= 0)
    }
    if (day < 100) world = advance(world, 1)
  }
  for (const count of Object.values(world.totals)) assert.ok(count > 0)
  assert.equal(world.tree, 1)
})

test('empty dry beds can recover from the seed bank, and litter feeds the soil', () => {
  const dry = startWorld(171)
  for (const bed of dry.beds) {
    delete bed.plant
    bed.water = 0
    bed.litter = 0.4
    bed.nutrients = 0.21
  }
  const barren = structuredClone(dry)
  barren.bank = []
  const recovered = advance(dry, 24)
  assert.ok(recovered.totals.births > 0)
  assert.equal(advance(barren, 24).totals.births, 0)
  assert.ok(advance(barren, 10).beds[1].nutrients > 0.21)
  assert.ok(advance(barren, 10).beds[1].litter < 0.4)
})

test('long absences keep the bank bounded and both families viable for the sample seeds', () => {
  for (let i = 1; i <= 20; i++) {
    const w = advance(startWorld(Math.imul(2654435761, i) >>> 0), 1094)
    assert.ok(isWorld(w))
    assert.ok(w.bank.length < 150)
    assert.equal(w.beds.length, sites.length)
    const available = [...w.bank, ...w.beds.flatMap(b => b.plant ? [b.plant] : [])]
    for (const f of ['Moonveil','Silverfrond']) assert.ok(available.some(p => p.genome.family === f))
  }
})

test('the 3D garden can return to today after a change of generations', () => {
  const today = startWorld(873312)
  const scene = livingScene(new Texture(), { value: 1 })
  function visit(world) {
    scene.seek(world)
    scene.group.updateMatrixWorld(true)
    const sizes = []
    scene.group.traverseVisible(obj => {
      assert.ok(obj.matrixWorld.elements.every(Number.isFinite))
      if (obj.isMesh) sizes.push(obj.geometry.attributes.position.count)
    })
    return sizes
  }
  const baseline = visit(today)
  assert.notDeepEqual(visit(advance(today, 99)), baseline)
  assert.deepEqual(visit(today), baseline)
  disposeMeshes(scene.group)
})
