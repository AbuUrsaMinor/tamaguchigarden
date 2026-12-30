import test from 'node:test'
import assert from 'node:assert/strict'
import { Box3, Matrix4, Texture, Vector3 } from 'three'
import { exhibit, profile } from '../src/botany/catalogue.ts'
import { stemNames } from '../src/botany/organStudies.ts'
import { leaves } from '../src/botany/leafRecipe.ts'
import { roseCane, stemLeaves, stemPlan, stems } from '../src/botany/stemRecipe.ts'

const interchangeable = Object.keys(stems)

function study(name) {
  const clock = {}
  const plant = exhibit('Stem study', stemNames.indexOf(name), new Texture(), { value: 1 }, clock)
  const foliage = plant.children.filter(child => child.name.startsWith('Leaf '))
  const shoots = plant.children.filter(child => child.name.startsWith('Shoot '))
  const snapshot = age => {
    clock.seek(age, 0)
    return {
      joints: foliage.map(leaf => leaf.visible ? leaf.position.toArray() : undefined),
      leaves: foliage.map(leaf => leaf.visible && [leaf.quaternion.toArray(), leaf.scale.x,
        leaf.children[1].morphTargetInfluences.slice()]),
      shoots: shoots.map(shoot => shoot.visible && shoot.geometry.attributes.position.array.slice()),
    }
  }
  return { plant, clock, foliage, shoots, snapshot }
}

test('a joint never moves once the growing tip has passed it', () => {
  for (const name of interchangeable) {
    const { snapshot, foliage, shoots } = study(name)
    const plan = stemPlan(stems[name])
    const seats = foliage.map(leaf => {
      const [index, node] = leaf.name.slice(5).split('.').map(Number)
      const shoot = plan[index]
      return { at: shoot.start + shoot.duration*node/shoot.nodes, point: shoot.path.getPointAt(node/shoot.nodes) }
    })
    for (const age of [0.2, 0.4, 0.6, 0.8, 1]) {
      const { joints } = snapshot(age)
      for (const [i, seat] of seats.entries()) {
        if (age < seat.at + 0.001 || !joints[i]) continue
        assert.ok(new Vector3(...joints[i]).distanceTo(seat.point) < 1e-6, `${name} ${foliage[i].name} at ${age}`)
      }
    }
    assert.ok(shoots.every(shoot => shoot.visible), name)
  }
})

test('only the woody stem drops leaves from its older wood', () => {
  for (const name of interchangeable) {
    const { clock, foliage } = study(name)
    const oldest = foliage.find(leaf => leaf.name === 'Leaf 0.1.0')
    clock.seek(0.2, 0)
    assert.ok(oldest.visible, name)
    clock.seek(1, 0)
    assert.equal(oldest.visible, name !== 'Woody', name)
    const tips = foliage.filter(leaf => leaf.name.startsWith(`Leaf 0.${stems[name].nodes}.`))
    assert.ok(tips.length >= stems[name].tuft)
    assert.ok(tips.every(leaf => leaf.visible), name)
  }
})

test('stems begin as small shoots and rewind exactly', () => {
  for (const name of interchangeable) {
    const { snapshot, plant } = study(name)
    const height = () => {
      plant.updateMatrixWorld(true)
      const box = new Box3()
      plant.traverseVisible(obj => { if (obj.name.startsWith('Shoot ')) box.expandByObject(obj, true) })
      return box.getSize(new Vector3()).y
    }
    snapshot(0)
    const sprout = height()
    const earlier = snapshot(0.43)
    snapshot(1)
    assert.ok(height() > 5*sprout, name)
    snapshot(0)
    assert.deepEqual(snapshot(0.43), earlier, name)
  }
})

test('the same leaf can be changed on every node without moving the joints', () => {
  for (const name of interchangeable) {
    const { clock, foliage, snapshot } = study(name)
    const before = snapshot(0.7)
    const first = foliage[0].children[1].geometry
    for (const label of stemLeaves.slice(1)) {
      clock.shapeLeaf(leaves[label], false)
      const shared = foliage[0].children[1].geometry
      assert.notEqual(shared, first, label)
      assert.ok(foliage.every(leaf => leaf.children[1].geometry === shared), label)
      assert.deepEqual(snapshot(0.7).joints, before.joints, label)
    }
    clock.shapeLeaf(leaves[stemLeaves[0]], false)
    assert.deepEqual(snapshot(0.7), before, name)
  }
})

test('a shrub adds new main stems at the soil line before they divide', () => {
  const { snapshot, shoots } = study('Shrub')
  const plan = stemPlan(stems.Shrub)
  const roots = plan.flatMap((shoot, i) => shoot.parent < 0 ? [i] : [])
  assert.equal(roots.length, 4)
  for (const index of roots) {
    const root = plan[index].path.getPointAt(0)
    assert.equal(root.y, -2.29)
    assert.ok(Math.hypot(root.x, root.z) < 0.1)
  }
  snapshot(0)
  assert.equal(shoots.filter(shoot => shoot.visible).length, 1)
  snapshot(1)
  for (const index of roots) assert.ok(shoots.find(shoot => shoot.name === 'Shoot '+index).visible)
})

test('the vine searches beside the stake, then wraps across its front and back without entering it', () => {
  const { plant, snapshot, shoots, clock } = study('Twining')
  const stake = plant.getObjectByName('Stake')
  const { x, z } = stake.position
  const radius = stake.geometry.parameters.radiusTop
  const gap = p => Math.hypot(p.x-x, p.z-z) - radius
  const p = new Vector3()
  const before = snapshot(0.05)
  const leading = new Vector3(...before.joints[1])
  const path = shoots[0].geometry.parameters.path
  assert.ok(gap(leading) > 0.2)
  assert.ok(path.getPoints(300).every(point => point.distanceTo(leading) > 0.04))
  for (const age of [0.25, 0.5, 0.75, 1]) {
    clock.seek(age, 0)
    const contacts = new Set()
    for (const shoot of shoots) {
      if (!shoot.visible) continue
      const skin = shoot.geometry.attributes.position
      for (let k = 0; k < skin.count; k++) {
        p.fromBufferAttribute(skin, k)
        assert.ok(gap(p) >= 0)
        if (gap(p) < 0.004) contacts.add(Math.sign(p.z-z))
      }
    }
    if (age === 1) assert.deepEqual(contacts, new Set([-1, 1]))
  }
  assert.deepEqual(snapshot(0.05), before)
})

test('the climbing leaves stay outside the stake through both tight turns', () => {
  const { clock, foliage, plant } = study('Twining')
  const { x, z, radius } = stems.Twining.stake
  const point = new Vector3()
  for (const name of stemLeaves) {
    clock.shapeLeaf(leaves[name], false)
    for (const age of [0.35, 0.53]) {
      clock.seek(age, 0)
      plant.updateMatrixWorld(true)
      for (const leaf of foliage) {
        if (!leaf.visible || !leaf.name.startsWith('Leaf 0.')) continue
        for (const part of leaf.children) {
          for (let k = 0; k < part.geometry.attributes.position.count; k++) {
            part.getVertexPosition(k, point).applyMatrix4(part.matrix).applyMatrix4(leaf.matrix)
            assert.ok(Math.hypot(point.x-x, point.z-z) > radius, name)
          }
        }
      }
    }
  }
})

test('tendrils reach the wood before coiling and keep their grip through rewind', () => {
  const { plant, clock } = study('Twining')
  const coils = plant.children.filter(part => part.name === 'Gripping tendril')
  assert.equal(coils.length, 3)
  const { x, z, radius } = stems.Twining.stake
  const gap = p => Math.hypot(p.x-x, p.z-z) - radius
  const pose = age => {
    clock.seek(age, 0)
    return coils.map(mesh => mesh.geometry.drawRange.count)
  }
  assert.deepEqual(pose(0), [0, 0, 0])
  const early = pose(0.1)
  assert.ok(early[0] > 0 && early[1] === 0)
  const first = coils[0].geometry
  assert.ok(gap(first.parameters.path.getPointAt(early[0]/first.index.count)) > 0.08)
  pose(1)
  for (const { geometry } of coils) {
    const { path, radius: thickness } = geometry.parameters
    assert.equal(geometry.drawRange.count, geometry.index.count)
    const points = path.getSpacedPoints(128)
    const touching = points.findIndex(p => gap(p) < thickness + 0.001)
    assert.ok(touching > 0)
    let turns = 0
    for (let i = touching; i < points.length; i++) {
      const a = points[i-1], b = points[i]
      assert.ok(Math.abs(gap(b)-thickness) < 0.001)
      const delta = Math.atan2(b.z-z, b.x-x) - Math.atan2(a.z-z, a.x-x)
      turns += Math.atan2(Math.sin(delta), Math.cos(delta))
    }
    assert.ok(Math.abs(turns) > 2*Math.PI)
  }
  assert.deepEqual(pose(0.1), early)
})

test('the rose rises before it arches and branches only from settled leaf joints', () => {
  const { snapshot, shoots, plant } = study('Rose')
  const [cane, ...branches] = stemPlan(roseCane)
  assert.ok(cane.path.getTangentAt(0.35).y > 0.8)
  assert.ok(cane.path.getTangentAt(1).y < 0)
  assert.equal(shoots.length, branches.length + 1)
  for (const [age, count] of [[0.155, 1], [0.31, 3], [0.62, 5], [1, 5]]) {
    snapshot(age)
    assert.equal(shoots.filter(s => s.visible).length, count)
    for (const [i, shoot] of branches.entries()) {
      if (!shoots[i+1].visible) continue
      const joint = plant.getObjectByName('Leaf 0.'+shoot.joint+'.0')
      assert.ok(joint.visible)
      assert.ok(shoot.start > cane.start + cane.duration*shoot.joint/cane.nodes)
      assert.ok(joint.position.distanceTo(shoot.path.getPointAt(0)) < 1e-6)
    }
  }
})

test('rose prickles stay on the same growing skin as the cane thickens and rewinds', () => {
  const { snapshot, shoots } = study('Rose')
  const hooks = shoots[0].getObjectByName('Prickles')
  const skin = shoots[0].geometry.attributes.position
  const foot = i => {
    const matrix = new Matrix4()
    hooks.getMatrixAt(i, matrix)
    return new Vector3().setFromMatrixPosition(matrix)
  }
  snapshot(0.155)
  const early = Array.from({ length: hooks.count }, (_, i) => foot(i))
  assert.ok(early.length > 0)
  const p = new Vector3()
  const vertices = early.map(point => {
    for (let k = 0; k < skin.count; k++) {
      if (p.fromBufferAttribute(skin, k).equals(point)) return k
    }
    assert.fail('foot must sit on the cane')
  })
  const firstShoots = snapshot(0.31)
  const transforms = hooks.instanceMatrix.array.slice(0, hooks.count*16)
  snapshot(1)
  assert.ok(hooks.count > early.length)
  assert.ok(early[0].distanceTo(foot(0)) > 0.001)
  vertices.forEach((k, i) => assert.ok(p.fromBufferAttribute(skin, k).equals(foot(i))))
  snapshot(0)
  assert.deepEqual(snapshot(0.31), firstShoots)
  assert.deepEqual(hooks.instanceMatrix.array.slice(0, hooks.count*16), transforms)
})

test('five fern fronds emerge in sequence and rewind to their own earlier folds', () => {
  const { plant, clock } = study('Fern')
  const fronds = plant.children.filter(part => part.name.startsWith('Frond '))
  assert.equal(fronds.length, 5)
  function at(age) {
    clock.seek(age, 0)
    return fronds.filter(f => f.visible).map(f => ({
      base: f.position.toArray(),
      surfaces: f.children.map(mesh => mesh.geometry.attributes.position.array.slice()),
    }))
  }
  assert.equal(at(0).length, 1)
  const early = at(0.25)
  assert.equal(early.length, 3)
  const halfway = at(0.5)
  assert.equal(halfway.length, 5)
  const late = at(0.75)
  const mature = at(1)
  assert.deepEqual(late[0], mature[0])
  assert.notDeepEqual(late[2].surfaces[1], mature[2].surfaces[1])
  assert.deepEqual(at(0.25), early)
  assert.deepEqual(at(0.5), halfway)
})

test('each fiddlehead pays out a tightly wound rib of nearly constant length', () => {
  const { plant, clock } = study('Fern')
  for (const [i, age] of [0, 0.15, 0.32, 0.42, 0.56].entries()) {
    const frond = plant.getObjectByName('Frond '+i)
    const shaft = frond.children[0].geometry
    const { tubularSegments, radialSegments, path } = shaft.parameters
    const length = path.getLength()
    for (const stage of [age, (age+1)/2, 1]) {
      clock.seek(stage, 0)
      assert.ok(frond.visible)
      const skin = shaft.attributes.position
      // Opposite vertices give the centre of each ring through the coil.
      const rib = Array.from({ length: tubularSegments+1 }, (_, j) => {
        const k = j*(radialSegments+1)
        const opposite = new Vector3().fromBufferAttribute(skin, k+radialSegments/2)
        return new Vector3().fromBufferAttribute(skin, k).lerp(opposite, 0.5)
      })
      const measured = rib.slice(1).reduce((sum, p, k) => sum + p.distanceTo(rib[k]), 0)
      assert.ok(Math.abs(measured/length - 1) < 0.01)
      const span = new Box3().setFromPoints(rib).getSize(new Vector3()).length()
      if (stage === age) assert.ok(span < 0.35*length)
      if (stage === 1) assert.ok(span > 0.85*length)
    }
  }
})

test('grass lifts older joints together when the lower stem extends', () => {
  const { plant, clock } = study('Grass')
  const first = plant.children[0]
  const height = node => first.getObjectByName('Grass joint '+node).position.y
  clock.seek(0.65, 0)
  const lower = height(0)
  const upper = height(2)
  assert.equal(plant.children.filter(shoot => shoot.visible).length, 5)
  clock.seek(0.78, 0)
  assert.ok(height(0) > lower + 0.1)
  assert.ok(Math.abs((height(2) - upper) - (height(0) - lower)) < 1e-8)
  clock.seek(0.65, 0)
  assert.equal(height(0), lower)
  assert.equal(height(2), upper)
})

test('runner daughters rise in order and the tulip makes its bud late', () => {
  const { plant, clock } = study('Runner')
  const daughters = plant.children.filter(child => child.name.startsWith('Daughter'))
  assert.equal(daughters.length, 2)
  for (const [age, count] of [[1, 2], [0.35, 0], [0.58, 1], [1, 2]]) {
    clock.seek(age, 0)
    assert.equal(daughters.filter(daughter => daughter.visible).length, count)
  }
  const tulip = study('Tulip')
  const bud = tulip.plant.getObjectByName('Closed bud')
  tulip.clock.seek(0.55, 0)
  assert.ok(!bud.visible)
  tulip.clock.seek(1, 0)
  assert.ok(bud.visible && bud.position.y > 1)
})

test('the tulip opens its outer ring first and rewinds both petals and pigment', () => {
  const stages = name => profile('Stem study', stemNames.indexOf(name)).stages
  assert.deepEqual(stages('Tulip').slice(-3), [[0.8, 'Bud'], [0.89, 'Opening'], [1, 'Bloom']])

  const { plant, clock } = study('Tulip')
  const petals = plant.getObjectByName('Closed bud').children.filter(p => p.name.startsWith('Petal '))
  assert.equal(petals.length, 6)
  function sample(age) {
    clock.seek(age, 0)
    return petals.map(({ geometry }) => {
      const { position, color } = geometry.attributes
      return { positions: position.array.slice(), colours: color.array.slice() }
    })
  }
  const bud = sample(0.8)
  const parting = sample(0.85)
  const opening = sample(0.89)
  const bloom = sample(1)
  for (const [i, petal] of petals.entries()) {
    const tip = petal.geometry.parameters.widthSegments/2*3
    const radius = pose => Math.hypot(pose[i].positions[tip], pose[i].positions[tip+2])
    if (petal.name.startsWith('Petal 0.')) assert.ok(radius(parting) > radius(bud))
    else assert.deepEqual(parting[i].positions, bud[i].positions)
    assert.ok(radius(opening) > radius(parting))
    assert.ok(radius(bloom) > radius(opening))
  }
  assert.deepEqual(sample(0.89), opening)
  assert.deepEqual(sample(0.85), parting)
  assert.deepEqual(sample(0.8), bud)
})

test('Flower study shows the same tulip petals at the corresponding stem stages', () => {
  const { plant, clock } = study('Tulip')
  const zoom = {}
  const flower = exhibit('Flower study', 0, new Texture(), { value: 1 }, zoom)
  const { stages, variants } = profile('Flower study')
  assert.equal(variants[0], 'Tulip')
  assert.deepEqual(stages.map(([, label]) => label), ['Bud', 'Opening', 'Bloom'])
  const stemStages = profile('Stem study', stemNames.indexOf('Tulip')).stages
  for (const [time, label] of stages.toReversed()) {
    const [age] = stemStages.find(([, stage]) => stage === label)
    clock.seek(age, 0)
    zoom.seek(time, 0)
    const petals = flower.children.filter(child => child.name.startsWith('Petal '))
    assert.equal(petals.length, 6)
    for (const petal of petals) {
      const onStem = plant.getObjectByName(petal.name)
      for (const attr of ['position', 'color']) {
        assert.deepEqual(petal.geometry.attributes[attr].array, onStem.geometry.attributes[attr].array)
      }
    }
  }
})

test('tulip petals bend without stretching or lifting off the stem', () => {
  const { plant, clock } = study('Tulip')
  const head = plant.getObjectByName('Closed bud')
  const petals = head.children.filter(p => p.name.startsWith('Petal '))
  function measure({ geometry }) {
    const { widthSegments: w, heightSegments: h } = geometry.parameters
    const point = row => new Vector3().fromBufferAttribute(geometry.attributes.position, row*(w+1) + w/2)
    let length = 0
    for (let i = 1; i <= h; i++) length += point(i).distanceTo(point(i-1))
    return { length, base: point(h) }
  }
  clock.seek(0.8, 0)
  const closed = petals.map(measure)
  const seat = head.position.clone()
  for (const age of [0.84, 0.89, 0.94, 1]) {
    clock.seek(age, 0)
    assert.deepEqual(head.position, seat)
    assert.deepEqual(head.scale.toArray(), [1, 1, 1])
    petals.map(measure).forEach(({ length, base }, i) => {
      assert.deepEqual(base, closed[i].base)
      assert.ok(Math.abs(length - closed[i].length) < 0.01)
    })
  }
})

test('Delicate shares one reversible bell between the stalk and close view', () => {
  const { plant, clock } = study('Delicate')
  const zoom = {}
  const { variants, stages } = profile('Flower study')
  const flower = exhibit('Flower study', variants.indexOf('Delicate'), new Texture(), { value: 1 }, zoom)
  const stemStages = profile('Stem study', stemNames.indexOf('Delicate')).stages
  const bell = flower.getObjectByName('Bell corolla').geometry.attributes
  const onStem = plant.getObjectByName('Bell corolla').geometry.attributes
  const bud = plant.getObjectByName('Nodding bud')
  const samples = stages.map(([time, label]) => {
    const [age] = stemStages.find(([, stage]) => stage === label)
    clock.seek(age, 0)
    zoom.seek(time, 0)
    assert.deepEqual(bell.position.array, onStem.position.array)
    assert.deepEqual(bell.color.array, onStem.color.array)
    assert.ok(new Vector3(0, 1, 0).applyQuaternion(bud.quaternion).y < 0)
    return { position: bell.position.array.slice(), colour: bell.color.array.slice(), scale: bud.scale.x }
  })
  for (const [i, pose] of samples.entries()) {
    assert.equal(pose.scale, samples[0].scale)
    if (i) assert.notDeepEqual(pose.position, samples[i-1].position)
  }
  zoom.seek(stages[1][0], 0)
  assert.deepEqual(bell.position.array, samples[1].position)
  assert.deepEqual(bell.color.array, samples[1].colour)
})

test('the bell keeps its shoulder and opens five curled tips without turning the valleys inside out', () => {
  const clock = {}
  const index = profile('Flower study').variants.indexOf('Delicate')
  const bell = exhibit('Flower study', index, new Texture(), { value: 1 }, clock)
  const geo = bell.getObjectByName('Bell corolla').geometry
  const { widthSegments: sides, heightSegments: rows } = geo.parameters
  const point = (row, side) => new Vector3().fromBufferAttribute(geo.attributes.position, row*(sides+1)+side)
  const radius = p => Math.hypot(p.x, p.z)
  const rib = () => Array.from({ length: rows }, (_, i) => point(i, 0).distanceTo(point(i+1, 0)))
    .reduce((a, b) => a+b)
  clock.seek(0, 0)
  const closed = rib()
  const foot = point(rows, 0)
  assert.ok(radius(point(0, 0)) < 0.001)
  for (let frame = 1; frame <= 10; frame++) {
    clock.seek(frame/10, 0)
    assert.deepEqual(point(rows, 0), foot)
    assert.ok(Math.abs(rib() - closed) < 0.015)
    for (let row = 0; row <= rows; row++) assert.deepEqual(point(row, 0), point(row, sides))
  }
  for (let i = 0; i < 5; i++) {
    const tip = sides*i/5, valley = sides*(i+0.5)/5
    assert.ok(radius(point(0, tip)) > radius(point(0, valley)) + 0.15)
    assert.ok(point(0, tip).y < point(4, tip).y)
    for (let j = 0; j < rows/4; j++) assert.ok(point(j, valley).y > point(j+1, valley).y)
  }
})

test('the delicate stalk stands under a small bud and bows under a full one without stretching', () => {
  const { plant, clock } = study('Delicate')
  const geometry = plant.getObjectByName('Delicate stalk').geometry
  const { tubularSegments, radialSegments } = geometry.parameters
  const bud = plant.getObjectByName('Nodding bud')
  const lower = plant.getObjectByName('Stalk leaf 0')
  function at(age) {
    clock.seek(age, 0)
    const skin = geometry.attributes.position
    const centres = Array.from({ length: tubularSegments+1 }, (_, i) => {
      const k = i*(radialSegments+1)
      return new Vector3().fromBufferAttribute(skin, k)
        .lerp(new Vector3().fromBufferAttribute(skin, k+radialSegments/2), 0.5)
    })
    return {
      length: centres.slice(1).reduce((sum, p, i) => sum + p.distanceTo(centres[i]), 0),
      top: Math.max(...centres.map(p => p.y)), tip: centres.at(-1), heading: centres.at(-1).y - centres.at(-2).y,
      bud: bud.position.toArray(), lower: lower.position.clone(),
    }
  }
  const young = at(0.38), grown = at(0.76), mature = at(1)
  assert.ok(young.heading > 0)
  assert.equal(young.top, young.tip.y)
  assert.ok(mature.heading < 0)
  assert.ok(mature.top - mature.tip.y > 0.2)
  assert.ok(Math.abs(mature.length - grown.length) < 1e-4)
  assert.ok(mature.lower.distanceTo(grown.lower) < 0.01)
  assert.ok(mature.tip.distanceTo(new Vector3(...mature.bud)) < 1e-4)
  assert.deepEqual(at(0.38), young)
})

test('posy stalks rise in turn and carry their buds at the tips', () => {
  const { plant, clock } = study('Posy')
  const stalks = plant.children.filter(part => part.name.startsWith('Posy stalk'))
  const buds = plant.children.filter(part => part.name.startsWith('Posy bud'))
  function at(age) {
    clock.seek(age, 0)
    assert.deepEqual(buds.map(bud => bud.visible), stalks.map(stalk => stalk.visible))
    return buds.filter(bud => bud.visible).map(bud => bud.position.toArray())
  }
  assert.equal(at(0).length, 0)
  const early = at(0.25)
  assert.equal(early.length, 2)
  const mature = at(1)
  assert.equal(mature.length, 5)
  for (const [i, stalk] of stalks.entries()) {
    const tip = stalk.geometry.parameters.path.getPointAt(1)
    assert.ok(tip.distanceTo(new Vector3(...mature[i])) < 1e-6)
  }
  assert.deepEqual(at(0.25), early)
})

test('Posy keeps open flowers, an unfolding flower and buds together at Opening', () => {
  const { plant, clock } = study('Posy')
  const heads = plant.children.filter(part => part.name.startsWith('Posy bud'))
  const stages = profile('Stem study', stemNames.indexOf('Posy')).stages
  const opening = stages.find(([, label]) => label === 'Opening')[0]
  assert.equal(stages.at(-1)[1], 'Bloom')
  const zoom = {}
  const flower = exhibit('Flower study', profile('Flower study').variants.indexOf('Posy'), new Texture(), { value: 1 }, zoom)
  const blades = obj => obj.children.filter(child => child.name.startsWith('Petal '))
  assert.equal(blades(flower).length, 5)
  const shape = obj => blades(obj).map(({ geometry }) => {
    const { position, color } = geometry.attributes
    return [position.array.slice(), color.array.slice()]
  })
  zoom.seek(0, 0)
  const closed = shape(flower)
  zoom.seek(1, 0)
  const open = shape(flower)
  assert.notDeepEqual(open, closed)
  clock.seek(opening, 0)
  const mixed = heads.map(shape)
  assert.ok(heads.every(head => head.visible))
  assert.deepEqual(mixed.slice(0, 2), [open, open])
  assert.notDeepEqual(mixed[2], closed)
  assert.notDeepEqual(mixed[2], open)
  assert.deepEqual(mixed.slice(3), [closed, closed])
  clock.seek(1, 0)
  for (const head of heads) assert.deepEqual(shape(head), open)
  clock.seek(0, 0)
  clock.seek(opening, 0)
  assert.deepEqual(heads.map(shape), mixed)
})

test('each Posy head opens in turn after reaching its final height and size', () => {
  const { plant, clock } = study('Posy')
  const heads = plant.children.filter(part => part.name.startsWith('Posy bud'))
  const petals = heads.map(head => head.getObjectByName('Petal 0.0'))
  const radius = ({ geometry }) => {
    const tip = geometry.parameters.widthSegments/2
    const { position } = geometry.attributes
    return Math.hypot(position.getX(tip), position.getZ(tip))
  }
  clock.seek(1, 0)
  const seats = heads.map(head => head.matrix.clone().compose(head.position, head.quaternion, head.scale))
  const spread = radius(petals[0])
  const starts = []
  for (let frame = 17; frame <= 50; frame++) {
    clock.seek(frame/50, 0)
    for (const [i, head] of heads.entries()) {
      if (!head.visible || radius(petals[i]) < 0.01) continue
      starts[i] ??= frame
      head.updateMatrix()
      assert.deepEqual(head.matrix, seats[i])
      assert.ok(radius(petals[i]) <= spread + 0.001)
    }
  }
  assert.equal(starts.length, 5)
  for (let i = 1; i < starts.length; i++) assert.ok(starts[i] > starts[i-1])
})

test('Forget-me-not opens from the oldest flower towards a curled tip of closed buds', () => {
  const { plant, clock } = study('Forget-me-not')
  const joints = plant.children.filter(part => part.name.startsWith('Spray joint '))
  const tip = plant.getObjectByName('Folded tip')
  const stem = plant.getObjectByName('Forget-me-not stem').geometry
  const { tubularSegments, radialSegments } = stem.parameters
  const centre = i => {
    const k = i*(radialSegments+1)
    const point = j => new Vector3().fromBufferAttribute(stem.attributes.position, j)
    return point(k).lerp(point(k+radialSegments/2), 0.5)
  }
  function spread(head) {
    const { parameters, attributes } = head.getObjectByName('Petal 0.0').geometry
    const p = new Vector3().fromBufferAttribute(attributes.position, parameters.widthSegments/2)
    return Math.hypot(p.x, p.z)
  }
  function snapshot(age) {
    clock.seek(age, 0)
    assert.ok(centre(tubularSegments).distanceTo(tip.position) < 1e-5)
    assert.ok(spread(tip) < 0.001)
    const visible = joints.filter(joint => joint.visible)
    return visible.map(joint => {
      const nearest = Math.min(...Array.from({ length: tubularSegments+1 }, (_, i) =>
        centre(i).distanceTo(joint.position)))
      assert.ok(nearest < 0.025)
      const [stalk, head] = joint.children
      const facing = new Vector3(0, 1, 0).applyQuaternion(head.quaternion)
      const path = stalk.geometry.parameters.path
      if (stalk.geometry.drawRange.count === stalk.geometry.index.count) {
        assert.ok(facing.dot(path.getTangentAt(1)) > 0.999)
      }
      return { seat: joint.position.clone(), radius: spread(head), facing: facing.applyQuaternion(joint.quaternion) }
    })
  }
  assert.equal(snapshot(0.28).length, 0)
  assert.equal(tip.visible, false)
  const buds = snapshot(0.54)
  assert.equal(tip.visible, true)
  assert.ok(buds.length > 1 && buds.every(b => b.radius < 0.001))
  const opening = snapshot(0.76)
  const bloom = snapshot(1)
  assert.ok(opening.length > buds.length && bloom.length > opening.length)
  assert.ok(opening[0].seat.distanceTo(bloom[0].seat) < 0.001)
  assert.ok(centre(tubularSegments-1).y > tip.position.y)
  for (const stage of [opening, bloom]) {
    const open = stage.filter(b => b.radius > 0.01).length
    assert.ok(open > 0 && open < stage.length)
    assert.ok(stage.slice(0, open).every(b => b.radius > 0.01))
  }
  const faces = bloom.filter(b => b.radius > 0.95).map(b => b.facing)
  assert.equal(faces.length, 8)
  // The spray fans out to both sides while keeping a shared lean towards the light.
  assert.ok(faces.every(v => v.z > 0.5))
  assert.ok(faces.some(v => v.x < -0.4) && faces.some(v => v.x > 0.4))
  assert.ok(faces.some(v => v.y < -0.3) && faces.some(v => v.y > 0.3))
  assert.deepEqual(snapshot(0.76), opening)
})

test('the small Forget-me-not petals sample the same shape and pigment as the close-up', () => {
  const { plant, clock } = study('Forget-me-not')
  const zoom = {}
  const index = profile('Flower study').variants.indexOf('Forget-me-not')
  const flower = exhibit('Flower study', index, new Texture(), { value: 1 }, zoom)
  const first = plant.getObjectByName('Forget-me-not 0')
  for (const [time] of profile('Flower study').stages) {
    zoom.seek(time, 0)
    clock.seek(0.54 + 0.116*time, 0)
    for (let i = 0; i < 5; i++) {
      const name = 'Petal 0.' + i
      const petal = flower.getObjectByName(name).geometry
      const small = first.getObjectByName(name).geometry
      const { widthSegments: w, heightSegments: h } = small.parameters
      for (const attr of ['position', 'color']) {
        const detail = petal.attributes[attr], sample = small.attributes[attr]
        for (let r = 0; r <= h; r++) for (let c = 0; c <= w; c++) {
          const a = new Vector3().fromBufferAttribute(detail, 2*r*(2*w+1)+2*c)
          const b = new Vector3().fromBufferAttribute(sample, r*(w+1)+c)
          assert.ok(a.distanceTo(b) < 1e-6)
        }
      }
    }
  }
})

test('the tulip leaf bases clasp the surface without crossing the stem', () => {
  const { plant, clock } = study('Tulip')
  const tube = plant.getObjectByName('Tulip stem').geometry
  const { tubularSegments, radialSegments } = tube.parameters
  const stem = tube.attributes.position
  const p = new Vector3(), q = new Vector3(), axis = new Vector3(), offset = new Vector3()
  for (const age of [0.04, 0.12, 0.25, 0.41, 0.62, 1]) {
    clock.seek(age, 0)
    plant.updateMatrixWorld(true)
    const rings = Array.from({ length: tubularSegments + 1 }, (_, i) => {
      const first = i*(radialSegments+1)
      p.fromBufferAttribute(stem, first)
      q.fromBufferAttribute(stem, first+radialSegments/2)
      return { centre: p.clone().lerp(q, 0.5), radius: p.distanceTo(q)*0.5 }
    }).filter(ring => ring.radius > 0.0001)
    let blades = 0
    plant.traverseVisible(mesh => {
      if (mesh.name !== 'Tulip leaf') return
      blades++
      const { position, uv } = mesh.geometry.attributes
      for (let k = 0; k < position.count; k++) {
        p.fromBufferAttribute(position, k).applyMatrix4(mesh.matrixWorld)
        let closest = Infinity, clearance = Infinity
        for (let i = 1; i < rings.length; i++) {
          const a = rings[i-1], b = rings[i]
          axis.subVectors(b.centre, a.centre)
          offset.subVectors(p, a.centre)
          const along = Math.max(0, Math.min(1, offset.dot(axis)/axis.lengthSq()))
          const distance = offset.addScaledVector(axis, -along).length()
          if (distance >= closest) continue
          closest = distance
          clearance = distance - (a.radius + (b.radius - a.radius)*along)
        }
        assert.ok(clearance > 0, 'leaf outside tube at age '+age)
        if (uv.getY(k) === 0) assert.ok(clearance < 0.016, 'base close to tube at age '+age)
      }
    })
    assert.ok(blades >= 1)
  }
})
