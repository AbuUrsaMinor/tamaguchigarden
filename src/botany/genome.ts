export const controls = {
  petals: ['Petals per ring', 4, 13, 1],
  layers: ['Rings', 1, 3, 1],
  width: ['Petal width', 40, 135, 1],
  cup: ['Depth', 10, 125, 1],
  curl: ['Tip curl', -45, 80, 1],
  ripple: ['Ruffled edge', 0, 100, 1],
  stamens: ['Stamens', 4, 32, 1],
  hue: ['Pigment', 0, 359, 1],
  glow: ['Luminous veins', 0, 100, 1],
  silk: ['Translucency', 0, 100, 1],
  bend: ['Stem bend', -80, 100, 1],
  twist: ['Leaf twist', 0, 100, 1],
  blooms: ['Flowers', 1, 4, 1],
  nod: ['Flower tilt', -30, 65, 1],
  roundness: ['Rounded petals', 0, 100, 1],
  leaves: ['Leaf count', 4, 10, 1],
  bladeWidth: ['Leaf width', 20, 100, 1],
  lobes: ['Leaf lobing', 0, 100, 1],
  teeth: ['Serration', 0, 100, 1],
  rise: ['Leaf angle', -35, 55, 1],
  ridges: ['Stem ridges', 0, 100, 1],
} as const

export type Trait = keyof typeof controls
export const traits = Object.keys(controls) as Trait[]
export const fernControls = {
  division: ['Subdivision', 0, 2, 1],
  fronds: ['Fronds', 4, 9, 1],
  pairs: ['Leaflet pairs', 9, 23, 1],
  spread: ['Crown spread', 15, 95, 1],
  arch: ['Arch', 5, 95, 1],
  reach: ['Leaflet length', 35, 100, 1],
  breadth: ['Blade width', 20, 100, 1],
  sweep: ['Leaflet angle', 15, 75, 1],
  teeth: ['Scalloping', 0, 100, 1],
  twist: ['Twist', 0, 100, 1],
  silver: ['Silver markings', 0, 100, 1],
  bronze: ['Bronze tips', 0, 100, 1],
  unfold: ['Young frond opening', 0, 100, 1],
} as const
type FernTrait = keyof typeof fernControls
type Lineage = { version: 1, seed: number, generation: number, batch?: number, slot?: number }
export type Flower = Lineage & { family: 'Moonveil' } & Record<Trait, number>
export type Fern = Lineage & { family: 'Silverfrond' } & Record<FernTrait, number>
export type Genome = Flower | Fern
export type Family = Genome['family']

export const silverfrond: Fern = {
  family: 'Silverfrond', version: 1, seed: 997, generation: 1,
  division: 2, fronds: 7, pairs: 18, spread: 66, arch: 62, reach: 78,
  breadth: 72, sweep: 39, teeth: 55, twist: 56, silver: 62, bronze: 38, unfold: 28,
}

export const moonveil: Flower = {
  family: 'Moonveil', version: 1,
  seed: 319, generation: 1, petals: 8, layers: 2, width: 98, cup: 64,
  curl: 37, ripple: 43, stamens: 18, hue: 186, glow: 36, silk: 43, bend: 72, twist: 46,
  blooms: 1, nod: 24, roundness: 56, leaves: 6, bladeWidth: 75, lobes: 18,
  teeth: 65, rise: 14, ridges: 68,
}

export const founders = { Moonveil: moonveil, Silverfrond: silverfrond }
export const families = Object.keys(founders) as Family[]
export const settings = { Moonveil: controls, Silverfrond: fernControls }

function trait(g: Genome, key: string) {
  const value = Reflect.get(g, key)
  return typeof value === 'number' ? value : NaN
}

export function traitValues(g: Genome) {
  return Object.entries(settings[g.family]).map(([key, spec]) => ({
    key, spec, value: trait(g, key),
  }))
}

export function same(a: Genome, b: Genome) {
  return a.family === b.family && a.seed === b.seed && a.generation === b.generation &&
    traitValues(a).every(({ key, value }) => value === trait(b, key))
}

export function randomSequence(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

export function isGenome(value: unknown): value is Genome {
  if (!value || typeof value !== 'object') return false
  const g = value as Genome
  return g.version === 1 && families.includes(g.family) &&
    Number.isInteger(g.seed) && Number.isSafeInteger(g.generation) && g.generation > 0 &&
    ((g.slot === undefined && g.batch === undefined) ||
      (g.slot !== undefined && Number.isInteger(g.slot) && g.slot >= 1 && g.slot <= 16 &&
       g.batch !== undefined && Number.isSafeInteger(g.batch) && g.batch > 0)) &&
    traitValues(g).every(({ value, spec: [, min, max] }) => Number.isInteger(value) && value >= min && value <= max)
}

// Pre-branching specimens have just the original twelve traits.
export function readGenome(value: unknown): Genome | undefined {
  if (isGenome(value)) return value
  if (!value || typeof value !== 'object' || 'family' in value || 'version' in value) return
  const { blooms, nod, roundness, leaves, bladeWidth, lobes, teeth, rise, ridges } = moonveil
  const added = 'blooms' in value ? {} : { blooms, nod, roundness, leaves, bladeWidth, lobes, teeth, rise, ridges }
  const upgraded = { family: 'Moonveil', version: 1, ...added, ...value }
  if (isGenome(upgraded)) return upgraded
}

// Keep related traits together when crossing.
const groups: Trait[][] = [
  ['petals', 'layers', 'stamens', 'blooms'], ['width', 'cup', 'curl', 'ripple', 'roundness', 'nod'],
  ['hue', 'glow', 'silk'], ['bend', 'twist', 'ridges', 'leaves', 'bladeWidth', 'lobes', 'teeth', 'rise'],
]

function flowerChild(parent: Flower, seed: number, donor?: Flower): Flower {
  const rand = randomSequence(seed)
  const child = { ...parent, seed, generation: Math.max(parent.generation, donor?.generation ?? 0) + 1 }
  if (donor) {
    const start = Math.floor(rand() * groups.length)
    for (const index of [start, (start + 1) % groups.length]) {
      for (const k of groups[index]) child[k] = donor[k]
    }
  }
  // In the lab, each mutation should be identifiable even in silhouette.
  // Draw from the opposite part of a trait's range instead of nudging its value.
  function diverge(k: Trait) {
    const [, min, max] = controls[k]
    const lower = parent[k] - min
    const higher = max - parent[k]
    const gap = Math.ceil(0.33 * (max - min))
    const sign = higher < gap || (lower >= gap && rand() < 0.5) ? -1 : 1
    const available = sign === -1 ? lower : higher
    child[k] = parent[k] + sign * (gap + Math.floor(rand() * (1 + available - gap)))
  }
  if (!donor) {
    if (rand() < 0.54) {
      child.blooms = parent.blooms === 1 ? 2 + Math.floor(rand() * 3) : 1
      diverge('nod')
    } else {
      diverge('petals')
      diverge('layers')
      diverge('roundness')
    }
    if (rand() < 0.5) {
      diverge('width')
      diverge('curl')
    } else {
      diverge('cup')
      diverge('ripple')
    }
    diverge(rand() < 0.5 ? 'lobes' : 'bladeWidth')
    diverge(rand() < 0.5 ? 'rise' : 'leaves')
    if (rand() < 0.55) child.hue = (parent.hue + 55 + Math.floor(rand() * 250)) % 360
  }
  for (const k of traits) {
    if (child[k] !== parent[k] || rand() > (donor ? 0.12 : 0.38)) continue
    const [, min, max] = controls[k]
    const range = k === 'hue' ? 100 : max - min
    const shift = Math.max(1, Math.round(range * 0.11 * (1 + rand())))
    const sign = rand() > 0.5 ? 1 : -1
    let next = child[k] + sign * shift
    if (k === 'hue') next = (next + 360) % 360
    else if (next < min || next > max) next = child[k] - sign * shift
    child[k] = Math.max(min, Math.min(max, next))
  }
  return child
}

const fernGroups: FernTrait[][] = [
  ['fronds', 'spread', 'arch'], ['division', 'pairs', 'reach', 'breadth'],
  ['teeth', 'sweep', 'twist'], ['silver', 'bronze', 'unfold'],
]

function fernChild(parent: Fern, seed: number, donor?: Fern): Fern {
  const rand = randomSequence(seed)
  const child = { ...parent, seed, generation: Math.max(parent.generation, donor?.generation ?? 0) + 1 }
  if (donor) {
    const start = Math.floor(rand() * fernGroups.length)
    for (const i of [start, (start + 1) % fernGroups.length]) {
      for (const key of fernGroups[i]) child[key] = donor[key]
    }
  } else {
    for (const key of Object.keys(fernControls) as FernTrait[]) {
      if (key !== 'division' && key !== 'arch' && key !== 'spread' && rand() < 0.34) continue
      const [, low, high] = fernControls[key]
      child[key] = low + Math.floor(rand() * (1 + high - low))
    }
    if (child.division === parent.division && Math.abs(child.spread - parent.spread) < 20) {
      child.division = (child.division + 1) % 3
    }
  }
  return child
}

export function offspring(parent: Genome, seed: number, donor?: Genome): Genome {
  if (donor && parent.family !== donor.family) throw new RangeError('Cross within the same family')
  const child = parent.family === 'Moonveil'
    ? flowerChild(parent, seed, donor?.family === 'Moonveil' ? donor : undefined)
    : fernChild(parent, seed, donor?.family === 'Silverfrond' ? donor : undefined)
  delete child.batch
  delete child.slot
  return child
}

export function gallery(family: Family, batch: number): Genome[] {
  const rand = randomSequence(Math.imul(batch, 2654435761) ^ founders[family].seed)
  return Array.from({ length: 16 }, (_, index) => {
    const seed = Math.floor(rand() * 4294967296)
    return { ...offspring(founders[family], seed), batch, slot: index + 1 }
  })
}
