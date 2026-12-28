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

test('paired leaves form at the crown before their internodes lengthen', () => {
  for (let leaves = 4; leaves <= 10; leaves++) {
    const g = { ...moonveil, leaves }
    const nodes = moonveilNodes(g)
    assert.equal(moonveilAt(g, 3).leaves.filter(l => l.size > 0).length, 2)
    assert.equal(moonveilAt(g, 34).height, 1)
    for (const [i, node] of nodes.entries()) {
      if (!i) continue
      assert.ok(node.length > nodes[i - 1].length)
      assert.ok(node.stalk >= nodes[i - 1].stalk)
      const emerging = moonveilAt(g, node.born + 0.3)
      assert.ok(emerging.height < node.node)
      assert.ok(emerging.leaves[i * 2].size > 0)
      const sibling = emerging.leaves[i * 2 + 1]
      if (sibling) assert.equal(sibling.size, 0)
      assert.ok(moonveilAt(g, node.born + 5.3).height >= node.node - 1e-6)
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

test('attached petals clear the leaves in depth as heads open, nod and wilt', () => {
  const point = new Vector3()
  for (const g of [moonveil, { ...moonveil, blooms: 4 },
    { ...moonveil, leaves: 10, bladeWidth: 100, rise: 55, nod: 65, cup: 125, curl: -45 }]) {
    const study = {}
    const plant = specimen(g, new Texture(), { value: 1 }, study)
    for (const day of [32, 35, 43, 55, 59]) {
      for (const thirst of [0, 1]) {
        study.seek(day, thirst)
        plant.updateMatrixWorld(true)
        // The bent neck carries the flower forward. Where the petals
        // overlap a leaf in the portrait, check their depths in 0.02-unit cells.
        const depths = new Map()
        const cell = () => Math.floor(point.y * 50) * 1024 + Math.floor(point.x * 50)
        function sample(mesh, visit) {
          for (let j = 0; j < mesh.geometry.attributes.position.count; j++) {
            mesh.getVertexPosition(j, point).applyMatrix4(mesh.matrixWorld)
            visit(cell(), point.z)
          }
        }
        plant.traverseVisible(mesh => {
          if (mesh.isMesh && (mesh.parent.name === 'Leaf' || mesh.name === 'Bract')) {
            sample(mesh, (key, z) => depths.set(key, Math.max(depths.get(key) ?? -Infinity, z)))
          }
        })
        let petals = 0
        plant.traverseVisible(mesh => {
          if (mesh.parent?.name !== 'Flower' || !mesh.renderOrder || mesh.morphTargetInfluences[2]) return
          petals++
          sample(mesh, (key, z) => assert.ok(z > (depths.get(key) ?? -Infinity), 'day ' + day))
        })
        assert.ok(petals > 0 && depths.size > 0)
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

test('the terminal bud travels with the rising shoot as bracts open below it', () => {
  for (const blooms of [1, 4]) {
    const g = { ...moonveil, blooms }
    const study = {}
    const plant = specimen(g, new Texture(), { value: 1 }, study)
    const head = plant.getObjectByName('Flower')
    const bracts = plant.children.filter(o => o.name === 'Bract')
    const stalk = plant.children[0].geometry.parameters.path
    for (let day = 17; day <= 34; day++) {
      study.seek(day, 0)
      const pose = moonveilAt(g, day)
      assert.equal(head.visible, day > 28)
      assert.ok(head.position.distanceTo(stalk.getPointAt(pose.height)) < 1e-6)
      assert.equal(bracts.length, 2 * pose.bracts.length)
      bracts.forEach((blade, index) => {
        const { node, size } = pose.bracts[Math.floor(index / 2)]
        assert.ok(blade.position.distanceTo(stalk.getPointAt(Math.min(node, pose.height))) < 1e-6)
        assert.equal(blade.visible, size > 0)
        assert.equal(blade.scale.x, 1)
      })
    }
    assert.ok(bracts.every(blade => blade.scale.x === 1))
  }
})

test('every gallery form changes with age and reconstructs its portrait after seeking', async () => {
  const { plantNames, profile, exhibit } = await import('../src/botany/catalogue.ts')
  const { disposeMeshes } = await import('../src/rendering/living.ts')
  const { existsSync } = await import('node:fs')
  for (const name of plantNames) {
    const { variants, stages, portrait, end } = profile(name)
    assert.ok(existsSync(new URL('../public/plants/' + name.toLowerCase().replace(' ', '-') + '.webp', import.meta.url)))
    assert.equal(stages[0][0], 0)
    assert.ok(stages.every(([t], i) => t <= end && (!i || stages[i-1][0] < t)))
    for (let i = 0; i < Math.max(1, variants.length); i++) {
      const clock = {}
      const plant = exhibit(name, i, new Texture(), { value: 1 }, clock)
      function sample(age) {
        clock.seek(age, 0)
        plant.updateMatrixWorld(true)
        const state = []
        plant.traverseVisible(obj => {
          if (!obj.isMesh) return
          state.push(obj.matrixWorld.toArray(), obj.morphTargetInfluences?.slice())
          if (obj.isInstancedMesh) {
            assert.ok(obj.count <= obj.instanceMatrix.count)
            state.push(obj.instanceMatrix.array.slice(0, obj.count*16))
          } else state.push(obj.geometry.attributes.position.array.slice())
        })
        for (const values of state) if (values) assert.ok(values.every(Number.isFinite), name)
        return state
      }
      const mature = sample(portrait)
      assert.notDeepEqual(sample(0), mature, name)
      sample(end)
      assert.deepEqual(sample(portrait), mature, name)
      disposeMeshes(plant)
    }
  }
})

test('the leaf study opens along the midrib, stays attached and matches the mature reference', async () => {
  const { exhibit, profile } = await import('../src/botany/catalogue.ts')
  const clock = {}
  const comparison = profile('Leaf study').variants.indexOf('Moonveil')
  const study = exhibit('Leaf study', comparison, new Texture(), { value: 1 }, clock)
  const current = study.getObjectByName('Current')
  const proposed = study.getObjectByName('Unfolding')
  const [stalk, blade] = proposed.children
  const { widthSegments: across, heightSegments: along } = blade.geometry.parameters
  const pos = blade.geometry.attributes.position
  const vertex = (row, column) => new Vector3().fromBufferAttribute(pos, (along - row) * (across + 1) + column)
  const span = row => vertex(row, 0).distanceTo(vertex(row, across))
  const widths = () => [span(along / 4), span(3 * along / 4)]
  clock.seek(1, 0)
  assert.deepEqual(current.scale, proposed.scale)
  for (const [i, mesh] of proposed.children.entries()) {
    assert.deepEqual(mesh.geometry.attributes.position.array, current.children[i].geometry.attributes.position.array)
  }
  const [base, tip] = widths()
  clock.seek(0.55, 0)
  const midway = pos.array.slice()
  const [opening, folded] = widths()
  assert.ok(opening / base > 0.7 && folded / tip < 0.25)
  const ring = stalk.geometry.attributes.position
  const sides = stalk.geometry.parameters.radialSegments
  for (const age of [1, 0.74, 0.4, 0.2, 0]) {
    clock.seek(age, 0)
    const joint = vertex(0, across / 2).applyQuaternion(stalk.quaternion.clone().invert())
    // The stalk continues under the blade. Its last full rings surround the joint.
    let attached = false
    for (let j = 0; j < ring.count; j += sides + 1) {
      const rim = new Vector3().fromBufferAttribute(ring, j)
      const centre = new Vector3().fromBufferAttribute(ring, j + sides / 2).lerp(rim, 0.5)
      if (centre.distanceTo(joint) < centre.distanceTo(rim)) attached = true
    }
    assert.ok(attached)
    assert.ok(pos.array.every(Number.isFinite))
  }
  clock.seek(0.55, 0)
  assert.deepEqual(pos.array, midway)
})

test('Moonveil finishes its foliage before showing a bud and lifts the bud before opening', () => {
  for (let leaves = 4; leaves <= 10; leaves++) {
    const g = { ...moonveil, leaves }
    for (let day = 0; day <= 43; day += 0.25) {
      const pose = moonveilAt(g, day, 0)
      if (pose.blooms[0].bud > 0) {
        if (pose.blooms[0].open > 0) assert.equal(pose.height, 1)
        assert.ok(pose.leaves.slice(2).every(l => l.size === 1))
        assert.ok(pose.bracts.every(b => b.size === 1))
      }
      if (pose.blooms[0].open > 0) assert.equal(pose.blooms[0].bud, 1)
    }
    assert.equal(moonveilAt(g, 28, 0).blooms[0].bud, 0)
    assert.ok(moonveilAt(g, 32, 0).blooms[0].bud > 0.5)
    const mature = moonveilAt(g, 43, 0)
    assert.equal(mature.bracts.length, 4)
  }
})

test('both gallery Moonveils share the lab portrait geometry when mature', async () => {
  const { exhibit } = await import('../src/botany/catalogue.ts')
  const { disposeMeshes } = await import('../src/rendering/living.ts')
  const { secondMoonveil } = await import('../src/botany/mornings.ts')
  for (const [variant, g] of [moonveil, secondMoonveil].entries()) {
    const clock = {}
    const plant = exhibit('Moonveil', variant, new Texture(), { value: 1 }, clock)
    const portrait = specimen(g, new Texture(), { value: 1 })
    const organs = root => root.children.filter(o => o.name === 'Leaf' || o.name === 'Bract')
    const blades = organs(plant).slice(2)
    const rest = organs(portrait)
    const surface = o => (o.isMesh ? o : o.children[1]).geometry.attributes.position.array
    clock.seek(22, 0)
    const partial = blades.map(o => surface(o).slice())
    clock.seek(43, 0)
    assert.deepEqual(plant.getObjectByName('Flower').position, portrait.getObjectByName('Flower').position)
    for (const [i, organ] of blades.entries()) {
      assert.deepEqual(organ.position, rest[i].position)
      assert.deepEqual(surface(organ), surface(rest[i]))
    }
    clock.seek(7, 1)
    clock.seek(22, 0)
    for (const [i, organ] of blades.entries()) {
      if (organ.visible) assert.deepEqual(surface(organ), partial[i])
    }
    disposeMeshes(plant)
    disposeMeshes(portrait)
  }
})

test('the seedling straightens into paired leaves and carries a leafy tip until the bud takes over', async () => {
  const { exhibit } = await import('../src/botany/catalogue.ts')
  const { disposeMeshes } = await import('../src/rendering/living.ts')
  for (const variant of [0, 1]) {
    const clock = {}
    const plant = exhibit('Moonveil', variant, new Texture(), { value: 1 }, clock)
    const hook = plant.getObjectByName('Seedling')
    const head = plant.getObjectByName('Flower')
    const leaves = plant.children.filter(o => o.name === 'Leaf' || o.name === 'Bract')
    const hookPos = hook.geometry.attributes.position
    clock.seek(1, 0)
    assert.ok(hook.visible)
    const bent = hookPos.array.slice()
    assert.ok(leaves[0].position.distanceTo(leaves[1].position) < 1e-6)
    assert.ok(hookPos.getY(Math.floor(hookPos.count / 2)) > leaves[0].position.y)
    clock.seek(3.999, 0)
    const joint = leaves[0].position.clone()
    for (let day = 4; day <= 30; day += 0.25) {
      clock.seek(day, 0)
      assert.ok(!hook.visible)
      assert.equal(head.visible, day > 28)
      const crown = leaves.filter(o => o.visible && o.position.distanceTo(head.position) < 1e-6)
      assert.ok(crown.length, 'no leaves at the tip on day ' + day)
      if (day <= 18) assert.ok(leaves[0].position.distanceTo(joint) < 1e-5)
      if (day >= 22) assert.ok(leaves[0].position.y < joint.y - 0.25)
    }
    const budHeight = head.position.y
    clock.seek(32, 0)
    assert.ok(head.position.y > budHeight)
    clock.seek(1, 0)
    assert.deepEqual(hookPos.array, bent)
    disposeMeshes(plant)
  }
})

test('the emerging hook gains length as it straightens', async () => {
  const { exhibit } = await import('../src/botany/catalogue.ts')
  const { disposeMeshes } = await import('../src/rendering/living.ts')
  const clock = {}
  const plant = exhibit('Moonveil', 0, new Texture(), { value: 1 }, clock)
  const tube = plant.getObjectByName('Seedling').geometry
  const { tubularSegments, radialSegments } = tube.parameters
  const position = tube.attributes.position
  const point = new Vector3(), opposite = new Vector3(), previous = new Vector3()
  let last = 0
  for (let frame = 0; frame < 40; frame++) {
    clock.seek(frame / 10, 0)
    let length = 0
    for (let i = 0; i <= tubularSegments; i++) {
      const j = i * (radialSegments + 1)
      point.fromBufferAttribute(position, j).lerp(opposite.fromBufferAttribute(position, j + radialSegments / 2), 0.5)
      if (i) length += previous.distanceTo(point)
      previous.copy(point)
    }
    assert.ok(length >= last - 1e-6)
    last = length
  }
  disposeMeshes(plant)
})

test('successive mature pairs have longer midribs and wider blades on both gallery Moonveils', async () => {
  const { exhibit } = await import('../src/botany/catalogue.ts')
  const { disposeMeshes } = await import('../src/rendering/living.ts')
  const { secondMoonveil } = await import('../src/botany/mornings.ts')
  for (const [variant, g] of [moonveil, secondMoonveil].entries()) {
    const clock = {}
    const plant = exhibit('Moonveil', variant, new Texture(), { value: 1 }, clock)
    const leaves = plant.children.filter(o => o.name === 'Leaf' || o.name === 'Bract')
    const previous = new Map()
    clock.seek(34, 0)
    for (const [i, leaf] of leaves.entries()) {
      // The second bloom has an unpaired true leaf. Restart the left/right
      // count for the upper leaves at their first paired attachment.
      const side = (leaf.name === 'Leaf' ? i : i - g.leaves - 2) % 2
      const blade = leaf.isMesh ? leaf : leaf.children[1]
      const { widthSegments: across, heightSegments: along } = blade.geometry.parameters
      const pos = blade.geometry.attributes.position
      const a = new Vector3(), b = new Vector3(), mid = new Vector3()
      let length = 0, width = 0
      for (let row = 0; row <= along; row++) {
        const j = row * (across + 1)
        width = Math.max(width, a.fromBufferAttribute(pos, j).distanceTo(b.fromBufferAttribute(pos, j + across)))
        a.fromBufferAttribute(pos, j + across / 2)
        if (row) length += mid.distanceTo(a)
        mid.copy(a)
      }
      const below = previous.get(side)
      if (below) assert.ok(length >= below.length && width >= below.width, 'leaf ' + i)
      previous.set(side, { length, width })
    }
    for (const day of [8, 18, 22, 28, 34, 43]) {
      clock.seek(day, 0)
      for (const leaf of leaves) assert.deepEqual(leaf.scale, new Vector3(1, 1, 1))
    }
    disposeMeshes(plant)
  }
})

test('gallery Moonveil turns each successive pair a quarter turn', async () => {
  const { exhibit } = await import('../src/botany/catalogue.ts')
  const { disposeMeshes } = await import('../src/rendering/living.ts')
  const { secondMoonveil } = await import('../src/botany/mornings.ts')
  for (const [variant, g] of [moonveil, secondMoonveil].entries()) {
    const clock = {}
    const plant = exhibit('Moonveil', variant, new Texture(), { value: 1 }, clock)
    clock.seek(34, 0)
    plant.updateMatrixWorld(true)
    // Skip the seed leaves. Compare each tip to its own attachment on the curved stem.
    const leaves = plant.children.filter(o => o.name === 'Leaf' || o.name === 'Bract').slice(2)
    assert.equal(leaves.length, g.leaves + 8)
    let previous
    for (const leaf of leaves) {
      const blade = leaf.isMesh ? leaf : leaf.children[1]
      const tip = new Vector3().fromBufferAttribute(blade.geometry.attributes.position, blade.geometry.parameters.widthSegments / 2)
      const heading = tip.applyMatrix4(blade.matrixWorld).sub(leaf.position).setY(0).normalize()
      if (previous) {
        const dot = previous.heading.dot(heading)
        if (previous.node.equals(leaf.position)) assert.ok(dot < -0.999, 'opposite at one node')
        else assert.ok(Math.abs(dot) < 0.001, 'perpendicular at successive nodes')
      }
      previous = { node: leaf.position, heading }
    }
    disposeMeshes(plant)
  }
})

test('the tight gallery curl contains more turns of the same rib and releases it from the base', () => {
  const path = new CatmullRomCurve3([new Vector3(), new Vector3(0, 1, 0), new Vector3(0, 3, 0)])
  const tube = new TubeGeometry(path, 512, 0.02, 8)
  const fold = foldingFrond(path, 1, 0.11)
  fold.shaft(tube)
  const { position } = tube.attributes
  const centre = i => new Vector3().fromBufferAttribute(position, i * 9)
    .lerp(new Vector3().fromBufferAttribute(position, i * 9 + 4), 0.5)
  for (const age of [0, 0.25, 0.5, 0.8, 1]) {
    const cut = fold.open(age)
    const start = path.getPointAt(cut)
    let length = 0, turn = 0, diameter = 0
    let previous = centre(0), last
    for (let i = 1; i <= 512; i++) {
      const p = centre(i)
      const direction = p.clone().sub(previous)
      length += direction.length()
      if (last) turn += direction.angleTo(last)
      if (i / 512 <= cut) assert.ok(p.distanceTo(path.getPointAt(i / 512)) < 1e-5)
      else diameter = Math.max(diameter, p.distanceTo(start))
      last = direction
      previous = p
    }
    assert.ok(Math.abs(length - path.getLength()) < 0.003)
    if (!age) {
      assert.ok(turn > 3 * 2 * Math.PI)
      assert.ok(diameter < 0.16 * length)
    }
  }
  tube.dispose()
})

test('all three gallery ferns emerge without scaling and release the original blades in order', async () => {
  const { exhibit } = await import('../src/botany/catalogue.ts')
  const { disposeMeshes } = await import('../src/rendering/living.ts')
  for (const variant of [0, 1, 2]) {
    const clock = {}, reference = {}
    const plant = exhibit('Silverfrond', variant, new Texture(), { value: 1 }, clock)
    const lab = specimen({ ...silverfrond, division: 2 - variant }, new Texture(), { value: 1 }, reference)
    const first = plant.getObjectByName('Outer fronds').children[0]
    clock.seek(11, 0)
    assert.equal(first.visible, false)
    for (const day of [11.1, 12, 12.9, 15]) {
      clock.seek(day, 0)
      assert.equal(first.visible, true)
      assert.deepEqual(first.scale, new Vector3(1, 1, 1))
    }
    const blade = centralBlade(plant).geometry.attributes.position
    clock.seek(35, 0)
    const partial = blade.array.slice()
    clock.seek(53, 0)
    reference.seek(53, 0)
    assert.deepEqual(blade.array, centralBlade(lab).geometry.attributes.position.array)
    const base = a => variant === 2 ? a.slice(-390) : a.slice(0, 120)
    const tip = a => variant === 2 ? a.slice(0, 390) : a.slice(-120)
    assert.deepEqual(base(partial), base(blade.array))
    assert.notDeepEqual(tip(partial), tip(blade.array))
    clock.seek(0, 0)
    clock.seek(35, 0)
    assert.deepEqual(blade.array, partial)
    disposeMeshes(plant)
    disposeMeshes(lab)
  }
})

test('meadow studies build rooted leaves before revealing a stalk under the bud', async () => {
  const { exhibit } = await import('../src/botany/catalogue.ts')
  const { disposeMeshes } = await import('../src/rendering/living.ts')
  for (const [name, leafName, bud, bloom] of [
    ['Daisies', 'Rosette leaf', 2, 5], ['Purple globe', 'Strap leaf', 3, 7],
  ]) {
    const clock = {}
    const plant = exhibit(name, 0, new Texture(), { value: 1 }, clock)
    const leaves = plant.children.filter(o => o.name === leafName)
    const stem = plant.getObjectByName('Flower stalk')
    const head = plant.getObjectByName('Flower head')
    const visible = () => leaves.filter(o => o.visible).length
    clock.seek(0, 0)
    const first = visible()
    assert.ok(first > 0 && first < leaves.length)
    clock.seek(1.2, 0)
    assert.ok(visible() > first)
    assert.ok(!stem.visible && !head.visible)
    const base = leaves[0].geometry.attributes.position.array.slice()
    const { path, tubularSegments, radialSegments } = stem.geometry.parameters
    let last = 0
    for (const age of [bud, bud + 0.5, bud + 1, bloom]) {
      clock.seek(age, 0)
      assert.ok(stem.visible && head.visible)
      const rings = stem.geometry.drawRange.count / (radialSegments * 6)
      assert.ok(rings >= last && rings <= tubularSegments)
      last = rings
      const end = path.getPointAt(rings / tubularSegments)
      assert.ok(end.distanceTo(head.position) <= path.getLength() / tubularSegments + 1e-5)
      assert.deepEqual(leaves[0].geometry.attributes.position.array, base)
      for (const leaf of leaves) assert.deepEqual(leaf.scale, new Vector3(1, 1, 1))
    }
    assert.equal(last, tubularSegments)
    assert.equal(visible(), leaves.length)
    disposeMeshes(plant)
  }
})

test('the globe keeps each opening floret on the end of a lengthening spoke', async () => {
  const { exhibit } = await import('../src/botany/catalogue.ts')
  const { disposeMeshes } = await import('../src/rendering/living.ts')
  const clock = {}
  const plant = exhibit('Purple globe', 0, new Texture(), { value: 1 }, clock)
  const spokes = plant.getObjectByName('Spokes')
  const stars = plant.getObjectByName('Florets')
  assert.equal(spokes.count, stars.count)
  const lengths = new Float32Array(spokes.count)
  const tip = new Vector3(), socket = new Vector3()
  for (let i = 30; i <= 76; i++) {
    clock.seek(i / 10, 0)
    for (let j = 0; j < spokes.count; j++) {
      const offset = j * 16
      tip.fromArray(spokes.instanceMatrix.array, offset + 4)
      socket.fromArray(stars.instanceMatrix.array, offset + 12)
      assert.ok(tip.distanceTo(socket) < 1e-6)
      assert.ok(tip.length() >= lengths[j] - 1e-6)
      lengths[j] = tip.length()
    }
  }
  disposeMeshes(plant)
})
