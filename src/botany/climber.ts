import * as T from 'three'
import type { Shoot, StemRecipe } from './stemRecipe.ts'

const { sin, cos, PI } = Math
const { smoothstep } = T.MathUtils
const V = T.Vector3
const ground = -2.29

export type Stake = { x: number, z: number, radius: number, height: number }

// Keep the grain in the colour so the geometry used for contact is also
// the visible surface. A lighter cut end distinguishes the stake from a shoot.
export function gardenStake(stake: Stake) {
  const { x, z, radius, height } = stake
  const geo = new T.CylinderGeometry(radius, radius, height, 48, 64)
  const { position, normal, uv } = geo.attributes
  const colour = new T.BufferAttribute(new Float32Array(position.count*3), 3)
  const wood = new T.Color(0x805e44), cut = new T.Color(0xbe9865), tint = new T.Color()
  for (let i = 0; i < position.count; i++) {
    const a = 2*PI*uv.getX(i), t = uv.getY(i)
    // A sloping cut catches the light on the end of the cane.
    const bevel = smoothstep(position.getY(i), height/2-0.18, height/2)
    position.setY(i, position.getY(i)+bevel*(0.39*position.getX(i)-0.25*position.getZ(i)))
    const grain = 0.24*sin(12*a + 1.4*sin(7*t)) + 0.12*cos(19*a - 5*t) + 0.1*sin(41*a + 11*t)
    tint.copy(normal.getY(i) ? cut : wood).multiplyScalar((0.7 + 0.3*t)*(1+grain))
    colour.setXYZ(i, tint.r, tint.g, tint.b)
  }
  geo.computeVertexNormals()
  geo.setAttribute('color', colour)
  const mesh = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.94 }))
  mesh.position.set(x, ground + height/2, z)
  mesh.name = 'Stake'
  return mesh
}

// The tip approaches from one side, then alternates close passes across
// the wood with looser arcs that leave space for the tendrils to grip.
export function climbingPath(g: StemRecipe, stake: Stake) {
  const points = [
    new V(-0.56, ground, 0.06), new V(-0.62, ground+0.29, 0.12),
    new V(-0.54, ground+0.58, 0.18), new V(-0.34, ground+0.86, 0.02),
  ]
  const steps = 96
  for (let i = 0; i <= steps; i++) {
    const t = i/steps
    const a = PI - 2*PI*g.winding*t
    const r = stake.radius + g.thickness*(0.953 - 0.269*t) + 0.23*cos(a)**2
    points.push(new V(stake.x+r*cos(a), ground+1.04+(g.length-1.04)*t, stake.z+r*sin(a)))
  }
  return points
}

// Only the free end sweeps around in search of the stake. Its excursion
// falls to zero at each settled joint and stops on reaching the wood.
export function searchingPoint(shoot: Shoot, u: number, reach: number) {
  const point = shoot.path.getPointAt(u)
  if (shoot.depth || reach >= 0.27) return point
  const free = smoothstep((u-reach)*shoot.nodes, -1, 0)
  const amplitude = 0.16*free*sin(PI*u*shoot.nodes)**2*(1-smoothstep(reach, 0.17, 0.27))
  point.x += amplitude*cos(36*reach)
  point.z += amplitude*sin(36*reach)
  return point
}

export function radialAngle(point: T.Vector3, stake: Stake) {
  return Math.atan2(point.z-stake.z, point.x-stake.x)
}

// Reach a tangent to the stake before coiling. The contact radius includes
// the thread itself so the underside rests against the wood.
export function grippingTendril(base: T.Vector3, stake: Stake, thickness: number, turns = 1.8) {
  const radius = stake.radius + thickness + 0.0004
  const distance = Math.hypot(base.x-stake.x, base.z-stake.z)
  if (distance <= radius || distance > 0.8 || base.y+0.38 > ground+stake.height) return
  const direction = base.x < stake.x ? -1 : 1
  const angle = radialAngle(base, stake) + direction*Math.acos(radius/distance)
  const contact = new V(stake.x+radius*cos(angle), base.y+0.22, stake.z+radius*sin(angle))
  const points = Array.from({ length: 13 }, (_, i) => {
    const t = i/12
    const p = base.clone().lerp(contact, t)
    p.y += 0.046*sin(PI*t) - 0.11*sin(PI*t)*(1-t)
    return p
  })
  for (let i = 1; i <= 72; i++) {
    const t = i/72, a = angle + direction*turns*2*PI*t
    points.push(new V(stake.x+radius*cos(a), contact.y+0.16*t, stake.z+radius*sin(a)))
  }
  return new T.CatmullRomCurve3(points)
}
