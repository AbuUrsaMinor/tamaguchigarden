import type { LeafRecipe } from './leafRecipe.ts'
import type { Family, Fern, Flower } from './genome'

// Illustrative lab days. Sample absolute age so pausing, seeking and replaying
// follow exactly the same development without changing the saved genotype.
export const milestones = {
  Moonveil: [[0, 'Sprout'], [10, 'Leaves'], [22, 'Stem'], [32, 'Bud'], [43, 'Bloom'], [58, 'Wilt'], [72, 'Capsule']],
  Silverfrond: [[0, 'Crown'], [10, 'Curl'], [23, 'Fronds'], [42, 'Unfurl'], [53, 'Canopy'], [72, 'Bronze']],
} as const
export const lastDay = 72

export function stage(family: Family, day: number) {
  let name: string = milestones[family][0][1]
  for (const [at, label] of milestones[family]) {
    if (at <= day) name = label
  }
  return name
}

function ramp(t: number, start: number, end: number) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)))
  return u * u * (3 - 2 * u)
}

// Keep the outer turns moving visibly at the start of playback.
function unrolling(t: number, duration: number) {
  const u = Math.max(0, Math.min(1, t / duration))
  return 0.8 * u + 0.2 * ramp(u, 0, 1)
}

// A transient pair of seed leaves precedes the inherited true-leaf count.
// Opposite leaves share one attachment on the stem, even on odd-leaved plants.
export function moonveilNodes(g: Flower) {
  const pairs = Math.ceil(g.leaves / 2)
  return Array.from({ length: pairs + 1 }, (_, pair) => {
    const rank = (pair - 1) / (pairs - 1)
    return {
      pair, node: pair ? 0.18 + 0.17 * rank : 0.108,
      born: pair ? 4 + 10 * rank : -4,
      length: pair ? 0.63 + 0.36 * rank : 0.37, stalk: pair ? 0.15 : 0.1,
    }
  })
}

// A branching stem needs room between its last leaf pair and first fork.
export function bractNodes(g: Flower) {
  return g.blooms > 1 ? [0.415] : [0.445, 0.547, 0.65, 0.755]
}

export function moonveilAt(g: Flower, day: number, thirst = 0, delays?: number[]) {
  const age = Math.max(0, Math.min(day, lastDay))
  const nodes = moonveilNodes(g)
  const upper = bractNodes(g)
  const last = nodes[nodes.length - 1]
  // Pairs form together in the crown. Each short section of stem starts
  // separating them only once the next pair already has folded blades.
  const upperBirth = (i: number) => 17 + 2 * i
  let height = nodes[0].node
  for (let i = 1; i < nodes.length; i++) {
    const previous = nodes[i - 1]
    const lift = ramp(age, nodes[i].born + 1.8, nodes[i].born + 5.3)
    height += (nodes[i].node - previous.node) * lift
  }
  for (const [i, node] of upper.entries()) {
    const start = upperBirth(i) + 1.35
    height += (node - (upper[i - 1] ?? last.node)) * ramp(age, start, start + 3.65)
  }
  // A closed bud forms between the last leaves before its stalk lifts it.
  const crown = upper[upper.length - 1]
  height += (1 - crown) * ramp(age, 30, 34)
  const leaves = Array.from({ length: g.leaves + 2 }, (_, i) => {
    const { pair, born } = nodes[Math.floor(i / 2)]
    const start = born + (pair ? (i % 2) * 0.55 : 0)
    const progress = !pair ? 0.26 + 0.74 * ramp(age, 3.2, 7)
      : Math.max(0, Math.min(1, (age - start) / 8))
    const size = ramp(progress, 0, 1)
    const rank = pair / (nodes.length - 1)
    const dry = pair ? ramp(age, 48 + 14 * rank, 67 + 11 * rank) : ramp(age, 13, 22)
    return { size, progress, dry, droop: 0.88 * dry + 0.64 * thirst * (1 - dry) }
  })
  const bracts = upper.map((node, i) => {
    const dry = ramp(age, 52 + node * 12, 72)
    return {
      node, size: Math.min(1, Math.max(0, (age - upperBirth(i)) / 5)), dry,
      droop: dry * 0.78 + thirst * (1 - dry) * 0.46,
    }
  })
  const blooms = Array.from({ length: delays?.length ?? g.blooms }, (_, i) => {
    // Outer rings open before the inner whorl. A many-headed plant
    // invests in lateral shoots later than the terminal flower.
    // Late flowers share the final ripening window with earlier ones.
    const t = age - (delays?.[i] ?? i * 4) * (1 - ramp(age, 60, lastDay))
    const dry = ramp(t, 51, 63)
    return {
      branch: ramp(t, 21, 32),
      bud: ramp(t, 28, 34),
      open: ramp(t, 34, 40 + g.layers),
      dry,
      droop: dry * 0.72 + thirst * (1 - dry) * 0.53,
      shed: ramp(t, 57, 67),
      fruit: ramp(t, 57, 71),
    }
  })
  return { age, height, leaves, bracts, blooms, stemDry: ramp(age, 58, 76) }
}

export function silverfrondAt(g: Fern, day: number, thirst = 0) {
  const age = Math.max(0, Math.min(day, lastDay))
  const fronds = Array.from({ length: g.fronds }, (_, i) => {
    // Older fronds spread to the outside, alternating left and right.
    const rank = Math.min(2 * i, 2 * (g.fronds - 1 - i) + 1)
    const birth = 11 + 23 * rank / (g.fronds - 1)
    const dry = ramp(age - birth, 45, 61)
    return {
      size: ramp(age - birth, 0, 2),
      open: unrolling(age - birth - 2, 16),
      dry,
      droop: 0.32 * dry + 0.24 * thirst * (1 - dry),
    }
  })
  return {
    fronds, thirst,
    crown: 0.47 + 0.53 * ramp(age, 0, 20),
    opening: unrolling(age, 48),
  }
}

export type FlowerAge = ReturnType<typeof moonveilAt>
export type FernAge = ReturnType<typeof silverfrondAt>
export type Study = {
  // Whole beds sample smaller meshes than the single-plant viewer.
  border?: boolean
  seek: (day: number, thirst: number) => void
  shapeLeaf?: (recipe: LeafRecipe, silhouette: boolean) => void
}
// For a single organ whose clock is driven by the study around it.
export const idleClock = (border = false): Study => ({ border, seek() {} })

// Ages on the garden clock. A globe's age comes from the saved water-driven
// cycle. Only the small meadow flowers use a repeating, staggered calendar.
export function globeAt(age: number) {
  const day = age + 4
  const bud = ramp(day, 1.9, 3.65)
  return {
    day, bud,
    height: 0.065 * bud + 0.935 * ramp(day, 2.05, 4.77),
    split: ramp(day, 4, 5.57),
    dry: ramp(age, 5.3, 7.8),
  }
}

export function daisyAt(day: number, index: number) {
  const period = 10 + index % 4
  const age = ((day / period + index * 0.618034) % 1) * 10
  const bud = ramp(age, 1.25, 2.42)
  return {
    day: age, bud,
    height: 0.065 * bud + 0.935 * ramp(age, 1.32, 3.24),
    open: ramp(age, 2.85, 4.83),
    dry: ramp(age, 7.2, 9),
  }
}
