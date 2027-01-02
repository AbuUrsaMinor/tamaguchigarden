import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Group, Texture } from 'three'
import { editBed, growth, obstruction, readBed, suggest } from '../src/botany/flowerbed.ts'
import { categories, packets, seeds } from '../src/botany/seedTray.ts'
import { stock } from '../src/botany/stock.ts'
import { biomes } from '../src/botany/landscape.ts'
import { flowerbedScene } from '../src/rendering/flowerbed.ts'
import { disposeMeshes } from '../src/rendering/living.ts'

test('the seed tray covers the stock collection and keeps both original daisy colours', () => {
  const choices = Object.values(seeds)
  assert.deepEqual(new Set(choices.map(p=>p.item)),new Set(stock))
  assert.equal(choices.length,stock.length+1)
  assert.equal(new Set(choices.map(p=>p.name)).size,choices.length)
  assert.equal(seeds.cream.item,seeds.pink.item)
  assert.notEqual(seeds.cream.variant,seeds.pink.variant)
  for (const p of choices) {
    assert.ok(categories.includes(p.category) && biomes.includes(p.setting))
    assert.ok(p.days > 0 && p.days <= 10 && p.radius > 0 && p.scale > 0 && p.variant >= 0)
  }
  const empty = readBed()
  assert.equal(editBed(empty,{sow:'constructor',spot:{x:0,z:0},day:1}),empty)
})

test('each packet can be planted, removed and restored across a reload in every landscape', () => {
  const save = bed=>readBed(JSON.parse(JSON.stringify(bed)))
  for (const biome of biomes) {
    const empty = editBed(readBed(undefined,312),{add:{side:0,biome,variation:1}})
    for (const seed of packets) {
      const spot = suggest([],seed,{x:0,z:0},empty.land)
      assert.ok(spot,seed)
      const planted = editBed(empty,{sow:seed,spot,day:42})
      assert.equal(planted.plants[0].seed,seed)
      const undo = save(editBed(planted,{remove:planted.plants[0].id}))
      assert.deepEqual(save(editBed(undo,'undo')).plants,planted.plants)
    }
  }
  const neighbours = [{seed:'cream', x:0,z:0}]
  assert.equal(obstruction(neighbours,'dewcap',{x:1,z:0}),undefined)
  assert.equal(obstruction(neighbours,'lilac',{x:1,z:0}),'Too close to another plant')
})

test('every stock plant grows from its seed, holds its mature pose and can rewind', () => {
  const floor = new Group()
  const scene = flowerbedScene(floor,new Texture(),{value:1})
  const { land } = readBed()
  for (const [i,seed] of packets.entries()) {
    const plant = { id:i+1,seed,x:0,z:0,planted:22 }
    const { days,category } = seeds[seed]
    const seek = age=>{
      scene.update({land,plants:[plant],day:plant.planted+age,selected:plant.id},0,0)
      scene.group.updateMatrixWorld()
      return scene.group.children.at(-1)
    }
    const root = seek(0)
    const [pip,,body] = root.children
    assert.ok(pip.visible && !body.visible)
    const mature = growth(plant,22+days)
    assert.equal(mature.progress,1)
    if (category==='Flowers') assert.equal(mature.stage,'Bloom',seed)
    assert.equal(growth(plant,2000).stage,mature.stage)
    assert.equal(growth(plant,22).stage,'Seed')
    seek(1)
    assert.ok(!pip.visible && body.visible)
    seek(days)
    const bounds = new Box3().setFromObject(body)
    assert.ok(Number.isFinite(bounds.max.y) && bounds.max.y > root.position.y+.1,seed)
    assert.ok(bounds.min.y < root.position.y+.08,seed)
    if (seed === 'runner') {
      const crown = body.getObjectByName('Parent crown')
      assert.ok(crown.getWorldPosition(root.position.clone()).distanceTo(root.position)<1e-6)
    }
    seek(0)
    assert.ok(pip.visible && !body.visible)
    seek(days)
    assert.ok(body.visible)
  }
  disposeMeshes(scene.group)
  disposeMeshes(floor)
})
