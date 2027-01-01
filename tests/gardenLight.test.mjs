import test from 'node:test'
import assert from 'node:assert/strict'
import { DirectionalLight, OrthographicCamera, Vector3, VSMShadowMap, WebGLRenderTarget } from 'three'
import { borderWidth } from '../src/botany/border.ts'
import { aimGarden, restingTilt } from '../src/rendering/gardenCamera.ts'
import { gardenAir } from '../src/rendering/gardenMist.ts'
import { gardenSun } from '../src/rendering/gardenLight.ts'

test('one sunlight projection covers the full border from the soil to the canopy', () => {
  const sun = new DirectionalLight()
  gardenSun(sun, { type: VSMShadowMap })
  sun.updateMatrixWorld()
  sun.shadow.updateMatrices(sun)
  const axis = new Vector3(1, 0, 0)
  for (const x of [-borderWidth/2, borderWidth/2]) {
    for (const y of [-1.4, 3.8]) {
      for (const z of [-2.7, 2.7]) {
        const point = new Vector3(x, y, z).applyAxisAngle(axis, restingTilt)
        const clip = point.project(sun.shadow.camera)
        assert.ok(clip.toArray().every(n => Math.abs(n) < 1))
      }
    }
  }
})

test('leaving the border restores the previous light, shadow buffers and filter', () => {
  const sun = new DirectionalLight()
  const filters = { type: VSMShadowMap }
  const { shadow } = sun
  shadow.mapSize.set(768, 768)
  shadow.map = new WebGLRenderTarget(768, 768)
  shadow.mapPass = new WebGLRenderTarget(768, 768)
  const state = () => [
    sun.position.toArray(), shadow.camera, shadow.radius, shadow.intensity, shadow.bias,
    shadow.mapSize.toArray(), shadow.map.width, shadow.mapPass.height, filters.type,
  ]
  const previous = state()
  const restore = gardenSun(sun, filters)
  assert.notDeepEqual(state(), previous)
  shadow.needsUpdate = false
  restore()
  assert.deepEqual(state(), previous)
  assert.equal(shadow.needsUpdate, true)
  shadow.dispose()
})

test('mist rays reach the same plant and shadow coordinates after pan, tilt and zoom', () => {
  const sun = new DirectionalLight()
  gardenSun(sun, { type: VSMShadowMap })
  sun.updateMatrixWorld()
  sun.shadow.updateMatrices(sun)
  sun.shadow.map = new WebGLRenderTarget()
  const air = gardenAir(sun)
  const { sight, clipToBed, bedToShadow, shadowDepth, sunSlope } = air.uniforms
  const camera = new OrthographicCamera(-2, 2, 4, -4, 0.1, 30)
  const axis = new Vector3(1, 0, 0)
  for (const [x, tilt, zoom] of [[-4, 0, 1], [0, restingTilt, 2], [4, .86, 4]]) {
    aimGarden(camera, x, 0, tilt)
    camera.zoom = zoom
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    air.update(camera)
    const stem = new Vector3(x, 0.35, -0.22)
    const world = stem.clone().applyAxisAngle(axis, restingTilt)
    const pixel = world.clone().project(camera)
    const distance = (pixel.z+1)*.5*(camera.far-camera.near)
    const hit = pixel.setZ(-1).applyMatrix4(clipToBed.value).addScaledVector(sight.value, distance)
    assert.ok(hit.distanceTo(stem) < 1e-8)
    assert.ok(sight.value.z < -0.6)
    const shadow = hit.applyMatrix4(bedToShadow.value)
    assert.ok(shadow.distanceTo(world.applyMatrix4(sun.shadow.matrix)) < 1e-8)
    assert.equal(shadowDepth.value, sun.shadow.map.texture)
    const ray = new Vector3(sunSlope.value.x, 1, sunSlope.value.y).normalize().applyAxisAngle(axis, restingTilt)
    assert.ok(ray.distanceTo(sun.position.clone().normalize()) < 1e-8)
  }
  air.dispose()
  sun.shadow.dispose()
})
