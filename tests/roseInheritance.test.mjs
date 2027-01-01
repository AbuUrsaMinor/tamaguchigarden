import test from 'node:test'
import assert from 'node:assert/strict'
import { Texture } from 'three'
import { exhibit } from '../src/botany/catalogue.ts'
import { flowerNames, stemNames } from '../src/botany/organStudies.ts'
import { duplicate, express, founder, graft, mutate, programTraits } from '../src/botany/program.ts'
import { crossPlants, firstFamily, nextFamily, mates, inheritedTrait } from '../src/botany/breeding.ts'
import { disposeMeshes } from '../src/rendering/living.ts'

const original = founder('Rose')
const first = firstFamily(original, 'Ivory')

test('a rose family has four reproducible siblings with different petals, foliage and timing', () => {
  assert.deepEqual(first, firstFamily(founder('Rose'), 'Ivory'))
  assert.equal(first.offspring.length, 4)
  assert.equal(new Set(first.offspring.map(p => p.seed)).size, 4)
  const shared = first.offspring.map(p => express('Rose', p))
  for (const value of [g => g.count, g => g.hue, g => g.open(0.5), g => g.foliage.width]) {
    assert.ok(new Set(shared.map(value)).size > 1)
  }
  assert.ok(shared.every(g => g.open(0) === 0 && g.open(1) === 1))
  assert.ok(first.offspring.every(p => inheritedTrait(p) === 'Carries ivory'))
  assert.notDeepEqual(first.offspring, firstFamily(original, 'Plum').offspring)
})

test('crossing two carriers can reveal ivory, and each trait comes from the chosen pair', () => {
  const snapshot = structuredClone(first)
  const next = nextFamily(first, 0, 1)
  assert.deepEqual(next, nextFamily(first, 1, 0))
  assert.deepEqual(next.parents, first.offspring.slice(0, 2))
  assert.equal(next.offspring.filter(p => p.axis.repeat.recessive).length, 1)
  assert.equal(inheritedTrait(next.offspring[3]), 'Ivory')
  for (const child of next.offspring) {
    assert.equal(child.generation, 3)
    for (const [i, allele] of child.alleles.entries()) {
      const pair = next.parents[i].alleles
      for (const read of [a => a.lift, a => a.spread, a => a.repeat.hue, a => a.repeat.recessive,
        a => a.repeat.density, a => a.repeat.foliage.span, a => a.repeat.shape.reach]) {
        assert.ok(pair.some(axis => read(axis) === read(allele)))
      }
    }
  }
  next.offspring[0].alleles[0].repeat.foliage.width = 0
  next.offspring[1].axis.repeat.shape.edge.bite = 42
  assert.deepEqual(first, snapshot)
  for (const bad of [0, -1, 4]) assert.throws(() => nextFamily(first, 0, bad), RangeError)
  assert.throws(() => crossPlants(original, founder('Daisies'), 1), RangeError)
})

test('adopted roses pass on direct edits and grafts without discarding unrelated hidden traits', () => {
  const child = first.offspring[0]
  const smaller = programTraits(child)[0].adjust(19)
  const edited = graft(smaller, duplicate(founder('Tulip')), 'shape')
  const family = crossPlants(edited, mates('Rose').Apricot, 514)
  for (const seed of family.offspring) {
    const [left] = seed.alleles
    assert.deepEqual(left.repeat.shape.child, edited.axis.repeat.shape.child)
    assert.equal(left.repeat.density, edited.axis.repeat.density)
    assert.ok(child.alleles.some(copy => copy.repeat.hue === left.repeat.hue))
  }
  assert.ok(family.offspring.some(p => inheritedTrait(p) === 'Carries ivory'))
  assert.deepEqual(firstFamily(original, 'Ivory').offspring[0], child)
  assert.notDeepEqual(mutate(edited).axis, edited.axis)
})

test('grandchild petal count, pigment and opening rewind consistently on the cane and in close-up', () => {
  const rose = nextFamily(first, 0, 1).offspring[3]
  const samples = []
  for (const [view, variants] of [['Stem study', stemNames], ['Flower study', flowerNames]]) {
    const clock = {}
    const plant = exhibit(view, variants.indexOf('Rose'), new Texture(), { value: 1 }, clock, rose)
    const petal = plant.getObjectByName('Rose petal 0')
    const petals = petal.parent.children.filter(c => c.name.startsWith('Rose petal '))
    assert.equal(petals.length, express('Rose', rose).count)
    clock.seek(1, 0)
    const positions = petal.geometry.attributes.position.array.slice()
    samples.push(petal.geometry.attributes.color.array.slice(0, 3))
    clock.seek(view === 'Stem study' ? 0.77 : 0.18, 0)
    assert.notDeepEqual(petal.geometry.attributes.position.array, positions)
    clock.seek(1, 0)
    assert.deepEqual(petal.geometry.attributes.position.array, positions)
    disposeMeshes(plant)
  }
  assert.deepEqual(samples[0], samples[1])
  assert.ok(samples[0][1] > samples[0][2])
})
