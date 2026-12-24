import test from 'node:test'
import assert from 'node:assert/strict'
import { CatmullRomCurve3, Texture, TubeGeometry, Vector3 } from 'three'
import { specimen } from '../src/botany/specimen.ts'
import { foldingFrond } from '../src/botany/unfurl.ts'
import { gallery, moonveil, silverfrond } from '../src/botany/genome.ts'
import { lastDay, milestones, moonveilAt, moonveilNodes, silverfrondAt, stage } from '../src/botany/growth.ts'

test('age can be scrubbed in either direction without changing the saved specimen', () => {
  for (const [family, sample] of [['Moonveil', moonveilAt], ['Silverfrond', silverfrondAt]]) {
    for (const genome of gallery(family, 1)) {
      Object.freeze(genome)
      const before = sample(genome, 32.5)
      for (let d = 0; d <= lastDay; d++) sample(genome, d, 1)
      assert.deepEqual(sample(genome, 32.5), before)
      assert.deepEqual(sample(genome, -12), sample(genome, 0))
      assert.deepEqual(sample(genome, 150), sample(genome, lastDay))
    }
    for (const [day, label] of milestones[family]) assert.equal(stage(family, day), label)
  }
})

test('Moonveil grows lower leaves first, then side branches and overlapping flower heads', () => {
  const g = { ...moonveil, blooms: 4 }
  const seedling = moonveilAt(g, 0)
  assert.equal(seedling.leaves.filter(l => l.size > 0).length, 2)
  assert.ok(seedling.blooms.every(b => b.bud === 0 && b.branch === 0))
  const { blooms } = moonveilAt(g, 43)
  assert.equal(blooms[0].open, 1)
  assert.ok(blooms[3].bud > 0 && blooms[3].open < 0.1)
  const late = moonveilAt(g, 60)
  assert.ok(late.blooms[0].shed > 0)
  assert.equal(late.blooms[3].dry, 0)
  assert.ok(late.leaves[2].dry > late.leaves.at(-1).dry)
  assert.ok(moonveilAt(g, lastDay).blooms.every(b => b.shed === 1 && b.fruit === 1))
})

test('paired leaves precede stem extension and never precede their attachment point', () => {
  for (let leaves = 4; leaves <= 10; leaves++) {
    const g = { ...moonveil, leaves }
    const nodes = moonveilNodes(g)
    const visible = day => moonveilAt(g, day).leaves.filter(l => l.size > 0).length
    assert.equal(visible(3), 2)
    assert.equal(visible(9), 4)
    assert.equal(visible(43), leaves)
    assert.ok(moonveilAt(g, 17).height < 0.25)
    assert.equal(moonveilAt(g, 32).height, 1)
    for (let i = 1; i < nodes.length; i++) {
      assert.ok(nodes[i].length > nodes[i - 1].length)
      assert.ok(nodes[i].stalk > nodes[i - 1].stalk)
    }
    for (let day = 0; day < 33; day += 0.25) {
      const state = moonveilAt(g, day)
      state.leaves.forEach(({ size }, i) => {
        if (size > 0) assert.ok(state.height >= nodes[Math.floor(i / 2)].node)
        if (i % 2) assert.equal(size, state.leaves[i - 1].size)
      })
    }
  }
})

test('Silverfrond opens the curl and renews the crown independently of the portrait slider', () => {
  const curl = silverfrondAt(silverfrond, 14)
  assert.equal(silverfrondAt(silverfrond, 0).opening, 0)
  assert.ok(curl.opening > 0 && curl.opening < 1)
  assert.equal(curl.fronds[3].size, 0)
  assert.ok(curl.fronds[0].open > curl.fronds.at(-1).open)
  for (let day = 0; day <= lastDay; day += 0.5) {
    const age = silverfrondAt(silverfrond, day)
    for (const frond of age.fronds) if (frond.open > 0) assert.equal(frond.size, 1)
  }
  const older = silverfrondAt(silverfrond, lastDay)
  assert.equal(older.opening, 1)
  assert.equal(older.fronds[0].dry, 1)
  assert.equal(older.fronds[3].dry, 0)
  assert.deepEqual(silverfrondAt({ ...silverfrond, unfold: 100 }, 14), curl)
})

test('a fiddlehead pays out its existing length without stretching the released stem', () => {
  const path = new CatmullRomCurve3([new Vector3(), new Vector3(0, 1, 0), new Vector3(1, 3, 0.5)])
  const point = new Vector3(), previous = new Vector3(), opposite = new Vector3()
  const shaft = new TubeGeometry(path, 512, 0.02, 8)
  const fold = foldingFrond(path, -1, 0.24)
  fold.shaft(shaft)
  for (const open of [0, 0.2, 0.5, 0.82, 0.99, 1]) {
    const cut = fold.open(open)
    const positions = shaft.attributes.position
    let length = 0
    for (let i = 0; i <= 512; i++) {
      const s = i / 512
      point.fromBufferAttribute(positions, i * 9)
      point.lerp(opposite.fromBufferAttribute(positions, i * 9 + 4), 0.5)
      if (s <= cut) assert.ok(point.distanceTo(path.getPointAt(s)) < 1e-5)
      if (i) length += previous.distanceTo(point)
      previous.copy(point)
    }
    assert.ok(Math.abs(length / path.getLength() - 1) < 0.001)
  }
})

function centralBlade(plant) {
  let blade
  plant.traverse(mesh => {
    if (mesh.geometry?.name === 'Fiddlehead blade') blade = mesh
  })
  return blade
}

test('wound leaf tissue turns as a rigid roll, including across different leaflets', () => {
  for (const division of [0, 1, 2]) {
    const study = {}
    const plant = specimen({ ...silverfrond, division }, new Texture(), { value: 1 }, study)
    const mesh = centralBlade(plant)
    const points = day => {
      study.seek(day, 0)
      plant.updateMatrixWorld(true)
      const attr = mesh.geometry.attributes.position
      return [0.38, 0.51, 0.67, 0.76].map(u => new Vector3()
        .fromBufferAttribute(attr, Math.floor(u * attr.count)).applyMatrix4(mesh.matrixWorld))
    }
    const start = points(0)
    const turned = points(9)
    for (let i = 1; i < start.length; i++) {
      assert.ok(Math.abs(start[0].distanceTo(start[i]) - turned[0].distanceTo(turned[i])) < 1e-5)
    }
    const direction = p => p[1].clone().sub(p[0])
    assert.ok(direction(start).angleTo(direction(turned)) > 0.3)
  }
})

test('released fern leaflets stay put while the remaining tip opens and on replay', () => {
  for (const division of [0, 1, 2]) {
    const study = {}
    const plant = specimen({ ...silverfrond, division }, new Texture(), { value: 1 }, study)
    const surface = centralBlade(plant).geometry.attributes.position
    study.seek(35, 0)
    const halfway = surface.array.slice()
    study.seek(53, 0)
    // PlaneGeometry rows run from tip to base. Divided blades are built base first.
    const lower = a => division ? a.slice(0, 30) : a.slice(-390, -360)
    const upper = a => division ? a.slice(-30) : a.slice(0, 30)
    assert.deepEqual(lower(surface.array), lower(halfway))
    assert.notDeepEqual(upper(surface.array), upper(halfway))
    study.seek(14, 0)
    assert.notDeepEqual(lower(surface.array), lower(halfway))
    study.seek(35, 0)
    assert.deepEqual(surface.array, halfway)
  }
})

test('attached petals stay above the leaves as heads open, nod and wilt', () => {
  const point = new Vector3()
  for (const g of [moonveil, { ...moonveil, blooms: 4 },
    { ...moonveil, leaves: 10, bladeWidth: 100, rise: 55, nod: 65, cup: 125, curl: -45 }]) {
    const study = {}
    const plant = specimen(g, new Texture(), { value: 1 }, study)
    for (const day of [26, 35, 43, 55, 59]) {
      for (const thirst of [0, 1]) {
        study.seek(day, thirst)
        plant.updateMatrixWorld(true)
        let high = -Infinity, low = Infinity
        plant.traverseVisible(mesh => {
          if (!mesh.isMesh) return
          const isLeaf = mesh.parent.name === 'Leaf'
          const attached = mesh.parent.name === 'Flower' && mesh.renderOrder > 0 &&
            mesh.morphTargetInfluences[2] === 0
          if (!isLeaf && !attached) return
          for (let j = 0; j < mesh.geometry.attributes.position.count; j++) {
            const { y } = mesh.getVertexPosition(j, point).applyMatrix4(mesh.matrixWorld)
            if (isLeaf) high = Math.max(high, y)
            else low = Math.min(low, y)
          }
        })
        assert.ok(Number.isFinite(low - high) && low > high, `Day ${day}, gap ${low - high}`)
      }
    }
  }
})

test('drought changes posture and watering leaves old tissue old', () => {
  const wet = moonveilAt(moonveil, 58)
  const dry = moonveilAt(moonveil, 58, 1)
  assert.ok(dry.leaves[2].droop > wet.leaves[2].droop)
  assert.ok(dry.blooms[0].droop > wet.blooms[0].droop)
  assert.equal(dry.blooms[0].dry, wet.blooms[0].dry)
  assert.ok(wet.blooms[0].dry > 0)
  const old = silverfrondAt(silverfrond, lastDay)
  const wilt = silverfrondAt(silverfrond, lastDay, 1)
  assert.deepEqual(old.fronds[0], wilt.fronds[0])
  assert.ok(old.fronds[3].droop < wilt.fronds[3].droop)
})

test('development stays finite and bounded across sibling structures', () => {
  for (const g of [...gallery('Moonveil', 1), ...gallery('Silverfrond', 1)]) {
    for (let day = 0; day <= lastDay; day += 0.5) {
      const state = g.family === 'Moonveil' ? moonveilAt(g, day, 1) : silverfrondAt(g, day, 1)
      const organs = state.fronds ?? [...state.leaves, ...state.blooms]
      for (const item of organs) {
        for (const value of Object.values(item)) assert.ok(value >= 0 && value <= 1)
      }
    }
  }
})
