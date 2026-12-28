import * as T from 'three'
import type { LeafRecipe } from './leafRecipe.ts'

const { sin, cos, abs } = Math
const { smoothstep } = T.MathUtils

// The tip is present from emergence. Pay out the rest of the blade from
// the sheath, sampling material by its distance back from that same tip.
export function grassPose(geometry: T.BufferGeometry, rows: number, half: number) {
  const { position, anatomy, uv } = geometry.attributes
  const face = position.count / 2
  return (g: LeafRecipe, age: number, joint: number) => {
    const length = 0.18 + 0.82*smoothstep(age, 0, 0.93)
    const step = length*g.length/rows
    let x = 0, y = joint, z = 0
    for (let i = 0; i <= rows; i++) {
      const s = i/rows
      const t = 1 - (1-s)*length
      const open = smoothstep(age, 0.08 + 0.26*(1-s), 0.63 + 0.37*(1-s))
      const turn = 0.225*sin(4.6*s) - 0.93*s**5*open + 0.076
      const bend = 0.09 + 0.42*s**3
      if (i) {
        x += step * sin(turn)*cos(bend)
        y += step * cos(turn)*cos(bend)
        z += step * sin(bend)
      }
      const taper = Math.max(0.005, 1 - t**(1.7 + 4*g.widest))**g.tip
      const radius = g.breadth * 0.5 * taper * (0.65 + 0.35*open)
      for (let j = -half; j <= half; j++) {
        const k = i*(2*half + 1) + j + half
        const u = j/half
        const wrap = (1-open)*2.12 + g.cup + 0.48*(1-s)**6
        const twist = g.twist * sin(7*t)
        const across = radius * sin(wrap*u)/wrap
        const folded = radius * ((1-cos(wrap*u))/wrap + 0.06*abs(u))
        const width = across*cos(twist) - folded*sin(twist)
        const depth = folded*cos(twist) + across*sin(twist)
        for (const sign of [-1, 1]) {
          const index = sign === 1 ? k : k + face
          const h = depth + sign*taper*(g.thickness*0.5 + 0.009*(1-abs(u))**14)
          position.setXYZ(index, x + width*cos(turn), y - width*sin(turn) - h*sin(bend), z + h*cos(bend))
          anatomy.setXYZ(index, u*4, abs(u)*radius, sign)
          uv.setY(index, t)
        }
      }
    }
    uv.needsUpdate = true
  }
}
