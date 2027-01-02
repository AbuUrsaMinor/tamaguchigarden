import test from 'node:test'
import assert from 'node:assert/strict'
import { OrthographicCamera, Vector3 } from 'three'
import { aimGarden, restingTilt, sandboxTarget } from '../src/rendering/gardenCamera.ts'
import { reflectCamera } from '../src/rendering/pond.ts'
import { shoreline, span, waterLevel } from '../src/botany/landscape.ts'

const axis = new Vector3(1,0,0)
const world = (x,y,z) => new Vector3(x,y,z).applyAxisAngle(axis,restingTilt)
const mirror = new OrthographicCamera()

test('the far bank sits about 70% down the default view and eases back to dry land', () => {
  const land = { generation:2, seed:312, first:-1,
    sections:['Lawn','Pond','Pond','Woodland'].map(biome=>({biome,variation:1})) }
  for (const [w,h] of [[390,844],[320,640],[844,390]]) {
    const height = Math.max(6.3,span*h/w)
    const eye = new OrthographicCamera(-span/2,span/2,height/2,-height/2,.1,30)
    const target = x=>sandboxTarget(land,x,height)
    for (const x of [0,span/2,span]) {
      assert.equal(target(x),target(0))
      aimGarden(eye,x,target(x),.51,false)
      eye.updateMatrixWorld()
      const bank = world(x,waterLevel,shoreline(land,x)).project(eye)
      assert.ok(Math.abs((1-bank.y)/2-.70)<.04)
    }
    assert.equal(target(-span),-.48)
    assert.equal(target(2*span),-.48)
    assert.ok(target(-span)<target(-span/2) && target(-span/2)<target(0))
    assert.ok(Math.abs(target(-span/2)-target(1.5*span))<1e-8)
  }
})

test('a reflection stays anchored to the waterline across tilts, pans, zoom and wide views', () => {
  for (const [x,tilt,zoom,width] of [[-1.42,.32,1,1.96],[0,.51,1,6.1],[1,.86,3,1.96]]) {
    const eye = new OrthographicCamera(-width,width,4,-4,.1,30)
    aimGarden(eye,x,-.48,tilt,false)
    eye.zoom = zoom
    eye.updateProjectionMatrix()
    eye.updateMatrixWorld()
    reflectCamera(eye,mirror)
    for (const h of [0,.5,2.4]) {
      const actual = world(x+.46,waterLevel+h,-.5).project(mirror)
      const image = world(x+.46,waterLevel-h,-.5).project(eye)
      assert.ok(Math.abs(actual.x-image.x)<1e-8)
      assert.ok(Math.abs(actual.y+image.y)<1e-8)
      if (h===0) assert.ok(Math.abs(actual.z+1)<1e-8)
      else assert.ok(actual.z>-1 && actual.z<1)
    }
  }
})

test('the reflection clips submerged soil and sees the nearest leaf before the canopy', () => {
  const eye = new OrthographicCamera(-2,2,4,-4,.1,30)
  aimGarden(eye,0,-.48,.51,false)
  eye.updateMatrixWorld()
  reflectCamera(eye,mirror)
  const ray = mirror.getWorldDirection(new Vector3())
  const sample = t => world(0,waterLevel,2).addScaledVector(ray,t).project(mirror)
  const soil = sample(-.1), leaf = sample(.5), canopy = sample(3)
  assert.ok(soil.z < -1)
  assert.ok(leaf.z > -1 && leaf.z < canopy.z && canopy.z < 1)
  assert.ok(Math.abs(leaf.y-canopy.y)<1e-8)
})
