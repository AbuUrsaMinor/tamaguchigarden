import test from 'node:test'
import assert from 'node:assert/strict'
import { OrthographicCamera, Texture, Vector3 } from 'three'
import { borderWidth, boulders, onStone } from '../src/botany/border.ts'
import { borderSites } from '../src/botany/borderPlants.ts'
import { aimGarden, gardenFrame, gardenGesture, gardenHeight, gardenTilt, restingTilt, skyAspect } from '../src/rendering/gardenCamera.ts'
import { forestFloor, ground } from '../src/botany/forestFloor.ts'
import { whispergrass } from '../src/botany/undergrowth.ts'
import { fortnight } from '../src/botany/fortnight.ts'
import { planting } from '../src/botany/gardenStudy.ts'
import { stock } from '../src/botany/stock.ts'
import { founder, recipes } from '../src/botany/program.ts'
import { disposeMeshes } from '../src/rendering/living.ts'

test('the border spans about three phone widths, with soil and sky at both pan limits', () => {
  for (const [w, h] of [[320, 640], [390, 844], [768, 1024], [1440, 800], [970, 500]]) {
    const aspect = w/h
    const height = gardenHeight(aspect, h)
    for (const zoom of [1, 2, 4]) {
      const centre = gardenFrame(0, 0, height, aspect, zoom)
      if (w <= 390 && zoom === 1) assert.ok(centre.fraction > 0.28 && centre.fraction < 0.37)
      assert.ok(centre.fraction < 1)
      for (const side of [-1, 1]) {
        const { x, y, skyShift } = gardenFrame(side*50, side*50, height, aspect, zoom)
        assert.ok(Math.abs(x + side*height*aspect/(2*zoom) - side*borderWidth/2) < 1e-8)
        assert.ok(Math.abs(y) <= height*(1-1/zoom)/2)
        assert.ok(side*skyShift < 0)
        assert.ok((0.5 - Math.abs(skyShift))*skyAspect(height, aspect) >= aspect/2)
      }
    }
  }
})

test('moss grows and rewinds on each landmark, without moving the stones or overflowing the shared buffer', () => {
  const bed = forestFloor(false, undefined, true)
  const tufts = bed.group.getObjectByName('Velvetmoss')
  const rocks = bed.group.children.filter(o => o.name === 'rock').slice(0, boulders.length)
  assert.equal(rocks.length, boulders.length)
  for (const form of ['Tufts', 'Cushions', 'Carpet']) {
    bed.setMoss(form)
    assert.ok(tufts.count < tufts.instanceMatrix.count)
    const grow = bed.growMoss()
    const sample = () => rocks.map(o => o.geometry.attributes.color.array.slice())
    const covered = sample()
    grow(0)
    const bare = sample()
    for (const [i, rock] of rocks.entries()) {
      assert.notDeepEqual(covered[i], bare[i])
      const { x, z } = boulders[i]
      rock.geometry.computeBoundingBox()
      const box = rock.geometry.boundingBox
      assert.ok(box.min.y < ground(x, z) && box.max.y > ground(x, z))
    }
    grow(1)
    assert.deepEqual(sample(), covered)
    grow(0)
    assert.deepEqual(sample(), bare)
  }
  disposeMeshes(bed.group)
})

test('both ends have rooted grasses, a later fern in the west and a flowering tree in the east', () => {
  const { grass } = whispergrass(false, undefined, true)
  for (const side of [-1, 1]) assert.ok(grass.children.some(o => o.position.x*side > 4.5))
  for (const { position: { x, y, z } } of grass.children) {
    assert.ok(Math.abs(ground(x,z)-y) < 0.07)
    assert.ok(!onStone(x, z))
  }
  const { group, seek } = fortnight(new Texture(), { value: 1 }, planting(0))
  const bank = group.children.find(o => o.position.x < -3.5)
  const tree = group.getObjectByName('Sapling')
  assert.ok(tree.position.x > 3.5)
  seek(4)
  assert.equal(bank.visible, false)
  seek(114)
  assert.equal(bank.visible, true)
  const blossoms = tree.getObjectByName('Blossom centres')
  assert.ok(blossoms.count > 0)
  const late = blossoms.instanceMatrix.array.slice(0, blossoms.count*16)
  seek(0)
  assert.equal(bank.visible, false)
  seek(114)
  assert.deepEqual(blossoms.instanceMatrix.array.slice(0, blossoms.count*16), late)
  disposeMeshes(group)
  disposeMeshes(grass)
})

test('each step between garden numbers moves every stock stem to a repeatable, clear site', () => {
  const first = borderSites(planting(0))
  let previous = first
  for (let seed = 1; seed <= 100; seed++) {
    const sites = borderSites(planting(seed))
    assert.deepEqual(sites, borderSites(planting(seed)))
    assert.equal(sites.length, first.length)
    for (const { species, x, z } of sites) {
      const last = previous.find(site => site.species === species)
      assert.ok(Math.hypot(x - last.x, z - last.z) > 0.6, species)
      assert.ok(Math.abs(x) < borderWidth / 2 && !onStone(x, z), species)
      for (const other of sites) {
        if (other.species !== species) assert.ok(Math.hypot(x - other.x, z - other.z) > 0.5, species)
      }
    }
    previous = sites
  }
  assert.deepEqual(borderSites(planting(0)), first)
})

test('numbered gardens root every stock stem in soil and replay the edited plant', () => {
  const Tulip = founder('Tulip')
  Tulip.axis.repeat.density = 100
  const { group, seek } = fortnight(new Texture(), { value: 1 }, planting(7), { Tulip })
  const sites = group.getObjectByName('Border plants').children
  for (const site of borderSites(planting(7))) {
    const { position } = sites.find(o => o.name === site.species)
    assert.deepEqual([position.x, position.z], [site.x, site.z])
  }
  const stems = stock.filter(item => item.model === 'Stem study')
  assert.deepEqual(sites.map(site => site.name).sort(), stems.map(item => item.species).sort())
  for (const { name, position: { x, y, z } } of sites) {
    assert.ok(Math.abs(x) < borderWidth / 2 && !onStone(x, z), name)
    assert.ok(Math.abs(ground(x, z) - y) < 0.06, name)
  }
  seek(0)
  assert.ok(sites.every(site => !site.visible))
  seek(43)
  const bud = group.getObjectByName('Tulip').getObjectByName('Closed bud')
  assert.equal(bud.children.filter(p => p.name.startsWith('Petal ')).length, recipes.Tulip.limit)
  const sample = () => {
    group.updateMatrixWorld(true)
    return sites.map(site => {
      const poses = []
      site.traverseVisible(o => { if (o.isMesh) poses.push(o.matrixWorld.toArray()) })
      assert.ok(poses.length, site.name)
      return poses
    })
  }
  const bloom = sample()
  seek(114)
  assert.notDeepEqual(sample(), bloom)
  seek(0)
  seek(43)
  assert.deepEqual(sample(), bloom)
  disposeMeshes(group)
})

test('garden drags distinguish finger drift from intentional pans and tilts', () => {
  assert.equal(gardenGesture(3, -4), undefined)
  assert.equal(gardenGesture(-6, 2), 'pan')
  assert.equal(gardenGesture(1, -8), 'tilt')
  assert.equal(gardenGesture(9, 43), 'tilt')
  const down = gardenTilt(restingTilt, 120, 640)
  assert.ok(down > restingTilt)
  assert.equal(down, gardenTilt(restingTilt, 240, 1280))
  assert.ok(Math.abs(gardenTilt(down, -120, 640) - restingTilt) < 1e-10)
  assert.equal(gardenTilt(down, -900, 640), 0)
  assert.equal(gardenTilt(down, 900, 640), 0.86)
})

test('the camera turns gently inward without moving the pivot, changing tilt or accumulating rotation', () => {
  const camera = new OrthographicCamera()
  const vertical = new Vector3(0, 1, 0).applyAxisAngle(new Vector3(1, 0, 0), restingTilt)
  for (const tilt of [0, restingTilt, 0.86]) {
    for (const x of [0, 2, -4, 4, -2, 0]) {
      aimGarden(camera, x, 0, tilt)
      const direction = camera.getWorldDirection(new Vector3())
      assert.ok(Math.abs(direction.dot(vertical) + Math.sin(tilt)) < 1e-10)
      assert.ok(camera.position.clone().addScaledVector(direction, 10).distanceTo(new Vector3(x, 0, 0)) < 1e-10)
      const yaw = Math.asin(-direction.x / Math.cos(tilt))
      assert.equal(Math.sign(yaw) || 0, Math.sign(x))
      if (Math.abs(x) === 4) assert.ok(Math.abs(yaw) > 0.08 && Math.abs(yaw) < 0.09)
      if (!x) assert.equal(camera.position.x, 0)
    }
  }
})
