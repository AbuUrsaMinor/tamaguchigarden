import test from 'node:test'
import assert from 'node:assert/strict'
import { editBed, growth, obstruction, readBed, suggest } from '../src/botany/flowerbed.ts'
import { Group, Texture, Mesh, PlaneGeometry, OrthographicCamera, Vector2 } from 'three'
import { flowerbedScene } from '../src/rendering/flowerbed.ts'
import { aimGarden, restingTilt } from '../src/rendering/gardenCamera.ts'
import { disposeMeshes } from '../src/rendering/living.ts'

const sow = (bed, seed, x, z, day = 42) => editBed(bed, { sow: seed, spot: { x, z }, day })
const saved = bed => readBed(JSON.parse(JSON.stringify(bed)))

test('plants of the same kind have separate identities and survive remove, reload and undo', () => {
  const bed = sow(sow(sow(readBed(), 'cream', -1,-1), 'cream', 0,0), 'tulip', 1,1)
  assert.equal(bed.plants.length, 3)
  const removed = editBed(saved(bed), { remove: 1 })
  assert.deepEqual(removed.plants, bed.plants.slice(1))
  assert.equal(editBed(removed, { remove: 1 }), removed)
  const restored = editBed(saved(removed), 'undo')
  assert.deepEqual(restored.plants, bed.plants)
  assert.equal(editBed(restored, 'undo'), restored)
  const replant = sow(removed, 'pink', -1,-1)
  assert.equal(editBed(replant, 'undo'), replant)
  assert.ok(replant.plants[2].id > bed.plants[2].id)
})

test('placement never silently shifts a seed or plants on a rock or another root', () => {
  const bed = sow(readBed(), 'tulip', 0,0)
  for (const [x,z] of [[-1.42,.88],[1.45,-1],[0,0],[.8,0],[0,1.51],[20,1]]) {
    assert.equal(sow(bed,'cream',x,z),bed)
    const spot = suggest(bed.plants,'cream',{x,z})
    assert.ok(spot)
    assert.equal(obstruction(bed.plants,'cream',spot),undefined)
    const next = sow(bed,'cream',spot.x,spot.z)
    assert.deepEqual(next.plants[1], { id: 2, seed: 'cream', planted: 42, ...spot })
  }
  let full = readBed()
  for (let i=0; i<30; i++) {
    const spot = suggest(full.plants,'cream',{x:0,z:0})
    if (!spot) break
    full = sow(full,'cream',spot.x,spot.z)
  }
  assert.equal(suggest(full.plants,'cream',{x:0,z:0}), undefined)
})

test('growth follows the planting date, independent of preview order and hours away', () => {
  const bed = sow(sow(readBed(), 'pink', 1,0), 'tulip', 0,0,45)
  const [daisy,tulip] = bed.plants
  assert.equal(growth(tulip,44).stage, 'Seed')
  assert.equal(growth(tulip,46).stage, 'Leaves')
  assert.equal(growth(tulip,52).stage, 'Bud')
  assert.equal(growth(tulip,54).stage, 'Opening')
  assert.equal(growth(tulip,1000).progress, 1)
  assert.equal(growth(daisy,48).stage, 'Bloom')
  assert.equal(growth(tulip,45).progress, 0)
  assert.deepEqual(growth(daisy,42), { stage: 'Seed', progress: 0, age: 0 })
  assert.deepEqual(bed, saved(bed))
})

test('invalid or unknown sandbox data cannot become an empty garden', () => {
  const bed = sow(readBed(), 'tulip', 0,0)
  const p = bed.plants[0]
  for (const malformed of [null, {}, { ...bed, version: 3 }, { ...bed, land: undefined }, { ...bed, removed: p },
    { ...bed, plants: [p,p] }, { ...bed, plants: [{ ...p, seed: 'constructor' }] },
    { ...bed, plants: [{ ...p, planted: -1 }] }, { ...bed, plants: [{ ...p, x: NaN }] }]) {
    assert.throws(() => readBed(malformed))
  }
})

test('inspection uses the same bud and opening dates as the flowers', () => {
  const [daisy] = sow(readBed(), 'cream',0,0,1).plants
  assert.deepEqual([0,1,2,3,4,5].map(day => growth(daisy,1+day).stage),
    ['Seed','Leaves','Bud','Opening','Opening','Bloom'])
})

test('a tap through overlapping daisies offers both individuals and skips a removed one', () => {
  const bed = sow(sow(readBed(),'cream',0,-.8),'pink',0,.05)
  const floor = new Group()
  const soil = new Mesh(new PlaneGeometry(4,4).rotateX(-Math.PI/2))
  soil.name = 'soil'
  soil.position.y = -1
  floor.add(soil)
  const scene = flowerbedScene(floor, new Texture(), { value: 1 })
  floor.add(scene.group)
  floor.rotation.x = restingTilt
  const camera = new OrthographicCamera(-1.96,1.96,4.24,-4.24,.1,30)
  aimGarden(camera,0,-.48,.51)
  camera.updateMatrixWorld()
  const tap = (plants,day) => {
    scene.update({plants,day,land:bed.land})
    floor.updateMatrixWorld()
    return scene.hit(camera,new Vector2(-.04,.2),390,844).ids
  }
  assert.deepEqual(tap(bed.plants,52), [2,1])
  assert.deepEqual(tap(bed.plants,42), [])
  assert.deepEqual(tap(bed.plants,52), [2,1])
  assert.deepEqual(tap(editBed(bed,{remove:2}).plants,52), [1])
  disposeMeshes(floor)
})
