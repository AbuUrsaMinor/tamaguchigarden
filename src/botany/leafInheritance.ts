import { randomSequence } from './genome.ts'
import { leaves, type LeafRecipe } from './leafRecipe.ts'

// Two forms of a single imaginary species. Each value describes a complete
// inherited instruction. Paired values stay separate when expressed.
type Pair<T> = readonly [T, T]
export type LeafGenes = {
  outline: Pair<number>
  base: Pair<number>
  veins: Pair<number>
  surface: Pair<number>
  unfold: Pair<number>
  edge: Pair<'Toothed' | 'Smooth'>
}

export type LeafIndividual = { name: string, genes: LeafGenes }
export type LeafFamily = {
  generation: number
  seed: number
  parents: Pair<LeafIndividual>
  offspring: LeafIndividual[]
}

// The two parents carry variation within each form. The values for the
// quantitative traits run from the willow end (0) to the lilac end (1).
const founders: Pair<LeafIndividual> = [
  { name: 'Willow', genes: {
    outline: [0, 0.41], base: [0, 0.42], veins: [0, 0.36],
    surface: [0, 0.34], unfold: [0, 0.38], edge: ['Toothed', 'Toothed'],
  } },
  { name: 'Lilac', genes: {
    outline: [0.56, 1], base: [0.67, 1], veins: [0.52, 1],
    surface: [0.59, 1], unfold: [0.58, 1], edge: ['Smooth', 'Smooth'],
  } },
]

function family(parents: Pair<LeafIndividual>, generation: number, seed: number): LeafFamily {
  const random = randomSequence(seed)
  const [a, b] = parents.map(parent => parent.genes)
  function inherit<T>(left: Pair<T>, right: Pair<T>): Pair<T> {
    return [left[random() < 0.5 ? 0 : 1], right[random() < 0.5 ? 0 : 1]]
  }
  const offspring = Array.from({ length: 4 }, (_, i) => ({
    name: String(i + 1),
    genes: {
      outline: inherit(a.outline, b.outline),
      base: inherit(a.base, b.base),
      veins: inherit(a.veins, b.veins),
      surface: inherit(a.surface, b.surface),
      unfold: inherit(a.unfold, b.unfold),
      edge: inherit(a.edge, b.edge),
    },
  }))
  return { parents, offspring, generation, seed }
}

export const firstFamily = family(founders, 1, 39060)

export function crossLeaves(current: LeafFamily, first: number, second: number) {
  const left = Math.min(first, second)
  const right = Math.max(first, second)
  if (left === right || !current.offspring[left] || !current.offspring[right]) {
    throw new RangeError('Select two distinct siblings')
  }
  const seed = (Math.imul(current.seed, 1664525) + 1013904223 + left * 4 + right) >>> 0
  return family([current.offspring[left], current.offspring[right]], current.generation + 1, seed)
}

export function leafEdge(genes: LeafGenes) {
  return genes.edge.includes('Toothed') ? 'Toothed' : 'Smooth'
}

const mean = ([a, b]: Pair<number>) => (a + b) / 2
const blend = (a: number, b: number, t: number) => a + (b - a) * t

export function inheritedBlade(genes: LeafGenes): LeafRecipe {
  const willow = leaves.Willow, lilac = leaves.Lilac
  const outline = mean(genes.outline)
  const base = mean(genes.base)
  const veins = mean(genes.veins)
  const surface = mean(genes.surface)
  const unfold = mean(genes.unfold)
  const count = Math.round(blend(willow.veins.length, lilac.veins.length, veins))
  const colour = (key: 'pigment' | 'vein'): [number, number, number] => {
    const channel = (i: number) => blend(willow.surface[key][i], lilac.surface[key][i], surface)
    return [channel(0), channel(1), channel(2)]
  }
  return {
    ...willow,
    length: blend(4.32, 3.19, outline),
    breadth: blend(0.55, 3.47, outline),
    widest: blend(0.5, 0.18, base),
    base: blend(0.92, 0.13, base),
    shoulder: 1.65 * base ** 2,
    tip: blend(1.12, 1.62, outline),
    veins: Array.from({ length: count }, (_, i) => 0.026 + 0.9 * (i / count) ** (1 + veins * 0.85)),
    rake: blend(willow.rake, lilac.rake, veins),
    margin: leafEdge(genes) === 'Smooth' ? lilac.margin : { count: 24, depth: 0.073, peak: 0.83 },
    thickness: blend(willow.thickness, lilac.thickness, surface),
    cup: blend(willow.cup, lilac.cup, surface),
    twist: blend(0.34, 0.07, unfold),
    fold: blend(0.45, 0, unfold),
    surface: {
      ...willow.surface, pigment: colour('pigment'), vein: colour('vein'),
      midrib: blend(willow.surface.midrib, lilac.surface.midrib, surface),
      sideVeins: blend(willow.surface.sideVeins, lilac.surface.sideVeins, surface),
      sheen: blend(0.27, 0.05, surface),
      relief: blend(0.1, 0.46, surface),
      network: blend(willow.surface.network, lilac.surface.network, veins),
    },
  }
}

// Shift the opening of the blade while preserving emergence and maturity.
export function leafAge(genes: LeafGenes, age: number) {
  return age + (mean(genes.unfold) - 0.5) * 1.6 * age * (1 - age)
}
