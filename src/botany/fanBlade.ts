import * as T from 'three'
import type { LeafRecipe } from './leafRecipe.ts'

const { abs, sin, cos, PI, exp } = Math
const { smoothstep } = T.MathUtils

// The two edges of the grid meet at the petiole. Each column follows a
// ray outwards. A crease and its supporting vein share the same angle.
export function fanPose(geometry: T.BufferGeometry, rows: number, half: number, recipe: LeafRecipe) {
  const { position, anatomy } = geometry.attributes
  const face = position.count / 2
  const { rays, spread, forks } = recipe.fan!
  const columns = Array.from({ length: 2 * half + 1 }, (_, j) => {
    const x = j / half - 1
    const u = abs(x)
    const phase = x * (rays + (forks ? 0 : 0.56))
    const gap = abs(phase - Math.round(phase)) * 2
    const ripple = forks ? 0.013*sin(30*x + 0.4) + 0.006*sin(61*x) + 0.004*sin(85*x + 2)
      : 0.012*sin(47*x) + 0.009*sin(75*x + 1.7) + .021*sin(30*x + 2.1)
    // A broad central notch separates the two halves of a divided fan.
    // In a palmate blade, the deepest bays fall between successive rays.
    const bay = forks ? exp(-16*abs(x + 0.047)) + 0.24*exp(-38*abs(u - 0.53 + 0.075*x))
      : gap**0.88 - 0.35*exp(-((gap - 0.5)**2)/0.007) - 0.17*exp(-((gap - 0.78)**2)/0.005)
    const envelope = forks ? 1 - 0.095*u**10 + 0.032*sin(14*x)
      : (1 - 0.49*u**1.5) * (1 - 0.8*smoothstep(u, 0.85, 1))
    const pleat = cos(phase * PI * 2 * (forks ? 3 : 1))
    const tooth = (1 + x) * recipe.margin.count % 1
    const teeth = recipe.margin.depth * Math.min(tooth/recipe.margin.peak, (1-tooth)/(1-recipe.margin.peak))
    return { x, phase, bay, pleat, teeth, envelope: envelope * (1 + ripple + 0.026*sin(x*9)) }
  })
  return (g: LeafRecipe, age: number, joint: number) => {
    const raised = smoothstep(age, 0, 0.65)
    const span = g.breadth / (forks ? 1.69 : 1.34)
    for (let j = 0; j < columns.length; j++) {
      const { x, phase, bay, pleat, teeth, envelope } = columns[j]
      const opening = smoothstep(age, 0.065 + 0.10*abs(x) + 0.025*x, 0.74 + 0.22*abs(x) + 0.025*x)
      const angle = (x * spread + 0.018*sin(12*x) + 0.028*sin(6*x)**2) * (0.135 + 0.865*opening)
      const tip = envelope * (1 - g.lobes*bay) * (0.82 + 0.18*opening)
      const flare = sin(angle) * span
      const lift = cos(angle) * g.length
      let reach = 0
      for (let i = 0; i <= rows; i++) {
        const k = i * columns.length + j
        const t = i/rows
        if (i) reach += (0.28 + 0.72*smoothstep(age, t*0.38, 0.39 + t*0.41))/rows
        // The narrow folded lamina extends before its outer rays spread.
        const r = 0.003 + reach * tip
        const rim = i === rows ? teeth * reach : 0
        const px = (r + rim/g.length)*flare + 0.075*r*sin(4*t)
        const py = joint + (r + rim/g.length)*lift
        const crease = pleat * (forks ? 0.0014 : 0.086) * (1.7 - opening)
        const z = r * (crease + g.cup*x*x + g.twist*x*sin(3*t) + 0.66*(1-raised)*t*t - 0.17*t*t)
        const depth = 0.5*g.thickness*(1 - 0.62*t**6)
          + (forks ? 0 : 0.017*(1-t)*exp(-32*abs(phase - Math.round(phase))))
        for (const sign of [-1, 1]) {
          const index = sign === 1 ? k : k + face
          position.setXYZ(index, px, py, z + sign*depth)
          anatomy.setXYZ(index, phase, t * envelope * (1 - g.lobes*bay), sign)
        }
      }
    }
  }
}
