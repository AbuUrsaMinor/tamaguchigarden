import test from 'node:test'
import assert from 'node:assert/strict'
import { editBed, obstruction, readBed, suggest } from '../src/botany/flowerbed.ts'
import { address, bank, biomes, extent, last, pondEdge, pondReach, rocks, section, shoreline, span, waterLevel, waterline } from '../src/botany/landscape.ts'
import { elevation, terrain } from '../src/rendering/terrain.ts'
import { disposeMeshes } from '../src/rendering/living.ts'
import { Texture } from 'three'

const add = (bed, side, biome, variation = 0) => editBed(bed, { add: { side, biome, variation } })
const start = (kind, seed = 43) => add(readBed(undefined, seed), 0, kind)
const save = bed => readBed(JSON.parse(JSON.stringify(bed)))
const sow = (bed, spot) => editBed(bed, { sow: 'cream', spot, day: 18 })

test('extending an old flowerbed preserves its coordinates, landmarks, identifiers and saved undo', () => {
  const legacy = { version: 1, revision: 3, plants: [{id:1,seed:'pink',planted:4,x:0,z:0}],
    removed: {id:2,seed:'cream',planted:5,x:-1,z:-1} }
  const first = readBed(legacy)
  const grown = save(add(add(first,-1,'Lawn'),1,'Woodland'))
  assert.equal(legacy.version, 1)
  assert.equal(grown.version, 2)
  assert.deepEqual(grown.plants, legacy.plants)
  assert.deepEqual(rocks(first.land,0),rocks(grown.land,0))
  assert.deepEqual(editBed(grown,'undo').plants,[...legacy.plants,legacy.removed])
  assert.equal(add(grown,0,'Pond'),grown)
  const left = save(sow(grown,{x:-span,z:0}))
  assert.equal(left.plants[1].x,-span)
  assert.equal(left.plants[1].id,6)
})

test('the five screens built from either end have a single continuous channel with two end banks', () => {
  const order = ['Lawn','Pond','Pond','Pond','Woodland']
  for (const direction of [-1,1]) {
    const sequence = direction > 0 ? order : [...order].reverse()
    const { land } = save(sequence.slice(1).reduce((bed,kind,i) => add(bed,direction,kind,i+1),start(sequence[0])))
    assert.deepEqual(land.sections.map(s=>s.biome),order)
    let wet = false, changes = 0
    for (let x=land.first*span; x<last(land)*span; x+=.01) {
      const now = bank(land,x,0)<0
      if (wet !== now) changes++
      wet = now
      if (now) assert.ok(elevation(land,x,0) < waterLevel)
    }
    assert.equal(changes,2)
    for (const i of [1.5,2.5]) {
      const x = (land.first+i)*span
      assert.ok(Math.abs(shoreline(land,x-.00001)-shoreline(land,x+.00001))<.0001)
      for (const z of [0,1.5,4,10]) assert.ok(bank(land,x,z)<0)
    }
  }
  const split = add(add(start('Pond'),1,'Lawn'),1,'Pond').land
  assert.ok(bank(split,0,0)<0 && bank(split,span,0)>0 && bank(split,2*span,0)<0)
})

test('each mixed shoreline turns onto land and agrees with ground height on both sides', () => {
  for (const kind of ['Lawn','Woodland','Flowerbed']) for (const sign of [-1,1]) {
    for (const seed of [0,312,871,4294967295]) {
      const { land } = add(start('Pond',seed),sign,kind,17)
      const edge = pondEdge(land,Math.min(sign,0))
      assert.equal(edge.direction,sign)
      assert.equal(edge.kind,kind)
      const offsets = []
      for (let z=.5; z<12; z+=.125) {
        const x = waterline(edge,z)
        const offset = (x-edge.x)*sign
        assert.ok(offset<pondReach)
        if (z>3) offsets.push(offset)
        for (const side of [-1,1]) {
          const sample = x+sign*side*.03
          assert.equal(Math.sign(bank(land,sample,z)),side)
          assert.equal(Math.sign(elevation(land,sample,z)-waterLevel),side)
        }
      }
      assert.ok(Math.max(...offsets)-Math.min(...offsets)>.5)
    }
  }
})

test('mixed edges leave planted sites intact and a dry strip between two ponds', () => {
  for (const kind of ['Lawn','Woodland','Flowerbed']) {
    let bed = start(kind)
    for (const side of [-1,1]) bed = sow(bed,{x:side*extent.x,z:0})
    assert.equal(bed.plants.length,2)
    const expanded = save(add(add(bed,-1,'Pond',19),1,'Pond',22))
    assert.deepEqual(expanded.plants,bed.plants)
    for (const {x,z} of bed.plants) {
      assert.equal(elevation(expanded.land,x,z),elevation(bed.land,x,z))
    }
    for (let z=0; z<12; z+=.125) {
      for (const x of [-.6,0,.6]) assert.ok(bank(expanded.land,x,z)>0)
    }
  }
})

test('opposite expansion orders keep the same garden, including dry planting on the far bank', () => {
  for (const seed of [0,1,871,4294967295]) {
    const first = start('Pond',seed)
    assert.equal(sow(first,{x:0,z:0}),first)
    const p = suggest([], 'cream', {x:0,z:0},first.land)
    const bed = sow(first,p)
    assert.equal(bed.plants.length,1)
    const a = add(add(bed,1,'Pond',6),-1,'Pond',13)
    const b = add(add(bed,-1,'Pond',13),1,'Pond',6)
    assert.deepEqual(save(a), b)
    for (const x of [-extent.x,0,extent.x]) {
      assert.equal(shoreline(first.land,x),shoreline(a.land,x))
      assert.equal(obstruction([], 'cream',{x,z:-1.5},a.land),undefined)
      for (const z of [0,1.5,4,12]) {
        assert.equal(obstruction([], 'cream',{x,z},a.land),'Too close to water')
        assert.ok(elevation(a.land,x,z)<waterLevel)
      }
    }
    assert.equal(elevation(a.land,p.x,p.z),elevation(first.land,p.x,p.z))
    for (const at of [-1,1]) {
      const spot = suggest(a.plants,'cream',{x:at*span,z:0},a.land)
      assert.equal(address(spot.x),at)
      assert.equal(obstruction(a.plants,'cream',spot,a.land),undefined)
    }
  }
})

test('joined water meshes share every edge vertex at a single water level', () => {
  const land = add(start('Pond'),-1,'Pond',55).land
  function edge(at) {
    const mesh = terrain(land,at,new Texture(),{value:1})
    const pos = mesh.getObjectByName('water').geometry.attributes.position
    const values = []
    for (let i=0; i<pos.count; i++) {
      if (Math.abs(pos.getX(i)+span/2)<.00001) values.push([pos.getX(i),pos.getY(i),pos.getZ(i)])
    }
    disposeMeshes(mesh)
    return values
  }
  const left = edge(-1)
  assert.deepEqual(left,edge(0))
  assert.ok(left.length>2 && left[0][2]<0 && left.at(-1)[2]>18)
  assert.ok(left.every(p=>Math.abs(p[1]-waterLevel)<.00001))
})

test('the two finished soil meshes share the pond edge and the water extends into the inlet', () => {
  const land = add(start('Pond'),1,'Woodland').land
  const pond = terrain(land,0,new Texture(),{value:1})
  const wood = terrain(land,1,new Texture(),{value:1})
  function rim(group,side) {
    const {position,uv} = group.getObjectByName('soil').geometry.attributes
    const points = []
    for (let i=0; i<position.count; i++) {
      if (uv.getX(i) === side) points.push([position.getX(i),position.getY(i),position.getZ(i)])
    }
    return points
  }
  const points = rim(pond,1)
  assert.ok(points.length && points.at(-1)[2]>18)
  assert.deepEqual(points,rim(wood,0))
  const {position,depth} = pond.getObjectByName('water').geometry.attributes
  assert.ok(depth.array.some((wet,i)=>wet>0 && position.getX(i)>span/2+.5))
  disposeMeshes(pond)
  disposeMeshes(wood)
})

test('every pairing has a continuous ground profile and a usable planting site', () => {
  for (const a of biomes) for (const b of biomes) {
    const { land } = add(start(a),1,b)
    for (let z=-1.5;z<=1.5;z+=.1) {
      assert.ok(Math.abs(elevation(land,span/2-.00001,z)-elevation(land,span/2+.00001,z))<.0001)
    }
    assert.equal(section(land,1).biome,b)
    assert.equal(address(suggest([], 'tulip',{x:span,z:0},land).x),1)
  }
})

test('unknown layouts, invalid sections and planting on water are rejected', () => {
  const bed = start('Pond')
  for (const change of [{generation:3},{first:1},{first:-1},{seed:-1},{sections:[]},
    {sections:[null]}, {sections:[{biome:'Lawn',variation:-1}]}, {sections:[{biome:'Other',variation:1}]}]) {
    assert.throws(()=>readBed({...bed,land:{...bed.land,...change}}))
  }
  assert.throws(()=>readBed({...bed,plants:[{id:1,seed:'tulip',x:0,z:0,planted:0}]}))
  assert.equal(add(bed,2,'Pond'),bed)
})


test('every pond has dry soil behind the rocks and water through the foreground', () => {
  for (let seed=0; seed<32; seed++) {
    const { land } = add(readBed(undefined,seed*971),0,'Pond',seed)
    assert.ok(rocks(land,0).length>0)
    for (const rock of rocks(land,0)) {
      assert.ok(obstruction([], 'cream',rock,land))
    }
    const spot = suggest([], 'tulip',{x:0,z:6},land)
    assert.ok(spot.z<shoreline(land,spot.x))
    assert.ok(elevation(land,spot.x,spot.z)>waterLevel)
    for (let x=-1.45; x<1.46; x+=.1) {
      for (const z of [0,.5,1,1.5,3,7,15]) assert.ok(bank(land,x,z)<0)
    }
  }
})

test('old pond sites keep their exact positions, including removal undo and both banks', () => {
  const bed = start('Pond')
  const land = { ...bed.land, generation:1 }
  const plants = [{id:1,seed:'tulip',x:-.4,z:1.48,planted:17},{id:2,seed:'cream',x:0,z:-1.5,planted:27}]
  const removed = {id:3,seed:'pink',x:.8,z:1.5,planted:33}
  const previous = { ...bed, land, revision:4, plants, removed }
  const migrated = save(previous)
  assert.equal(land.generation,1)
  assert.equal(migrated.land.generation,2)
  assert.equal(migrated.land.sections[0].islets.length,2)
  const restored = save(editBed(add(migrated,-1,'Pond'),'undo'))
  assert.deepEqual(restored.plants,[...plants,removed])
  for (const p of restored.plants) {
    assert.ok(elevation(restored.land,p.x,p.z)>waterLevel)
    assert.ok(bank(restored.land,p.x,p.z)>0)
  }
  assert.ok(bank(restored.land,0,1.5)<0)
  assert.throws(()=>readBed({...previous,plants:[{...plants[0],z:0}]}))
  assert.throws(()=>readBed({...previous,land:{...land,generation:3}}))
})
