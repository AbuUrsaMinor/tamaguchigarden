import { CatmullRomCurve3, MathUtils, Vector3 } from 'three'

const { sin, cos, PI } = Math
const { clamp, degToRad } = MathUtils

export const stemLeaves = ['Lilac', 'Willow', 'White oak'] as const
export type StemLeaf = typeof stemLeaves[number]

export type StemRecipe = {
  nodes: number
  paired: boolean
  turn: number
  winding: number
  length: number
  branches: number
  levels: number
  spread: number
  thickness: number
  stiffness: number
  taper: number
  bark: number
}

export const stems: Record<string, StemRecipe> = {
  Soft: {
    nodes: 6, paired: true, turn: 96, winding: 0, length: 3.78,
    branches: 2, levels: 1, spread: 38, thickness: 0.076, stiffness: 0.39, taper: 0.42, bark: 0,
  },
  Woody: {
    nodes: 7, paired: false, turn: 153, winding: 0, length: 3.96,
    branches: 4, levels: 2, spread: 54, thickness: 0.144, stiffness: 0.87, taper: 0.79, bark: 0.94,
  },
  Twining: {
    nodes: 9, paired: false, turn: 137.5, winding: 1.68, length: 3.88,
    branches: 3, levels: 1, spread: 61, thickness: 0.057, stiffness: 0.21, taper: 0.54, bark: 0.26,
  },
}
export const stemNames = Object.keys(stems)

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

export function leafAngle(g: StemRecipe, shoot: Shoot, node: number) {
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
  const path = new CatmullRomCurve3(Array.from({ length: 2*g.nodes + 1 }, (_, i) => {
    const t = i/(2*g.nodes)
    const angle = 2*PI*g.winding*t
    const radius = g.winding ? (0.28 + 0.35*flex)*sin(2.4*t + 0.48) : 0
    const bend = 0.13*sin(6*t) + flex*0.19*sin(9*t)
    const elbow = g.bark*0.1*sin(1.47*i)
    return new Vector3(bend + elbow + radius*sin(angle), -2.29 + g.length*t,
      0.12*sin(7*t) + radius*cos(angle) + elbow*0.6)
  }))
  const shoots: Shoot[] = [{
    path, depth: 0, nodes: g.nodes, start: -0.074, duration: 0.84,
    heading: g.paired ? 0.5 : 0.21, parent: -1, joint: 0, rank: 0,
  }]

  function branch(parent: number, joint: number, rank: number) {
    const source = shoots[parent]
    const depth = source.depth + 1
    const station = joint/source.nodes
    const base = source.path.getPointAt(station)
    const heading = leafAngle(g, source, joint) + (g.paired && rank%2 === 0 ? PI : 0)
    const angle = degToRad(g.spread)*(1 + 0.12*sin(5*rank))
    const length = depth === 1 ? (1.51 - 0.61*station)*(g.paired ? 0.82 : 1) : 0.58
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
      start: source.start + source.duration*station + (depth === 1 ? 0.129 : 0.059),
      duration: depth === 1 ? 0.267 : 0.154, heading: heading + (rank%2 ? 1 : -1)*0.63,
      parent, joint, rank,
    })
    if (depth < g.levels && rank <= 2) branch(shoots.length - 1, 2, rank)
  }

  // Keep the address of every existing shoot when another one is enabled.
  for (let rank = 1; rank <= 5; rank++) branch(0, rank, rank)
  return shoots
}
