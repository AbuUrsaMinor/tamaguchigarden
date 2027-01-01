// Fixed world coordinates for the laboratory border. Neither the viewport
// nor the order in which the gardener visits a spot affects its planting.
export const borderWidth = 11.6

// Centres and horizontal radii of the larger stones. Reserve their
// footprints when scattering the meadow and its grasses.
export const boulders = [
  { x: -0.49, z: 1, w: 0.97, d: 0.68, h: 0.61 },
  { x: -4.43, z: 1.15, w: 1.06, d: 0.76, h: 0.83 },
  { x: -3.49, z: 1.63, w: 0.58, d: 0.46, h: 0.37 },
  { x: -2.52, z: 0.43, w: 0.51, d: 0.36, h: 0.42 },
  { x: 2.64, z: 1.74, w: 0.64, d: 0.53, h: 0.31 },
  { x: 4.86, z: 0.92, w: 0.84, d: 0.51, h: 0.45 },
]

export function onStone(x: number, z: number) {
  return boulders.some(rock => ((x-rock.x)/rock.w)**2 + ((z-rock.z)/rock.d)**2 < 1)
}
