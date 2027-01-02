import { randomSequence } from './genome.ts'

export const biomes = ['Flowerbed', 'Lawn', 'Pond', 'Woodland'] as const
export type Section = { biome: typeof biomes[number], variation: number, islets?: { x: number, z: number }[] }
export type Landscape = { generation: 1 | 2, seed: number, first: number, sections: Section[] }
export type Addition = Section & { side: -1 | 0 | 1 }

export const span = 3.92
export const extent = { x: 1.48, z: 1.5 }
export const waterLevel = -1.14
export const address = (x: number) => Math.floor(x/span + .5)
export const last = (land: Landscape) => land.first + land.sections.length - 1
export const section = (land: Landscape, at: number): Section | undefined => land.sections[at-land.first]
export const initial: Landscape = {
  generation: 2, seed: 0, first: 0, sections: [{ biome: 'Flowerbed', variation: 0 }],
}

const unsigned = (n: number) => Number.isInteger(n) && n >= 0 && n <= 0xffffffff
export function validSection(s: Section) {
  return s && biomes.includes(s.biome) && unsigned(s.variation)
}
export function validLandscape(land: Landscape) {
  return land && (land.generation === 1 || land.generation === 2) && unsigned(land.seed) &&
    Number.isSafeInteger(land.first) && land.first <= 0 &&
    Array.isArray(land.sections) && last(land) >= 0 && Array.from(land.sections).every((s,i) =>
      validSection(s) && (s.islets === undefined || (land.generation === 2 && s.biome === 'Pond' &&
        Array.isArray(s.islets) && Array.from(s.islets).every(p => p && Number.isFinite(p.x) && Number.isFinite(p.z) &&
          Math.abs(p.x-(land.first+i)*span) <= extent.x+1e-9 && p.z > 0 && p.z <= extent.z))))
}

export function extend(land: Landscape, { side, biome, variation }: Addition): Landscape {
  const part = { biome, variation }
  const sections = side < 0 ? [part, ...land.sections] : side > 0 ? [...land.sections, part] : [part]
  return { ...land, first: land.first + Math.min(side, 0), sections }
}

// Independent streams keep landmarks fixed when more grass or pebbles are added.
export function samples(land: Landscape, at: number, stream: number) {
  return randomSequence(land.seed ^ Math.imul(at, 2654435761) ^
    Math.imul(section(land, at)?.variation ?? 0, 1597334677) ^ Math.imul(stream, 2246822519))
}

const originalRocks = [
  { x: -1.42, z: .88, w: .65, d: .59, h: .51 },
  { x: 1.53, z: -.92, w: .53, d: .43, h: .39 },
]
export function rocks(land: Landscape, at: number) {
  const s = section(land, at)
  if (!s) return []
  if (s.biome === 'Flowerbed' && at === 0 && !s.variation) return originalRocks
  const rand = samples(land, at, 1)
  const side = rand() < .5 ? 1 : -1
  if (s.biome === 'Pond') {
    if (land.generation === 1) return []
    const anchor = (.4+rand()*.94)*side
    const offsets = [anchor, anchor-.35*side]
    if (rand() < .61) offsets.push(-side*(.64+rand()*.76))
    return offsets.map((offset,i) => {
      const x = at*span+offset
      const w = [.32,.11,.21][i]+rand()*.17
      return { x, z: shoreline(land,x)+.09, w, h: w*(.68+rand()*.28), d: w*.72 }
    })
  }
  const count = s.biome === 'Lawn' ? 1 : 2
  return Array.from({ length: count }, (_, i) => {
    const w = (s.biome === 'Lawn' ? .19 : .38) + rand()*.18
    return { x: at*span + (i ? -side : side)*(1.08+rand()*.28), z: (i ? -1 : 1)*(.46+rand()*.8),
      w, h: w*.82, d: w*.85 }
  })
}

export function smooth(t: number) {
  const v = Math.max(0, Math.min(1, t))
  return v*v*(3-2*v)
}

// The local variation dies away before a seam. The two sides then have
// identical shoreline position and slope, regardless of build order.
function profile(land: Landscape, x: number) {
  const at = address(x)
  const edge = span/2-Math.abs(x-at*span)
  const phase = (land.seed % 1024)/163
  const variation = section(land, at)?.variation ?? 0
  const bend = Math.sin(x*3.1+variation*2.7+phase)*smooth(edge)
  const middle = .12*Math.sin(x*1.4+phase)+.06*Math.sin(x*.81-phase)+.08*bend
  const width = .91 + .105*Math.sin(2.4*x-phase)+.085*Math.sin(x*1.16+phase)+.065*bend
  return { middle, width }
}

export function shoreline(land: Landscape, x: number) {
  const { middle, width } = profile(land,x)
  return middle-width+.44
}

export const shoreClearance = .14

// The same boundary is sampled from both sides, including when a single
// lawn sits between two ponds. Positive offsets point out into the land.
export const pondReach = 1.28
export type PondEdge = {
  x: number, direction: number, phase: number,
  kind: Exclude<Section['biome'], 'Pond'>
}
export function pondEdge(land: Landscape, left: number): PondEdge | undefined {
  const a = section(land,left), b = section(land,left+1)
  if (!a || !b || land.generation === 1) return
  const direction = a.biome === 'Pond' ? 1 : -1
  const kind = direction === 1 ? b.biome : a.biome
  if (kind === 'Pond' || (direction === -1 && b.biome !== 'Pond')) return
  const phase = land.seed*.017 + left*2.83 + a.variation*3.47 + b.variation*1.72
  return { x: (left+.5)*span, direction, phase, kind }
}

export function edgeAt(land: Landscape, x: number) {
  const left = Math.floor(x/span)
  const near = pondEdge(land,left)
  if (near) return near
  // On dry ground the slope can reach past the middle of the screen.
  const at = address(x)
  if (section(land,at)?.biome !== 'Pond') return pondEdge(land,at === left ? left-1 : left+1)
}

export function waterline(edge: PondEdge, z: number) {
  const { phase, kind } = edge
  // Round the corner and meander inside the unplanted margins. Beyond
  // the last possible root, let a broad inlet sweep across the boundary.
  const bend = .08*Math.sin(3.2*z+phase)+.045*Math.sin(6.6*z-phase)
  const corner = -.32 + .39*smooth((z+.62)/1.53) + bend
  const inlet = .54+.41*Math.sin(1.38*z+phase)+.18*Math.sin(.82*z-phase)+bend
  const offset = corner+(inlet-corner)*smooth((z-extent.z)/1.75)
  const inset = kind === 'Woodland' ? .13 : kind === 'Flowerbed' ? .055 : 0
  return edge.x + edge.direction*Math.max(-.32,offset-inset)
}

// Negative in water. The shoreline, terrain, picking and reflections all
// sample this same profile. Existing sites lie outside the joining strip.
export function bank(land: Landscape, x: number, z: number) {
  const at = address(x)
  const s = section(land,at)
  const pond = s?.biome === 'Pond'
  if (land.generation === 1) {
    if (!pond) return Infinity
    const { middle, width } = profile(land,x)
    return Math.abs(z-middle)-width
  }
  const edge = edgeAt(land,x)
  const local = x-at*span
  const gap = span/2-Math.abs(local)
  const join = edge && (Math.abs(x-edge.x) < span/2-extent.x-1e-9 || z > extent.z)
  if (!pond && !join) return Infinity
  let d = shoreline(land,x)-z
  if (join) {
    const side = (x-waterline(edge,z))*edge.direction
    // A soft maximum rounds the turn from the far shore to the side.
    const blend = Math.max(0,.29-Math.abs(d-side))
    const turn = Math.max(d,side)+blend*blend/1.16
    d += (turn-d)*(pond ? smooth((span/2-extent.x-gap)/.13) : 1)
  } else if (gap < .46 && !section(land,at+Math.sign(local))) {
    const side = (.23+.055*Math.sin(3*z+at)+.035*Math.sin(6*z))*(1-smooth((z-.45)/2.15))
    d = Math.max(d, (side-gap)*2.5)
  }
  if (s?.islets) for (const p of s.islets) {
    d = Math.max(d, .36-Math.hypot(x-p.x,z-p.z))
  }
  return d
}

// Retain the exact coordinates of previous foreground plantings (including
// the saved undo) on small islands when the near bank opens into water.
export function openPonds(land: Landscape, sites: { x: number, z: number }[]): Landscape {
  if (land.generation === 2) return land
  const sections = land.sections.slice()
  for (const {x,z} of sites) {
    const i = address(x)-land.first
    const s = sections[i]
    if (s.biome === 'Pond' && z > 0) {
      sections[i] = { ...s, islets: [...(s.islets ?? []), {x,z}] }
    }
  }
  return { ...land, generation: 2, sections }
}
