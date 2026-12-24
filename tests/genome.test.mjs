import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { controls, families, gallery, isGenome, moonveil, offspring, readGenome, same, silverfrond, traits } from '../src/botany/genome.ts'

test('saved genomes must have a valid value for every trait', () => {
  assert.ok(isGenome(JSON.parse(JSON.stringify(moonveil))))
  assert.equal(isGenome(null), false)
  assert.equal(isGenome({ ...moonveil, generation: 0 }), false)
  for (const key of traits) {
    assert.equal(isGenome({ ...moonveil, [key]: controls[key][2] + 1 }), false)
    assert.equal(isGenome({ ...moonveil, [key]: undefined }), false)
  }
})

test('crossing is repeatable and leaves both parents unchanged', () => {
  const parent = Object.freeze({ ...moonveil })
  const donor = Object.freeze({ ...offspring(parent, 532), hue: 350, petals: 13, bend: -80, width: 40 })
  const child = offspring(parent, 412, donor)
  assert.deepEqual(child, offspring(parent, 412, donor))
  assert.equal(child.generation, 3)
  assert.ok(traits.some(key => child[key] === donor[key] && child[key] !== parent[key]))
  assert.ok(traits.some(key => child[key] === parent[key] && child[key] !== donor[key]))
})

test('older plants keep their inherited traits when loaded', () => {
  const untagged = { ...moonveil, generation: 18, blooms: 4 }
  delete untagged.family
  delete untagged.version
  assert.deepEqual(readGenome(untagged), { ...moonveil, generation: 18, blooms: 4 })
  assert.equal(readGenome({ ...silverfrond, version: 2 }), undefined)
  assert.equal(readGenome({ ...silverfrond, division: 3 }), undefined)
  const legacy = {
    seed: 319, generation: 8, petals: 5, layers: 2, width: 98, cup: 64,
    curl: 37, ripple: 43, stamens: 18, hue: 207, glow: 74, silk: 54, bend: 72, twist: 46,
  }
  assert.deepEqual(readGenome(legacy), { ...moonveil, ...legacy })
  assert.equal(readGenome({ ...legacy, petals: -4 }), undefined)
  assert.equal(readGenome({}), undefined)
})

test('a gallery number selects the same specimen after regeneration and storage', () => {
  const reference = JSON.parse(readFileSync(new URL('../docs/founders.json', import.meta.url), 'utf8'))
  assert.deepEqual(reference.silverfrondBatch1, gallery('Silverfrond', 1))
  assert.deepEqual(reference.moonveil, moonveil)
  assert.deepEqual(reference.silverfrond, silverfrond)
  for (const family of families) {
    const batch = gallery(family, 1)
    assert.equal(batch.length, 16)
    assert.equal(new Set(batch.map(g => g.seed)).size, 16)
    assert.deepEqual(batch, gallery(family, 1))
    assert.notDeepEqual(batch, gallery(family, 2))
    batch.forEach((g, index) => {
      assert.equal(g.family, family)
      assert.equal(g.slot, index + 1)
      assert.equal(g.batch, 1)
      assert.ok(same(g, readGenome(JSON.parse(JSON.stringify(g)))))
      assert.equal(offspring(g, 9).slot, undefined)
    })
  }
})

test('Silverfrond inherits groups from both parents and only crosses within its family', () => {
  const a = Object.freeze(silverfrond)
  const b = Object.freeze({ ...a, fronds: 9, division: 0, sweep: 70, bronze: 100 })
  assert.throws(() => offspring(a, 200, moonveil), RangeError)
  assert.throws(() => offspring(moonveil, 200, a), RangeError)
  const g = offspring(a, 200, b)
  assert.equal(['fronds', 'division', 'sweep', 'bronze'].filter(k => g[k] === b[k]).length, 2)
  assert.equal(g.generation, 2)
  assert.deepEqual(g, offspring(a, 200, b))
  assert.equal(new Set(gallery('Silverfrond', 1).map(plant => plant.division)).size, 3)
})

test('fern mutation chains stay bounded and change the shape', () => {
  let g = silverfrond
  for (let seed = 0; seed < 1000; seed++) {
    const child = offspring(g, seed)
    assert.ok(isGenome(child))
    assert.ok(child.division !== g.division || Math.abs(child.spread - g.spread) >= 20)
    g = child
  }
})

test('siblings explore different bloom arrangements and leaf silhouettes', () => {
  const family = Array.from({ length: 256 }, (_, i) => offspring(moonveil, i * 81281))
  assert.equal(new Set(family.map(g => g.blooms)).size, 4)
  for (const g of family) {
    assert.ok(g.blooms !== moonveil.blooms || Math.abs(g.petals - moonveil.petals) >= 3)
    assert.ok(Math.abs(g.lobes - moonveil.lobes) >= 33 || Math.abs(g.bladeWidth - moonveil.bladeWidth) >= 26)
  }
})

test('long mutation chains retain valid, changing traits', () => {
  let parent = moonveil
  for (let seed = 0; seed < 10000; seed++) {
    const child = offspring(parent, seed)
    assert.ok(isGenome(child))
    assert.ok(traits.some(key => child[key] !== parent[key]))
    assert.equal(child.generation, seed + 2)
    parent = child
  }
})
