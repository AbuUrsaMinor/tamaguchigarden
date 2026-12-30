import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { Texture } from 'three'
import { stock } from '../src/botany/stock.ts'
import { express, founder, mutate, programTraits } from '../src/botany/program.ts'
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

test('inherited organ counts agree across the flowering plant and its close-up', () => {
  for (const { species, model, stem, flower } of stock) {
    if (flower === undefined) continue
    const program = mutate(founder(species))
    const { count } = express(species, program)
    assert.notEqual(count, express(species).count)
    for (const [view, variant] of [[model, stem ?? 0], ['Flower study', flower]]) {
      const clock = {}
      const plant = exhibit(view, variant, new Texture(), { value: 1 }, clock, program)
      const close = view === 'Flower study'
      clock.seek(species === 'Dandelion' ? (close ? 0.4 : 0.64) : profile(view).portrait, 0)
      const part = name => plant.getObjectByName(name)
      const message = species + ' ' + view
      if (species === 'Dandelion') {
        assert.equal(part('Dandelion rays').count, count, message)
        clock.seek(1, 0)
        assert.equal(part('Dandelion fruits').count, count, message)
      } else if (species === 'Delicate') {
        assert.equal(part('Bell corolla').geometry.parameters.widthSegments, 36*count, message)
      } else if (species === 'Lilac') {
        // Each lobe contributes a separate grid in the merged floret mesh.
        const mesh = part(close ? 'Lilac floret' : 'Lilac florets')
        const shape = mesh.geometry.attributes.position.count
        const original = exhibit(view, variant, new Texture(), { value: 1 }, {})
        const before = original.getObjectByName(mesh.name).geometry.attributes.position.count
        assert.equal(shape-before, (count-express(species).count)*(close ? 41*41 : 7*11), message)
        disposeMeshes(original)
      } else if (species === 'Daisies' && !close) {
        assert.equal(part('Ray petals').count, count, message)
      } else {
        const prefix = { Daisies: 'Ray ', Rose: 'Rose petal ', Clematis: 'Clematis sepal ' }[species] ?? 'Petal '
        const head = part(prefix + (prefix === 'Petal ' ? '0.0' : '0')).parent
        assert.equal(head.children.filter(child => child.name.startsWith(prefix)).length, count, message)
      }
      disposeMeshes(plant)
    }
  }
})

test('the daisy close-up keeps the selected ray pigment after mutation', () => {
  const flower = stock.find(item => item.species === 'Daisies').flower
  function ray(variant) {
    const clock = {}
    const plant = exhibit('Flower study', flower, new Texture(), { value: 1 }, clock,
      mutate(founder('Daisies')), undefined, variant)
    clock.seek(1, 0)
    const rgb = plant.getObjectByName('Ray 0').geometry.attributes.color.array.slice(0, 3)
    disposeMeshes(plant)
    return rgb
  }
  assert.notDeepEqual(ray(0), ray(2))
  assert.ok(ray(2)[2] > ray(2)[0])
})

test('direct edits use host units and are inherited without changing the original', () => {
  for (const { species } of stock) {
    const parent = founder(species)
    const [count, width] = programTraits(parent)
    for (const n of count.spec.slice(1, 3)) {
      const edited = count.adjust(n)
      assert.equal(express(species, edited).count, n, species)
      assert.equal(edited.generation, parent.generation)
    }
    const edited = width.adjust(111)
    assert.equal(edited.axis.repeat.shape.breadth, 111)
    assert.deepEqual(parent, founder(species))
  }
})
