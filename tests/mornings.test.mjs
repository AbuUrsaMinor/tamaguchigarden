import test from 'node:test'
import assert from 'node:assert/strict'
import { Matrix4, Mesh, Texture, Vector3 } from 'three'
import { moonveil, silverfrond } from '../src/botany/genome.ts'
import { morningAt, morningCount, secondMoonveil } from '../src/botany/mornings.ts'
import { daisyAt, globeAt, moonveilAt, silverfrondAt } from '../src/botany/growth.ts'
import { meadow } from '../src/botany/meadow.ts'
import { sapling } from '../src/botany/sapling.ts'
import { fortnight } from '../src/botany/fortnight.ts'
import { planting, seasonAt, season } from '../src/botany/gardenStudy.ts'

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
      if (obj.name === 'Daisy shoots' || obj.name === 'Globe shoots') {
        snapshot.push(obj.geometry.attributes.position.array.slice(), obj.geometry.attributes.color.array.slice())
      }
      if (obj.isInstancedMesh) {
        assert.ok(obj.count <= obj.instanceMatrix.count)
        snapshot.push(obj.instanceMatrix.array.slice(), obj.instanceColor?.array.slice())
        if (obj.morphTexture) snapshot.push(obj.morphTexture.image.data.slice())
      }
    })
    for (const part of tree.children) {
      if (part.visible) snapshot.push(part.geometry.attributes.position.array.slice(), part.geometry.attributes.color?.array.slice())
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

function meadowStudy() {
  const clock = []
  const group = meadow(clock)
  const seek = (day, ages) => clock.forEach(step => step(day, ages))
  return { group, seek }
}

test('a globe lifts a covered bud, spreads from the top and leaves full-length dry stalks', () => {
  const { group, seek } = meadowStudy()
  const spokes = group.getObjectByName('Spokes')
  const stars = group.getObjectByName('Florets')
  const matrix = new Matrix4()
  function pose(age) {
    // Isolate the first globe, holding the others below ground.
    seek(1, [age, ...Array(7).fill(-5)])
    const lengths = []
    const directions = []
    for (let i = 0; i < spokes.count; i++) {
      spokes.getMatrixAt(i, matrix)
      const axis = new Vector3().setFromMatrixColumn(matrix, 1)
      lengths.push(axis.length())
      directions.push(axis.normalize().y)
    }
    stars.getMatrixAt(0, matrix)
    return { lengths, directions, y: matrix.elements[13] }
  }
  const bud = pose(-0.7)
  const opening = pose(1)
  const bloom = pose(3)
  const dry = pose(8)
  assert.ok(globeAt(-1).bud > 0 && bud.y < bloom.y)
  assert.ok(bud.directions.every(y => y > 0.9))
  assert.ok(opening.directions.some(y => y < 0.8) && opening.directions.every(y => y > -0.5))
  assert.ok(bloom.directions.some(y => y < -0.9))
  assert.equal(dry.lengths.length, bloom.lengths.length)
  assert.equal(bloom.lengths.length, 232)
  assert.ok(Math.min(...dry.lengths) >= Math.min(...bloom.lengths) - 1e-6)
  assert.deepEqual(pose(1), opening)
})

test('the meadow has staggered buds, opening rays, spent discs and new shoots', () => {
  const { group, seek } = meadowStudy()
  const rays = group.getObjectByName('Ray petals')
  const discs = group.getObjectByName('disc')
  const counts = new Set()
  const sprigs = 196
  for (let day = 1; day <= 14; day++) {
    seek(day, Array(8).fill(-5))
    counts.add(rays.count)
    assert.ok(discs.count > 0 && rays.count > 0)
    const flowers = Array.from({ length: sprigs }, (_, i) => daisyAt(day, i))
    assert.equal(discs.count, flowers.filter(f => f.bud > 0).length)
    assert.ok(flowers.some(f => f.open === 1 && !f.dry))
    assert.ok(flowers.some(f => f.bud && !f.open))
    assert.ok(flowers.some(f => f.dry > 0.9))
  }
  assert.ok(counts.size > 10)
  for (let i = 0; i < sprigs; i++) {
    const poses = Array.from({ length: 14 }, (_, day) => daisyAt(day+1, i))
    assert.ok(poses.some(p => p.height < 0.1))
    assert.ok(poses.some(p => p.open === 1 && !p.dry))
    assert.ok(poses.some(p => p.dry === 1))
  }
})

test('the meadow and gallery open the same globe florets in the same order', async () => {
  const { exhibit } = await import('../src/botany/catalogue.ts')
  const { disposeMeshes } = await import('../src/rendering/living.ts')
  const { group, seek } = meadowStudy()
  const clock = {}
  const plant = exhibit('Purple globe', 0, new Texture(), { value: 1 }, clock)
  const fieldStars = group.getObjectByName('Florets')
  const portraitStars = plant.getObjectByName('Florets')
  for (const age of [-1, 0.6, 1.4, 3, 7]) {
    seek(1, [age, ...Array(7).fill(-5)])
    clock.seek(age + 4, 0)
    assert.equal(fieldStars.count, portraitStars.count)
    assert.deepEqual(fieldStars.instanceColor.array.slice(0, fieldStars.count * 3),
      portraitStars.instanceColor.array)
  }
  disposeMeshes(plant)
  disposeMeshes(group)
})

test('numbered lab gardens replay a season independently of the fourteen mornings', () => {
  const plot = planting(0)
  assert.deepEqual(plot, planting(0))
  assert.notDeepEqual(plot.first, planting(1).first)
  assert.notEqual(plot.meadowSeed, planting(1).meadowSeed)
  assert.deepEqual(seasonAt(-1, plot), seasonAt(0, plot))
  assert.deepEqual(seasonAt(150, plot), seasonAt(season.end, plot))
  const [soil, shoots, bloom, seeds, blossom] = season.stages.map(([day]) => seasonAt(day, plot))
  assert.equal(soil.standing, false)
  assert.equal(soil.tree, 0)
  assert.equal(soil.fern, 0)
  assert.ok(soil.caps.every(cap => cap.height === 0))
  assert.equal(moonveilAt(moonveil, shoots.first).blooms[0].bud, 0)
  assert.equal(moonveilAt(moonveil, bloom.first).blooms[0].open, 1)
  assert.equal(moonveilAt(moonveil, seeds.first).blooms[0].fruit, 1)
  assert.equal(blossom.standing, false)
  assert.equal(moonveilAt(secondMoonveil, blossom.second).blooms[0].open, 1)
  assert.equal(seasonAt(120, plot).tree, 1)
  assert.equal(morningAt(1).fern, 17)
})

test('the meadow starts bare, rewinds, and keeps the falling stalk rooted', () => {
  const { group, seek } = fortnight(new Texture(), { value: 1 }, planting(0))
  const heads = group.getObjectByName('Florets')
  const rosettes = group.getObjectByName('Rosettes')
  const shoots = group.getObjectByName('Daisy shoots')
  const flower = group.children[0]
  function root() {
    return flower.localToWorld(new Vector3(0, -1.72, 0))
  }
  function frame() {
    return [heads.count, heads.instanceMatrix.array.slice(0, heads.count * 16),
      rosettes.instanceMatrix.array.slice(0, rosettes.count * 16), shoots.geometry.attributes.position.array.slice()]
  }
  seek(43.2)
  const expected = frame()
  const soil = root()
  assert.ok(heads.count && rosettes.count && shoots.geometry.drawRange.count)
  seek(83)
  assert.ok(flower.rotation.x < -1)
  assert.ok(soil.distanceTo(root()) < 1e-6)
  seek(120)
  seek(0)
  assert.equal(heads.count + rosettes.count + shoots.geometry.drawRange.count, 0)
  seek(43.2)
  assert.deepEqual(frame(), expected)
  assert.equal(Math.abs(flower.rotation.x), 0)
  assert.ok(soil.distanceTo(root()) < 1e-6)
})

test('the sapling carries folded leaves at its tip and leaves each open blade on its node', () => {
  const { tree, seek } = sapling()
  const leaves = tree.getObjectByName('Sapling leaves')
  const trunk = tree.getObjectByName('Trunk')
  const leaf = new Mesh(leaves.geometry, leaves.material)
  const matrix = new Matrix4()
  const tip = new Vector3()
  function base(i) {
    leaves.getMatrixAt(i, matrix)
    return new Vector3().setFromMatrixPosition(matrix)
  }
  function movingLeaves() {
    const slots = []
    for (let i = 0; i < leaves.count; ++i) {
      leaves.getMorphAt(i, leaf)
      if (leaf.morphTargetInfluences[0] < 1 && leaf.morphTargetInfluences.some(w => w > 0)) slots.push(i)
    }
    return slots
  }
  seek(0)
  const pair = movingLeaves()
  assert.equal(pair.length, 2)
  assert.ok(base(pair[0]).distanceTo(base(pair[1])) < 1e-6)
  const pos = trunk.geometry.attributes.position
  for (let step = 0; step < 60; ++step) {
    seek(step / 100)
    tip.fromBufferAttribute(pos, pos.count - 1)
    assert.ok(movingLeaves().some(i => base(i).distanceTo(tip) < 1e-5), 'leaf at tip, step ' + step)
  }
  seek(0.074)
  const blade = movingLeaves().find(i => !pair.includes(i))
  assert.ok(blade !== undefined)
  const rising = base(blade)
  seek(0.24)
  const fixed = base(blade)
  assert.ok(fixed.y > rising.y)
  seek(1)
  assert.ok(base(blade).distanceTo(fixed) < 1e-6)
  assert.equal(movingLeaves().length, 0)
})

test('sapling blossoms follow the canopy and can return without changing mature foliage', () => {
  const { tree, seek } = sapling()
  const centres = tree.getObjectByName('Blossom centres')
  const petals = tree.getObjectByName('Sapling petals')
  const leaves = tree.getObjectByName('Sapling leaves')
  const matrix = new Matrix4()
  function count(mesh) {
    let n = 0
    for (let i = 0; i < mesh.count; i++) {
      mesh.getMatrixAt(i, matrix)
      if (matrix.getMaxScaleOnAxis() > 0) n++
    }
    return n
  }
  seek(0.6, 1)
  assert.equal(count(petals), 0)
  seek(12 / 14)
  assert.ok(count(petals) > 0 && count(centres) < centres.count)
  seek(1)
  assert.equal(count(centres), centres.count)
  assert.equal(count(petals), centres.count * 5)
  const canopy = leaves.instanceMatrix.array.slice()
  const flowers = petals.instanceMatrix.array.slice()
  seek(1, 1.26)
  assert.equal(count(petals), 0)
  assert.deepEqual(leaves.instanceMatrix.array, canopy)
  seek(1, 1)
  assert.deepEqual(petals.instanceMatrix.array, flowers)
})
