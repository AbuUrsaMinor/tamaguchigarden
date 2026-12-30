import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { Texture } from 'three'
import { stock } from '../src/botany/stock.ts'
import { flowerNames, stemNames } from '../src/botany/organStudies.ts'
import { exhibit, profile, startingGenome } from '../src/botany/catalogue.ts'
import { disposeMeshes } from '../src/rendering/living.ts'

test('stock links each growing plant to a unique portrait and its own flower', () => {
  assert.equal(new Set(stock.map(item => item.slug)).size, stock.length)
  assert.equal(new Set(stock.map(item => item.label)).size, stock.length)
  assert.deepEqual(stock.flatMap(item => item.flower ?? []).sort(), flowerNames.map((_, i) => i).sort())
  for (const { model, slug, stem, flower } of stock) {
    assert.ok(existsSync(new URL('../public/plants/' + slug + '.webp', import.meta.url)), slug)
    const form = model === 'Stem study' ? stemNames[stem] : model
    assert.ok(form, slug)
    assert.equal(form.toLowerCase().replace(' ', '-'), slug)
    if (flower !== undefined) assert.equal(flowerNames[flower], form === 'Daisies' ? 'Daisy' : form)
    assert.ok(profile(model, stem).stages.length >= 3)
  }
})

test('a trait edit changes the selected plant and preserves its stock model', () => {
  const original = startingGenome('Moonveil', 0)
  function count(edited) {
    const clock = {}
    const plant = exhibit('Moonveil', 0, new Texture(), { value: 1 }, clock, undefined, edited)
    clock.seek(43, 0)
    const parts = plant.getObjectByName('Flower').children.length
    disposeMeshes(plant)
    return parts
  }
  const initial = count()
  assert.ok(count({ ...original, petals: 5 }) < initial)
  assert.equal(count(), initial)
  assert.deepEqual(startingGenome('Moonveil', 0), original)
})
