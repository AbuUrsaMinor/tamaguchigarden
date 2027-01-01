import test from 'node:test'
import assert from 'node:assert/strict'
import { Texture } from 'three'
import { stock } from '../src/botany/stock.ts'
import { express, founder, recipes } from '../src/botany/program.ts'
import { firstFamily, mates, nextFamily } from '../src/botany/breeding.ts'
import { exhibit, profile } from '../src/botany/catalogue.ts'
import { disposeMeshes } from '../src/rendering/living.ts'

test('all stock entries have three repeatable same-species crosses with distinct siblings', () => {
  for (const { species } of stock) {
    const source = founder(species)
    const options = Object.keys(mates(species))
    assert.equal(options.length, 3)
    const seeds = new Set()
    for (const name of options) {
      const family = firstFamily(source, name)
      assert.deepEqual(family, firstFamily(source, name))
      seeds.add(family.seed)
      assert.equal(family.offspring.length, 4)
      const traits = new Set()
      for (const member of [...family.parents, ...family.offspring]) {
        assert.equal(member.species, species)
        const form = express(species, member)
        assert.ok(form.count > 0 && form.count <= recipes[species].limit)
        assert.equal(member.version, 2)
        if (member.alleles) traits.add([form.count, form.length, form.width, form.spread, form.lift].join())
      }
      assert.equal(traits.size, 4, species + ' × ' + name)
      const next = nextFamily(family, 1, 3)
      assert.deepEqual(next, nextFamily(family, 3, 1))
      for (const child of next.offspring) {
        for (const [i, copy] of child.alleles.entries()) {
          const pair = next.parents[i].alleles
          for (const read of [a => a.repeat.blooms, a => a.repeat.shape.breadth, a => a.repeat.foliage.width,
            a => a.repeat.density, a => a.repeat.recessive]) {
            assert.ok(pair.some(axis => read(axis) === read(copy)), species)
          }
        }
      }
    }
    assert.equal(seeds.size, 3)
    assert.deepEqual(source, founder(species))
    assert.throws(() => firstFamily(source, 'Unknown'), RangeError)
  }
})

function carriers(species) {
  return firstFamily(founder(species), Object.keys(mates(species))[0])
}

test('every first pairing hides a trait that two siblings can pass on together', () => {
  for (const { species } of stock) {
    const family = carriers(species)
    const trait = family.parents[1].axis.repeat.recessive
    assert.ok(trait)
    for (const child of family.offspring) {
      assert.equal(child.axis.repeat.recessive, undefined)
      assert.equal(child.alleles[1].repeat.recessive, trait)
    }
    const pairs = [[0,1], [0,2], [0,3], [1,2], [1,3], [2,3]]
    const child = pairs.flatMap(([i,j]) => nextFamily(family, i, j).offspring)
      .find(p => p.axis.repeat.recessive === trait)
    assert.ok(child, species)
    assert.ok(child.alleles.every(a => a.repeat.recessive === trait))
    const visible = express(species, child)
    const control = structuredClone(child)
    delete control.axis.repeat.recessive
    const ordinary = express(species, control)
    const key = trait === 'ivory' ? 'ivory' : trait === 'compact' ? 'length' : 'width'
    assert.notEqual(visible[key], ordinary[key], species)
  }
})

test('inherited specimens grow and rewind in every whole plant and available flower view', () => {
  const veins = new Texture()
  for (const item of stock) {
    const { species } = item
    const child = nextFamily(carriers(species), 0, 1).offspring[0]
    const views = [[item.model, item.stem ?? 0]]
    if (item.flower !== undefined) views.push(['Flower study', item.flower])
    for (const [model, variant] of views) {
      const clock = {}
      const plant = exhibit(model, variant, veins, { value: 1 }, clock, child)
      function sample(age) {
        clock.seek(age, 0)
        plant.updateMatrixWorld(true)
        const result = []
        plant.traverseVisible(mesh => {
          if (!mesh.isMesh) return
          const points = mesh.geometry.attributes.position
          result.push(...mesh.matrixWorld.elements, points.count)
          if (mesh.morphTargetInfluences) result.push(...mesh.morphTargetInfluences)
          if (mesh.isInstancedMesh) result.push(mesh.count, ...mesh.instanceMatrix.array.slice(0, 16))
          for (let i = 0; i < points.count; i += Math.ceil(points.count / 8)) {
            result.push(points.getX(i), points.getY(i), points.getZ(i))
          }
        })
        assert.ok(result.every(Number.isFinite), species)
        return result
      }
      const age = profile(model, variant).portrait
      const grown = sample(age)
      assert.ok(grown.length > 0, species)
      assert.notDeepEqual(sample(age*0.18), grown, species)
      assert.deepEqual(sample(age), grown, species)
      disposeMeshes(plant)
    }
  }
})
