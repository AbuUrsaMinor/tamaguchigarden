import type { OrthographicCamera } from 'three'
import { borderWidth } from '../botany/border.ts'
import { section, smooth, span, type Landscape } from '../botany/landscape.ts'

export const restingTilt = 0.26
export type GardenCamera = { x: number, y: number, zoom: number, tilt: number }

// At the resting sandbox angle the far bank sits about 54% down the view.
// Keep one framing along a run of water and ease back to the dry view on land.
export function sandboxTarget(land: Landscape, x: number, height: number) {
  const left = Math.floor(x/span)
  const a = section(land,left), b = section(land,left+1)
  const from = (a ?? b)?.biome === 'Pond' ? 1 : 0
  const to = (b ?? a)?.biome === 'Pond' ? 1 : 0
  const t = smooth(x/span-left)
  const water = from+(to-from)*t
  return -.48+.16*height*water
}

// Ignore tap jitter. Once a drag starts, keep the same axis until release.
export function gardenGesture(dx: number, dy: number) {
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return
  return Math.abs(dx) >= Math.abs(dy) ? 'pan' : 'tilt'
}

export function gardenTilt(current: number, distance: number, height: number) {
  return Math.max(0, Math.min(0.86, current + 1.65 * distance / height))
}

// Pivot around the current spot. The view looks gently back towards the
// middle as it travels, easing into about five degrees at either end.
export function aimGarden(camera: OrthographicCamera, x: number, y: number, tilt: number, turnInward = true) {
  const turn = turnInward ? 0.095 * Math.sin(Math.PI * x / borderWidth) : 0
  // Rotate about the bed's own vertical so the horizon stays level.
  camera.rotation.set(restingTilt, 0, 0)
  camera.rotateY(turn)
  camera.rotateX(-tilt)
  camera.position.set(0, y, turnInward ? 10 : 19).applyQuaternion(camera.quaternion)
  camera.position.x += x
}

// A phone shows about a third of the planting. Leave room to travel
// even on desktop, with the tallest branches clear of the header.
export function gardenHeight(aspect: number, pixels: number) {
  const full = Math.max(3.46 / aspect, 6.23 / (1 - Math.min(0.28, 144 / pixels)))
  return Math.min(full, 9.85 / aspect)
}

// Reserve enough sky for the most extreme zoom at either end of the bed.
const parallax = 0.18
export function skyAspect(height: number, aspect: number) {
  return aspect + borderWidth * parallax / height
}

// Keep the view inside the bed, including after a pinch or a change of
// orientation. Positions are in world units so they survive a resize.
export function gardenFrame(x: number, y: number, height: number, aspect: number, zoom: number) {
  const width = height * aspect / zoom
  const side = Math.max(0, (borderWidth - width) / 2)
  const vertical = height * (1 - 1 / zoom) / 2
  const centre = Math.max(-side, Math.min(side, x))
  return {
    x: centre,
    skyShift: -centre * parallax / (height * skyAspect(height, aspect)),
    y: Math.max(-vertical, Math.min(vertical, y)),
    fraction: Math.min(1, width / borderWidth),
  }
}
