import test from 'node:test'
import assert from 'node:assert/strict'
import { crossLeaves, firstFamily, inheritedBlade, leafAge, leafEdge } from '../src/botany/leafInheritance.ts'

test('willow and lilac produce visibly varied siblings that carry a hidden smooth edge', () => {
  const [willow, lilac] = firstFamily.parents.map(({ genes }) => inheritedBlade(genes))
  const widths = firstFamily.offspring.map(({ genes }) => {
    assert.equal(leafEdge(genes), 'Toothed')
    assert.ok(genes.edge.includes('Smooth'))
    return inheritedBlade(genes).breadth
  })
  assert.ok(widths.every(width => width > willow.breadth && width < lilac.breadth))
  assert.ok(Math.max(...widths) - Math.min(...widths) > 1)
})

test('crossing two carriers reproduces the same grandchildren and brings back the smooth edge', () => {
  const next = crossLeaves(firstFamily, 0, 1)
  assert.deepEqual(next, crossLeaves(firstFamily, 1, 0))
  assert.deepEqual(next.parents, firstFamily.offspring.slice(0, 2))
  const smooth = next.offspring.filter(({ genes }) => leafEdge(genes) === 'Smooth')
  assert.equal(smooth.length, 1)
  assert.equal(inheritedBlade(smooth[0].genes).margin.count, 0)
  assert.throws(() => crossLeaves(firstFamily, 0, 0), RangeError)
})

test('inherited unfolding changes the pose age without shifting emergence or maturity', () => {
  const [willow, lilac] = firstFamily.parents.map(({ genes }) => genes)
  assert.ok(leafAge(willow, 0.4) < 0.4)
  assert.ok(leafAge(lilac, 0.4) > 0.4)
  for (const genes of [willow, lilac]) {
    assert.equal(leafAge(genes, 0), 0)
    assert.equal(leafAge(genes, 1), 1)
  }
})
