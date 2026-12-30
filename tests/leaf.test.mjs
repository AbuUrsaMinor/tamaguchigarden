import test from 'node:test'
import assert from 'node:assert/strict'
import { Texture, Vector3 } from 'three'
import { exhibit, profile } from '../src/botany/catalogue.ts'
import { bladeSection, leaves, leafNames, leafReference } from '../src/botany/leafRecipe.ts'

function study(name) {
  const clock = {}
  const plant = exhibit('Leaf study', leafNames.indexOf(name), new Texture(), { value: 1 }, clock)
  const [stalk, blade] = leaves[name].division ? plant.children[1].children : plant.children
  const { position, uv } = blade.geometry.attributes
  const front = position.count / 2
  const at = (age, recipe = leaves[name]) => {
    clock.shapeLeaf(recipe, false)
    clock.seek(age)
    return position.array.slice()
  }
  return { at, front, uv, position, blade, stalk, plant, clock }
}

test('all fourteen leaf portraits share a clock with the original Moonveil comparison', () => {
  const clock = {}
  const pair = exhibit('Leaf study', leafReference, new Texture(), { value: 1 }, clock)
  assert.deepEqual(profile('Leaf study').variants, [
    'Willow', 'Lilac', 'White oak', 'Maple', 'Holly', 'Clover', 'Walnut',
    'Fern', 'Grass', 'Ginkgo', 'Monstera', 'Succulent', 'Pear', 'Birch', 'Moonveil',
  ])
  for (const [age] of profile('Leaf study').stages) clock.seek(age)
  assert.ok(pair.getObjectByName('Current'))
  assert.ok(pair.getObjectByName('Unfolding'))
})

test('the same material points return to their old positions after rewind', () => {
  for (const name of leafNames) {
    const { at, plant } = study(name)
    function sample(age) {
      at(age)
      plant.updateMatrixWorld(true)
      const meshes = []
      plant.traverse(obj => {
        if (!obj.isMesh) return
        const { position, normal } = obj.geometry.attributes
        assert.ok(position.array.every(Number.isFinite), name)
        assert.ok(normal.array.every(Number.isFinite), name)
        meshes.push([obj.matrixWorld.toArray(), position.array.slice()])
      })
      return meshes
    }
    const earlier = sample(0.42)
    for (const age of [1, 0.1, 0.7, 0]) assert.notDeepEqual(sample(age), earlier, name)
    assert.deepEqual(sample(0.42), earlier, name)
  }
})

test('lilac shoulders extend below the joint and willow retains its slender profile', () => {
  for (const name of ['Lilac', 'Willow']) {
    const { at, front, uv, position } = study(name)
    at(1)
    let low = Infinity, width = 0, height = 0, left = 0
    for (let k = 0; k < front; k++) {
      if (uv.getX(k) === 0) left = position.getX(k)
      if (uv.getX(k) !== 1) continue
      low = Math.min(low, position.getY(k))
      width = Math.max(width, position.getX(k) - left)
      height = Math.max(height, position.getY(k) - position.getY(0))
    }
    if (name === 'Lilac') {
      assert.ok(width > 0.75*height && width < 0.94*height)
      assert.ok(low < position.getY(0) - 0.25)
    } else {
      assert.ok(width > 0.23*height && width < 0.30*height)
      assert.ok(low > position.getY(0) - 0.01)
    }
  }
})

test('a margin transfer affects only the rim at each age and keeps the stalk in place', () => {
  const { at, front, uv, stalk } = study('Lilac')
  for (const age of [0, 0.47, 1]) {
    const parent = at(age)
    const length = stalk.scale.y
    const child = at(age, { ...leaves.Lilac, margin: leaves.Willow.margin })
    assert.equal(stalk.scale.y, length)
    let teeth = 0
    for (let k = 0; k < front * 2; k++) {
      if (parent[k*3] === child[k*3] && parent[k*3+1] === child[k*3+1] && parent[k*3+2] === child[k*3+2]) continue
      assert.ok(uv.getX(k) === 0 || uv.getX(k) === 1)
      teeth++
    }
    assert.ok(teeth > leaves.Willow.margin.count)
  }
})

test('opening advances from the base toward the tip and oak bays stay between veins', () => {
  const { at, front, position, uv } = study('White oak')
  const mature = at(1)
  at(0.5)
  const opening = t => {
    let rim = 0
    for (let i = 0; i < front; i++) {
      if (uv.getX(i) === 1 && uv.getY(i) >= t) { rim = i; break }
    }
    const mid = rim - Math.round(0.5 / (1 - uv.getX(rim - 1)))
    return (position.getX(rim) - position.getX(mid)) / (mature[3*rim] - mature[3*mid])
  }
  assert.ok(opening(0.12) > 0.85)
  assert.ok(opening(0.74) < 0.5)
  const oak = leaves['White oak']
  for (let i = 1; i < 100; i++) {
    const row = bladeSection(oak, i/100, 1)
    assert.equal(row.phase, bladeSection({ ...oak, lobes: 0 }, i/100, 1).phase)
    if (Math.abs(Math.round(row.phase) - row.phase) < 0.05) assert.ok(row.bay < 0.03)
    if (row.phase > 1 && Math.abs(0.5 - row.phase % 1) < 0.05) assert.ok(row.bay > 0.68)
  }
})

test('thickness separates the skins around the same surface with a closed rim', () => {
  const { at, front, blade } = study('Lilac')
  const thin = at(1), thick = at(1, { ...leaves.Lilac, thickness: 0.18 })
  for (let i = 0; i < front * 3; i++) {
    const j = i + front * 3
    assert.ok(Math.abs((thick[i] + thick[j]) - (thin[i] + thin[j])) < 1e-6)
    if (i % 3 === 2) assert.ok(thick[i] - thick[j] > thin[i] - thin[j])
  }
  const thickness = k => thick[k*3 + 2] - thick[(k + front)*3 + 2]
  assert.ok(thickness(front - 1) < thickness(Math.floor(front / 2)) * 0.1)
  const edges = new Set()
  const indices = blade.geometry.index.array
  for (let i = 0; i < indices.length; i++) {
    const a = indices[i], b = indices[i % 3 === 2 ? i - 2 : i + 1]
    if (!edges.delete(b * front * 2 + a)) edges.add(a * front * 2 + b)
  }
  assert.equal(edges.size, 0)
})

test('a broad willow keeps its teeth, joint and midrib along the full growing blade', () => {
  const { at, front, uv, stalk } = study('Willow')
  const wide = { ...leaves.Willow, breadth: 1.64 }
  for (const age of [0, 0.3, 0.6, 1]) {
    const narrow = at(age), broad = at(age, wide)
    let joint
    for (let k = 0; k < front; k++) {
      if (uv.getX(k) !== 0.5) continue
      joint ??= k
      for (let axis = 0; axis < 3; axis++) {
        assert.equal(narrow[3*k + axis], broad[3*k + axis])
      }
      const t = uv.getY(k)
      assert.equal(bladeSection(wide, t, 1).edge, bladeSection(leaves.Willow, t, 1).edge)
    }
    const y = (broad[joint*3 + 1] + broad[(joint + front)*3 + 1]) / 2
    const tip = stalk.position.y + stalk.geometry.parameters.path.getPoint(1).y * stalk.scale.y
    assert.ok(y > stalk.position.y && y < tip && tip - y < 0.07)
  }
})

test('both sides branch from the same midrib positions throughout unfolding', () => {
  for (const name of leafNames) {
    if (!leaves[name].veins.length) continue
    const { at, blade, uv, front } = study(name)
    const { anatomy } = blade.geometry.attributes
    const origins = leaves[name].veins
    for (const age of [0.35, 1]) {
      at(age)
      let last = 0, lastT = 0, branches = 0
      for (let k = 0; k < front; k++) {
        if (uv.getX(k) !== 0.5) continue
        const phase = anatomy.getX(k), t = uv.getY(k)
        assert.equal(anatomy.getY(k), 0)
        // The asymmetry at the edge must not create a jump in the first
        // strip of triangles on either side of the shared centre column.
        for (const neighbour of [k - 1, k + 1]) {
          assert.ok(Math.abs(anatomy.getX(neighbour) - phase) < 0.01)
        }
        if (phase >= branches + 1 && branches < origins.length) {
          const crossing = lastT + (t - lastT) * (branches + 1 - last) / (phase - last)
          assert.ok(Math.abs(crossing - origins[branches]) < 0.001, name)
          branches++
        }
        last = phase
        lastT = t
      }
      assert.equal(branches, origins.length)
    }
  }
})

test('the rays of both fans meet at the petiole and open to separate tips', () => {
  for (const name of ['Maple', 'Ginkgo']) {
    const { at, front, uv, position, stalk } = study(name)
    const widths = []
    for (const age of [0.2, 0.6, 1]) {
      at(age)
      const joint = stalk.position.y + 0.86 * stalk.scale.y
      let width = 0
      for (let k = 0; k < front; k++) {
        if (uv.getY(k) === 0) {
          assert.ok(Math.abs(position.getX(k)) < 0.01)
          assert.ok(Math.abs(position.getY(k) - joint) < 0.012)
        }
        width = Math.max(width, position.getX(k))
      }
      widths.push(width)
    }
    assert.ok(widths[0] < widths[1] && widths[1] < widths[2])
    assert.ok(widths[2] > 1.5)
  }
})

test('filling the ginkgo notch preserves the fan base and the branching rays', () => {
  const { at, front, uv, blade } = study('Ginkgo')
  const { anatomy } = blade.geometry.attributes
  for (const age of [0.4, 1]) {
    const split = at(age)
    const rays = Array.from({ length: front }, (_, k) => anatomy.getX(k))
    const filled = at(age, { ...leaves.Ginkgo, lobes: 0 })
    let deepest = 0, location = 0
    for (let k = 0; k < front; k++) {
      assert.equal(anatomy.getX(k), rays[k])
      const offset = filled[3*k+1] - split[3*k+1]
      if (uv.getY(k) === 0) assert.equal(offset, 0)
      if (uv.getY(k) === 1 && offset > deepest) {
        deepest = offset
        location = uv.getX(k)
      }
    }
    assert.ok(deepest > 0.1 && location > 0.45 && location < 0.5)
    assert.deepEqual(at(age), split)
  }
})

test('holly spines end on side veins and can soften without moving those veins', () => {
  const holly = leaves.Holly
  for (const side of [-1, 1]) {
    let peaks = 0
    for (let i = 0; i < 800; i++) {
      const row = bladeSection(holly, i/800, side)
      const smooth = bladeSection({ ...holly, spines: 0 }, i/800, side)
      assert.equal(row.phase, smooth.phase)
      if (row.radius > smooth.radius * 1.25) {
        assert.ok(Math.abs(row.phase - Math.round(row.phase)) < 0.05)
        peaks++
      }
    }
    assert.ok(peaks >= holly.veins.length)
  }
})

test('clover and walnut keep every leaflet attached as the shared axis extends', () => {
  for (const name of ['Clover', 'Walnut']) {
    const { at, plant } = study(name)
    const [axis, ...leaflets] = plant.children
    assert.equal(leaflets.length, name === 'Clover' ? 3 : 9)
    for (const age of [0, 0.39, 1, 0.2]) {
      at(age)
      plant.updateMatrixWorld(true)
      const stations = new Set()
      for (const leaflet of leaflets) {
        const joint = leaflet.children[0].localToWorld(new Vector3())
        const onPath = axis.geometry.parameters.path.getPoints(1000)
        assert.ok(onPath.some(p => axis.localToWorld(p).distanceTo(joint) < 0.003))
        stations.add(joint.y)
      }
      assert.equal(stations.size, name === 'Clover' ? 1 : 5)
      if (name === 'Walnut') {
        const [first, second, third, fourth, tip] = [...stations]
        assert.ok(first < second && second < third && third < fourth && fourth < tip)
        assert.ok(tip - fourth < fourth - third)
      }
    }
  }
})

test('changing fern width preserves the coil and reconstructs every leaflet on reset', () => {
  const { at, plant } = study('Fern')
  const [shaft, leaflets] = plant.children
  for (const age of [0.1, 0.48, 1]) {
    at(age)
    const axis = shaft.geometry.attributes.position.array.slice()
    const original = leaflets.geometry.attributes.position.array.slice()
    at(age, { ...leaves.Fern, breadth: 1.8 })
    assert.deepEqual(shaft.geometry.attributes.position.array, axis)
    assert.notDeepEqual(leaflets.geometry.attributes.position.array, original)
    assert.ok(leaflets.geometry.attributes.position.array.every(Number.isFinite))
    at(age)
    assert.deepEqual(leaflets.geometry.attributes.position.array, original)
  }
})

test('every fern pinna joins the main axis and keeps its lobes through unrolling', () => {
  const { at, stalk, blade, position, uv } = study('Fern')
  const { anatomy } = blade.geometry.attributes
  const stations = new Set()
  at(1)
  for (let k = 0; k < position.count; k++) {
    if (uv.getX(k) !== 0.5 || uv.getY(k) !== 0) continue
    const station = anatomy.getZ(k)
    const base = new Vector3().fromBufferAttribute(position, k)
    assert.ok(base.distanceTo(stalk.geometry.parameters.path.getPoint(station)) < 0.00001)
    stations.add(station)
  }
  assert.equal(stations.size, 25)
  const lobes = anatomy.array.slice()
  for (const age of [0.4, 0, 0.8]) {
    at(age)
    assert.deepEqual(anatomy.array, lobes)
  }
})

test('grass adds material below an existing tip and keeps the base fixed', () => {
  const { at, uv, front, position } = study('Grass')
  let previousBase = 1, previousHeight = 0
  for (const age of [0, 0.32, 0.74, 1]) {
    at(age)
    assert.equal(uv.getY(front - 1), 1)
    assert.ok(uv.getY(0) < previousBase)
    previousBase = uv.getY(0)
    assert.ok(Math.abs(position.getY(0) + 2.35) < 0.05)
    const height = position.getY(front-1) - position.getY(0)
    assert.ok(height > previousHeight)
    previousHeight = height
  }
  assert.equal(previousBase, 0)
})

test('Monstera has three off-centre through-holes with closed, consistently wound rims', () => {
  const { at, blade } = study('Monstera')
  at(1)
  const indices = blade.geometry.index.array
  const vertices = new Set(indices)
  const edges = new Set()
  const count = blade.geometry.attributes.position.count
  for (let i = 0; i < indices.length; i++) {
    const a = indices[i], b = indices[i % 3 === 2 ? i - 2 : i + 1]
    assert.ok(!edges.has(a*count + b))
    edges.add(a*count + b)
  }
  for (const edge of edges) {
    assert.ok(edges.has((edge % count)*count + Math.floor(edge/count)))
  }
  // Euler characteristic counts through-holes independently of the outline.
  assert.equal(vertices.size - edges.size / 2 + indices.length / 3, 2 - 2*3)
  const { uv } = blade.geometry.attributes
  const holes = []
  for (let k = 0; k < count/2; k++) {
    if (!vertices.has(k)) holes.push(uv.getX(k))
  }
  assert.ok(holes.length && holes.every(u => u > 0.5 && u < 0.65))
})

test('Monstera openings widen between the midrib and the split margins', () => {
  const { at, blade, front, uv } = study('Monstera')
  const used = new Set(blade.geometry.index.array)
  const holes = []
  for (let k = 0; k < front; k++) {
    if (used.has(k) || !used.has(k - 1)) continue
    let end = k
    while (!used.has(end)) end++
    holes.push([k - 1, end])
  }
  assert.ok(holes.length > 0)
  const { anatomy } = blade.geometry.attributes
  let previous = 0
  for (const age of [0.1, 0.45, 1]) {
    at(age)
    let width = 0
    for (const [a, b] of holes) {
      let edge = b
      while (uv.getX(edge) < 1) edge++
      const start = anatomy.getY(a), end = anatomy.getY(b)
      assert.ok(0 < start && start < end && end < anatomy.getY(edge))
      width += end - start
    }
    assert.ok(width > previous)
    previous = width
  }
})

test('the succulent is thickest inside the blade and tapers to its rim', () => {
  const { at, position, front } = study('Succulent')
  at(1)
  const middle = Math.floor(front / 2)
  const thickness = k => position.getZ(k) - position.getZ(k + front)
  assert.ok(thickness(middle) > 0.5)
  assert.ok(thickness(0) < 0.02 && thickness(front-1) < 0.02)
})

test('surface edits keep the same veins, silhouette and motion through replay', () => {
  for (const name of leafNames) {
    const { at, blade, plant } = study(name)
    const recipe = leaves[name]
    const paint = { ...recipe.surface, sideVeins: 0, sheen: 0.7, mottling: 0.6, chevron: 0 }
    for (const age of [0.41, 1, 0.2]) {
      const original = at(age)
      const anatomy = blade.geometry.attributes.anatomy.array.slice()
      assert.deepEqual(at(age, { ...recipe, surface: paint }), original)
      assert.deepEqual(blade.geometry.attributes.anatomy.array, anatomy)
      const materials = []
      plant.traverse(obj => {
        if (obj.material?.uniforms.surface) materials.push(obj.material.uniforms)
      })
      assert.equal(materials.length, recipe.division ? 2*recipe.division.pairs + 1 : 1)
      assert.equal(new Set(materials.map(m => m.leaflet.value)).size, materials.length)
      for (const m of materials) assert.deepEqual(m.surface.value, paint)
      assert.deepEqual(at(age), original)
      for (const m of materials) assert.deepEqual(m.surface.value, recipe.surface)
    }
  }
})
