import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { Texture } from 'three'
import { stock } from '../src/botany/stock.ts'
import { disposeMeshes } from '../src/rendering/living.ts'
import { profile, exhibit } from '../src/botany/catalogue.ts'
import { depth, duplicate, express, founder, graft, maxDepth, mutate, recipes } from '../src/botany/program.ts'
import { fortnight } from '../src/botany/fortnight.ts'
import { planting } from '../src/botany/gardenStudy.ts'

const names = Object.keys(recipes)

test('every study has a bounded, reproducible genome and independently seeded siblings', () => {
  assert.deepEqual(stock.map(item => item.species).sort(), [...names].sort())
  for (const name of names) {
    const parent = founder(name)
    assert.equal(express(name).count, recipes[name].count)
    const snapshot = JSON.parse(JSON.stringify(parent))
    assert.deepEqual(mutate(parent), mutate(snapshot))
    assert.notDeepEqual(mutate(parent).axis, mutate(parent, 1).axis)
    let p = duplicate(duplicate(parent))
    assert.equal(depth(p.axis.repeat.shape), maxDepth)
    assert.throws(() => duplicate(p), RangeError)
    for (let i = 0; i < 80; i++) {
      p = mutate(p)
      const form = express(name, p)
      assert.ok(form.count > 0 && form.count <= recipes[name].limit)
      for (let j = 0; j < 80; j++) {
        assert.ok(form.outline(j/80, 80) > 0)
        assert.ok(form.size(j) > 0 && form.size(j) <= 1)
      }
    }
    assert.deepEqual(parent, snapshot)
    assert.deepEqual(parent, founder(name))
  }
})

test('crossing copies only the selected branch, including descendants, across every species', () => {
  for (const name of names) for (const other of names) {
    const host = mutate(founder(name))
    const donor = duplicate(founder(other))
    const original = structuredClone(host)
    const source = donor.axis.repeat
    const target = host.axis.repeat
    const child = graft(host, donor, 'repeat')
    assert.deepEqual(child.axis, { ...host.axis, repeat: source })
    assert.equal(child.species, name)
    assert.equal(child.generation, 3)
    assert.deepEqual(graft(host, donor, 'shape').axis.repeat, { ...target, shape: source.shape })
    assert.deepEqual(graft(host, donor, 'edge').axis.repeat.shape, { ...target.shape, edge: source.shape.edge })
    const side = graft(host, donor, 'branch')
    assert.deepEqual(side.axis.repeat.shape, { ...target.shape, child: source.shape })
    assert.throws(() => graft(host, side, 'branch'), RangeError)
    assert.notEqual(side.axis.repeat.shape.child.child, source.shape.child)
    child.axis.repeat.shape.child.edge.bite = 1
    assert.deepEqual(donor, duplicate(founder(other)))
    assert.deepEqual(host, original)
  }
  assert.throws(() => express('Dewcap', founder('Sapling')), RangeError)
})

function geometry(root) {
  const digest = createHash('sha256')
  root.updateMatrixWorld(true)
  root.traverseVisible(mesh => {
    if (!mesh.isMesh) return
    const points = mesh.geometry.attributes.position.array
    assert.ok(points.every(Number.isFinite), mesh.name)
    digest.update(points)
    if (mesh.morphTargetInfluences) digest.update(new Float32Array(mesh.morphTargetInfluences))
    for (const pose of mesh.geometry.morphAttributes.position ?? []) digest.update(pose.array)
    digest.update(new Float32Array(mesh.matrixWorld.elements))
    if (mesh.isInstancedMesh) {
      assert.ok(mesh.count <= mesh.instanceMatrix.count, mesh.name)
      const transforms = mesh.instanceMatrix.array.subarray(0, mesh.count*16)
      assert.ok(transforms.every(Number.isFinite), mesh.name)
      digest.update(transforms)
    }
  })
  return digest.digest('hex')
}

test('mutation and recursive pattern grafts change real geometry in every stock plant and flower detail and survive rewind', () => {
  const views = stock.flatMap(({ species, model, stem, flower }) => [
    { name: species, model, variant: stem ?? 0 },
    ...flower === undefined ? [] : [{ name: species, model: 'Flower study', variant: flower }],
  ])
  for (const { name, model, variant } of views) {
    const portrait = name === 'Dandelion' ? (model === 'Flower study' ? 0.4 : 0.64) : profile(model).portrait
    function study(program) {
      const clock = {}
      const plant = exhibit(model, variant, new Texture(), { value: 1 }, clock, program)
      clock.seek(portrait, 0)
      const hash = geometry(plant)
      clock.seek(0, 0)
      clock.seek(portrait, 0)
      assert.equal(geometry(plant), hash, name)
      disposeMeshes(plant)
      return hash
    }
    const p = founder(name)
    const initial = study(p)
    assert.equal(study(), initial, name)
    assert.notEqual(study(mutate(p)), initial, name)
    const divided = study(duplicate(p))
    assert.notEqual(divided, initial, name)
    const donor = duplicate(founder(name === 'Rosette' ? 'Silverfrond' : 'Rosette'))
    assert.notEqual(study(graft(p, donor, 'branch')), divided, name)
  }
})

test('the numbered garden applies the same instructions at maximum density and recursion', () => {
  const programs = Object.fromEntries(names.map(name => {
    const p = duplicate(duplicate(founder(name)))
    p.axis.repeat.density = 100
    return [name, p]
  }))
  const { group, seek } = fortnight(new Texture(), { value: 1 }, planting(0), programs)
  seek(114)
  const tree = group.getObjectByName('Sapling')
  assert.equal(tree.getObjectsByProperty('name', 'Fork').length, 9*3*6)
  assert.equal(tree.getObjectByName('Blossom centres').count, 9*3*4*3)
  assert.equal(group.getObjectByName('Rosettes').count, 75*recipes.Rosette.limit)
  assert.equal(group.getObjectByName('Ray petals').instanceMatrix.count, 196*recipes.Daisies.limit)
  const mature = geometry(tree)
  seek(43)
  geometry(group)
  seek(114)
  assert.equal(geometry(tree), mature)
})

test('inherited opening pace changes intermediate poses while preserving attachment and maturity', () => {
  for (const name of names) {
    const host = founder(name)
    const donor = founder(name === 'Moonveil' ? 'Silverfrond' : 'Moonveil')
    const inherited = express(name, graft(host, donor, 'repeat'))
    const shapeOnly = express(name, graft(host, donor, 'shape'))
    assert.notEqual(inherited.open(0.5), 0.5)
    assert.equal(shapeOnly.open(0.5), 0.5)
    assert.equal(inherited.open(0), 0)
    assert.equal(inherited.open(1), 1)
    for (let j = 0; j < 100; j++) assert.ok(inherited.open(j/100) < inherited.open((j+1)/100))
  }
})

test('Moonveil mutation and whole-pattern grafts alter foliage before bloom', () => {
  const parent = founder('Moonveil')
  const donor = founder('Silverfrond')
  function develop(program) {
    const clock = {}
    const plant = exhibit('Moonveil', 0, new Texture(), { value: 1 }, clock, program)
    clock.seek(18, 0)
    const leaves = plant.getObjectsByProperty('name', 'Leaf').slice(2)
    const heads = plant.getObjectsByProperty('name', 'Flower')
    assert.ok(heads.every(head => !head.visible))
    const outline = leaves.map(geometry)
    clock.seek(43, 0)
    const petal = heads[0].children.find(mesh => mesh.renderOrder === 1)
    return { outline, count: heads.length, colour: petal.material.uniforms.base.value.getHex() }
  }
  const original = develop(parent)
  assert.deepEqual(develop(undefined), original)
  const mutant = develop(mutate(parent))
  const hybrid = develop(graft(parent, donor, 'repeat'))
  for (const change of [mutant, hybrid]) {
    assert.notEqual(change.outline.length, original.outline.length)
    assert.notEqual(change.outline[0], original.outline[0])
    assert.notEqual(change.colour, original.colour)
  }
  assert.ok(mutant.count > 1)
  assert.equal(hybrid.outline.length, 10)
  const mixed = graft(mutate(parent), donor, 'foliage')
  const leavesOnly = develop(mixed)
  assert.equal(leavesOnly.colour, mutant.colour)
  assert.equal(leavesOnly.count, mutant.count)
  assert.equal(leavesOnly.outline.length, hybrid.outline.length)
  assert.notDeepEqual(leavesOnly.outline, mutant.outline)
  assert.equal(develop(duplicate(mixed)).count, 5)
  assert.equal(develop(duplicate(duplicate(mixed))).count, 7)
  const edge = develop(graft(parent, donor, 'edge'))
  assert.equal(edge.colour, original.colour)
  assert.equal(edge.count, original.count)
  assert.notDeepEqual(edge.outline, original.outline)
})

test('Moonveil forks grow from reached joints and bear attached flowers on replay', () => {
  let program = founder('Moonveil')
  for (const count of [3, 7]) {
    program = duplicate(program)
    const clock = {}
    const plant = exhibit('Moonveil', 0, new Texture(), { value: 1 }, clock, program)
    const heads = plant.getObjectsByProperty('name', 'Flower')
    const primary = plant.getObjectsByProperty('name', 'Side shoot')
    const secondary = plant.getObjectsByProperty('name', 'Daughter shoot')
    const stems = [plant.children[0], ...primary, ...secondary]
    assert.equal(stems.length, count)
    assert.equal(heads.length, count)
    clock.seek(43, 0)
    const mature = geometry(plant)
    for (const day of [72, 0, 20, 23, 26, 27.5, 28, 29, 30, 31, 32, 33, 34, 43]) {
      clock.seek(day, 0)
      for (let i = 1; i < count; i++) {
        const stem = stems[i]
        if (day < 22) assert.equal(stem.visible, false)
        if (!stem.visible) {
          assert.equal(heads[i].visible, false)
          continue
        }
        const parent = stems[Math.floor((i-1)/2)].geometry
        const joint = (i <= 2 ? [0.39, 0.412] : [0.46, 0.62])[(i-1)%2]
        const portion = mesh => mesh.drawRange.count/mesh.index.count
        assert.ok(portion(parent) >= joint)
        const branch = stem.geometry
        const origin = parent.parameters.path.getPointAt(joint)
        assert.ok(origin.distanceTo(branch.parameters.path.getPointAt(0)) < 1e-6)
        const tip = branch.parameters.path.getPointAt(portion(branch))
        assert.ok(tip.distanceTo(heads[i].position) < 1e-6)
      }
    }
    assert.ok(heads.every(head => head.visible))
    assert.equal(geometry(plant), mature)
  }
})
