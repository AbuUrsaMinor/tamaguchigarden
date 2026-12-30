import { climbingPath, radialAngle, type Stake } from './climber.ts'
import { CatmullRomCurve3, MathUtils, Vector3 } from 'three'

const { sin, cos, PI } = Math
const { clamp, degToRad } = MathUtils

export const stemLeaves = ['Pear', 'Birch', 'Lilac', 'Willow', 'White oak', 'Maple'] as const
export type StemLeaf = typeof stemLeaves[number]

export type StemRecipe = {
  nodes: number
  turn: number
  winding: number
  stake?: Stake
  // A leaf stalk can grip a support while the main axis stays alongside it.
  petioleGrip?: Stake
  length: number
  branches: number
  levels: number
  spread: number
  reach: number
  thickness: number
  stiffness: number
  taper: number
  bark: number
  // How far the main stem wanders, and how sharply it turns at each joint.
  sway: number
  zigzag: number
  // Leaf size, and the number of leaves crowded at each shoot tip.
  leaf: number
  tuft: number
  opposite?: boolean
  // Leaves fall from older wood.
  shed?: boolean
  // A nodding growing tip with leaves still folded, tendrils and fine hairs.
  hook?: boolean
  tendrils?: boolean
  fuzz?: boolean
  // Additional stems emerging beside the first one at the crown.
  crown?: number
  // Turn the upper cane through this angle, measured from the vertical.
  arch?: number
  prickles?: number
  branchJoints?: readonly number[]
  branchDelay?: number
  heading?: number
}

export const stems: Record<string, StemRecipe> = {
  Soft: {
    nodes: 6, turn: 172, winding: 0, length: 3.7, branches: 0, levels: 1, spread: 38, reach: 1,
    thickness: 0.058, stiffness: 0.55, taper: 0.55, bark: 0, sway: 0.45, zigzag: 0.05,
    leaf: 1.22, tuft: 2,
  },
  Woody: {
    nodes: 7, turn: 153, winding: 0, length: 3.5, branches: 4, levels: 2, spread: 74, reach: 1.42,
    thickness: 0.105, stiffness: 0.8, taper: 0.86, bark: 0.94, sway: 1.1, zigzag: 0.06,
    leaf: 0.75, tuft: 3, shed: true,
  },
  Twining: {
    nodes: 9, turn: 137.5, winding: 1.5, length: 3.73, branches: 2, levels: 1, spread: 75, reach: 0.88,
    stake: { x: 0.07, z: -0.07, radius: 0.116, height: 3.65 }, branchJoints: [1, 4],
    thickness: 0.056, stiffness: 0.21, taper: 0.5, bark: 0, sway: 0.8, zigzag: 0.02,
    leaf: 0.95, tuft: 2, hook: true, tendrils: true, fuzz: true,
  },
  Shrub: {
    nodes: 5, turn: 132, winding: 0, length: 3.2, branches: 3, levels: 2, spread: 59, reach: 0.72,
    thickness: 0.077, stiffness: 0.67, taper: 0.69, bark: 0.72, sway: 0.7, zigzag: 0.035,
    leaf: 0.85, tuft: 2, crown: 3,
  },
}
export const roseCane: StemRecipe = {
  nodes: 9, turn: 137, winding: 0, length: 4.8, branches: 4, levels: 1, spread: 56, reach: 0.93,
  thickness: 0.069, stiffness: 0.62, taper: 0.74, bark: 0.31, sway: 0.27, zigzag: 0.014,
  leaf: 1.08, tuft: 2, arch: 112, prickles: 18, heading: 0.64, branchJoints: [1, 2, 5, 6], branchDelay: 0.244,
}

export type Shoot = {
  path: CatmullRomCurve3
  depth: number
  nodes: number
  start: number
  duration: number
  heading: number
  parent: number
  joint: number
  rank: number
}

export function leafAngle(g: StemRecipe, shoot: Shoot, node: number, position?: Vector3) {
  if (g.stake && !shoot.depth && node < shoot.nodes) {
    return radialAngle(position ?? shoot.path.getPointAt(node/shoot.nodes), g.stake) + 0.23*sin(node*degToRad(g.turn))
  }
  return shoot.heading + (node - 1)*degToRad(g.turn) + 0.09*sin(11*node + shoot.rank)
}

// Each point is measured on the finished path. Only the leading node travels.
// Side shoots wait until the entire parent internode has stopped extending.
export function extension(shoot: Shoot, age: number) {
  const phase = clamp((age - shoot.start)/shoot.duration, 0, 1)
  const turns = 2*PI*shoot.nodes
  return phase - 0.24*sin(turns*phase)/turns
}

export function stemPlan(g: StemRecipe) {
  const flex = 1 - g.stiffness
  const heading = g.heading ?? -0.3
  const axis = new Vector3(0, -2.29, 0)
  const points = g.stake ? climbingPath(g, g.stake) : Array.from({ length: 2*g.nodes + 1 }, (_, i) => {
    const t = i/(2*g.nodes)
    if (i && g.arch) {
      // Integrate equal lengths along the cane. The lower section leans
      // away from the arch, leaving room for the tip to turn back over it.
      const mid = (i - 0.5)/(2*g.nodes)
      const tilt = degToRad(g.arch)*MathUtils.smoothstep(mid, 0.51, 1)
        - 0.32*sin(PI*clamp(mid/0.61, 0, 1))
      axis.x += sin(tilt)*g.length/(2*g.nodes)
      axis.y += cos(tilt)*g.length/(2*g.nodes)
    }
    const bend = g.sway*(0.13*sin(6*t) + flex*0.19*sin(9*t))
    const elbow = g.bark*0.1*sin(1.47*i)
    // Each joint steps away from its leaf, giving a slight zigzag.
    const kink = i && i%2 === 0 ? -g.zigzag : 0
    const yaw = heading + (i/2 - 1)*degToRad(g.turn)
    return new Vector3(axis.x + bend + elbow + kink*cos(yaw), g.arch ? axis.y : -2.29 + g.length*t,
      g.sway*0.12*sin(7*t) + elbow*0.6 + kink*sin(yaw))
  })
  if (g.hook) {
    // Carry on the way the stem was heading, then nod over like a crook.
    const top = points[points.length - 1]
    const ahead = new Vector3().subVectors(top, points[points.length - 2]).setY(0).normalize()
    if (g.stake) ahead.set(1, 0, -0.42).normalize()
    for (const [reach, rise] of [[0.07, 0.22], [0.23, 0.34], [0.41, 0.28], [0.51, 0.1], [0.53, -0.1]]) {
      points.push(new Vector3(0, rise, 0).addScaledVector(ahead, reach).add(top))
    }
  }
  const path = new CatmullRomCurve3(points)
  const shoots: Shoot[] = [{
    path, depth: 0, nodes: g.nodes, start: -0.074, duration: 0.84,
    heading, parent: -1, joint: 0, rank: 0,
  }]

  function branch(parent: number, joint: number, rank: number) {
    const source = shoots[parent]
    const depth = source.depth + 1
    const station = joint/source.nodes
    const base = source.path.getPointAt(station)
    // Side shoots spread into the open space on either side of the stake.
    const heading = g.stake ? Math.atan2(0.35*(base.z-g.stake.z), base.x-g.stake.x) : leafAngle(g, source, joint)
    const angle = degToRad(g.spread)*(1 + 0.12*sin(5*rank))
    const length = g.reach*(depth === 1 ? 1.51 - 0.61*station : 0.6)
    const points = Array.from({ length: 7 }, (_, i) => {
      const t = i/6
      // A flexible shoot turns back towards the light. The short offsets
      // at woody nodes give stiffer branches their more angular outline.
      const rise = t*cos(angle) + flex*0.51*t*t
      const reach = sin(angle)*t*(1 - flex*0.27*t*t)
      const yaw = heading + 0.7*flex*sin(4*t) + g.bark*0.13*sin(2*i+rank)
      return new Vector3(reach*cos(yaw), rise, reach*sin(yaw)).multiplyScalar(length).add(base)
    })
    shoots.push({
      path: new CatmullRomCurve3(points), depth, nodes: depth === 1 ? 3 : 2,
      start: source.start + source.duration*station + (depth === 1 ? g.branchDelay ?? 0.129 : 0.059),
      duration: depth === 1 ? 0.267 : 0.154, heading: heading + (rank%2 ? 1 : -1)*0.63,
      parent, joint, rank,
    })
    if (depth < g.levels && rank <= (g.crown ? 1 : 3)) branch(shoots.length - 1, 2, rank)
  }

  // Keep the address of every existing shoot when another one is enabled.
  const joints = g.branchJoints ?? Array.from({ length: Math.min(5, g.nodes - 1) }, (_, i) => i+1)
  for (const [i, joint] of joints.entries()) branch(0, joint, i+1)
  for (let i = 0; i < (g.crown ?? 0); i++) {
    const heading = 0.35 + i*2.35
    const nodes = 4
    const root = shoots.length
    const path = new CatmullRomCurve3(Array.from({ length: 2*nodes + 1 }, (_, joint) => {
      const t = joint/(2*nodes)
      const reach = 0.085 + (1.42 - 0.15*i)*t**1.25
      return new Vector3(cos(heading)*reach, -2.29 + (2.57 - i*0.25)*t,
        sin(heading)*reach + 0.11*sin(6*t + i)*t)
    }))
    shoots.push({ path, depth: 0, nodes, start: 0.11 + 0.095*i, duration: 0.56,
      heading, parent: -1, joint: 0, rank: i+1 })
    for (const [rank, joint] of [2, 3].entries()) branch(root, joint, rank+1)
  }
  return shoots
}
