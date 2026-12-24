import test from 'node:test'
import assert from 'node:assert/strict'
import { Texture, Vector3 } from 'three'
import { moonveil, silverfrond } from '../src/botany/genome.ts'
import { morningAt, morningCount, secondMoonveil } from '../src/botany/mornings.ts'
import { moonveilAt, silverfrondAt } from '../src/botany/growth.ts'
import { fortnight } from '../src/botany/fortnight.ts'

test('the fortnight starts with a young fern and ends with the second flower open', () => {
  const days = Array.from({ length: morningCount }, (_, i) => morningAt(i+1))
  assert.equal(days.length, 14)
  assert.deepEqual(morningAt(0), days[0])
  assert.deepEqual(morningAt(15), days.at(-1))
  assert.ok(silverfrondAt(silverfrond, days[0].fern).opening < 0.5)
  assert.equal(silverfrondAt(silverfrond, days[4].fern).opening, 1)
  assert.notEqual(moonveil.hue, secondMoonveil.hue)
  assert.equal(moonveilAt(moonveil, days[0].first).blooms[0].bud, 0)
  assert.equal(moonveilAt(moonveil, days[3].first).blooms[0].open, 1)
  assert.ok(moonveilAt(moonveil, days[9].first).blooms[0].fruit > 0.8)
  const late = moonveilAt(secondMoonveil, days[13].second).blooms[0]
  assert.equal(late.open, 1)
  assert.equal(late.shed, 0)
  assert.equal(days.at(-1).tree, 1)
  assert.ok(days.slice(1).every((day, i) => day.tree > days[i].tree))
})

test('mushrooms appear in separate flushes and stay attached as they rise', () => {
  const { group, seek } = fortnight(new Texture(), { value: 1 })
  const caps = group.getObjectByName('Dewcap')
  for (const day of [1, 2, 3, 5, 6, 8, 10, 12, 14]) {
    seek(day)
    const capStates = morningAt(day).caps
    if (day === 1) assert.ok(capStates.every(c => c.height === 0))
    if (day === 5) assert.ok(capStates[0].height === 0 && capStates[3].fade > 0)
    if ([3, 12].includes(day)) assert.ok(capStates[0].height > 0.8)
    capStates.forEach(({ height }, i) => {
      const stem = caps.children[i*2], cap = caps.children[i*2 + 1]
      assert.equal(stem.visible, height > 0)
      assert.equal(stem.visible, cap.visible)
      const curve = stem.geometry.parameters.path
      const foot = curve.getPoint(0)
      assert.ok(stem.localToWorld(foot.clone()).distanceTo(foot) < 1e-6)
      const neck = stem.localToWorld(curve.getPoint(1))
      assert.ok(neck.distanceTo(cap.getWorldPosition(new Vector3())) < 1e-6)
    })
  }
})

test('jumping back to a morning recovers its geometry and blossom colours', () => {
  const { group, seek } = fortnight(new Texture(), { value: 1 })
  const tree = group.getObjectByName('Sapling')
  function sample(day) {
    seek(day)
    group.updateMatrixWorld(true)
    const snapshot = []
    group.traverseVisible(obj => {
      snapshot.push(obj.matrixWorld.toArray(), obj.morphTargetInfluences?.slice())
      if (obj.isInstancedMesh) {
        assert.ok(obj.count <= obj.instanceMatrix.count)
        snapshot.push(obj.instanceMatrix.array.slice(), obj.instanceColor?.array.slice())
      }
    })
    for (const part of tree.children) {
      if (part.visible) snapshot.push(part.geometry.attributes.position.array.slice())
    }
    for (const values of snapshot) if (values) assert.ok(values.every(Number.isFinite))
    return snapshot
  }
  const end = sample(14)
  const early = sample(3)
  for (let day = 1; day <= 14; day++) sample(day)
  for (const [day, expected] of [[3, early], [14, end]]) {
    const actual = sample(day)
    assert.equal(actual.length, expected.length)
    actual.forEach((values, i) => {
      if (values) assert.ok(values.every((v, j) => Object.is(v, expected[i][j])), 'day ' + day + ', sample ' + i)
      else assert.equal(values, expected[i])
    })
  }
})
