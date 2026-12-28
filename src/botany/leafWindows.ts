import { MathUtils } from 'three'
import { bladeSection, veinPhase, type LeafRecipe } from './leafRecipe.ts'

// Each window cuts through both skins. Reserve a strip of tissue between
// the hole and the slit approaching it from the margin.
export function leafWindows(g: LeafRecipe, rows: number, half: number) {
  const centre = 4, radius = 2
  const transition = 6
  const holes = new Map<number, { start: number, end: number, size: number }>()
  for (const { gap, size } of g.windows!) {
    const n = Math.abs(gap)
    const t = (g.veins[n] + g.veins[n - 1])/2
    const mid = Math.round(rows*t)
    const height = Math.round(rows*0.026*size)
    const hole = { start: mid - height, end: mid + height, size }
    for (let i = hole.start - transition; i <= hole.end + transition; i++) holes.set(i*Math.sign(gap), hole)
  }
  return {
    // Cell directly above and to the right of grid point (i,j).
    cut(i: number, j: number) {
      const side = j >= half ? 1 : -1
      const hole = holes.get(i*side)
      return !!hole && i >= hole.start && i < hole.end && Math.abs(j + 0.5 - half - side*centre) < radius
    },
    across(i: number, j: number, side: number, age: number) {
      const hole = holes.get(i*side)
      if (!hole || !j) return j/half
      // Ease back into the regular grid over the rows beyond each end
      // of the opening. A sudden change here pinches the surrounding skin.
      const row = MathUtils.clamp(i, hole.start, hole.end)
      const weight = 1 - MathUtils.smoothstep(Math.abs(i-row), 0, transition)
      const v = (2*row - hole.start - hole.end)/(hole.end - hole.start)
      const opening = Math.max(0.06, Math.min(1, (age - 0.21 - 0.3*i/rows)*3.1))
      const halfWidth = hole.size * radius * Math.sqrt(1.02 - v*v) * opening
      const bias = 0.91*v + 0.24 * Math.sin(veinPhase(g, row/rows)*Math.PI)
      const offset = j - centre
      const ramp = MathUtils.clamp(offset/radius, -1, 1)
      const falloff = offset < -radius ? j/(centre-radius)
        : MathUtils.clamp(1 - (offset - radius)/4, 0, 1)
      return (j + weight*falloff*(bias + ramp*(halfWidth - radius)))/half
    },
  }
}

// Slits approach the windows from the margin between adjacent veins.
// End the cuts at different heights on the two sides. The outer ends
// of neighbouring lobes curve back towards each other.
export function splitMargin(g: LeafRecipe, phase: number, t: number, side: number, open: number) {
  const gap = Math.floor(phase)
  if (gap < (side > 0 ? 1 : 2) || gap >= g.veins.length - (side > 0 ? 1 : 0)) return
  const slit = g.lobes * open * Math.abs(Math.sin(Math.PI*phase))**(9 + 3*Math.sin(9*phase + side))
    * (0.925 + 0.065*Math.sin(phase*4.3 + side*2)) * MathUtils.smoothstep(phase, 1, 1.73)
  const spacing = g.veins[gap] - g.veins[gap-1]
  const delta = gap + 0.5 - phase
  const turn = spacing * delta * (1 - MathUtils.smoothstep(Math.abs(delta), 0.21, 0.49)) * open * 0.85
  return { slit, turn, rimWidth: bladeSection(g, t + turn, side).radius }
}
