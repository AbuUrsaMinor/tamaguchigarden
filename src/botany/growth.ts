import type { Family, Fern, Flower } from './genome'

// Illustrative lab days. Sample absolute age so pausing, seeking and replaying
// follow exactly the same development without changing the saved genotype.
export const milestones = {
  Moonveil: [[0, 'Sprout'], [10, 'Leaves'], [19, 'Stem'], [29, 'Bud'], [43, 'Bloom'], [58, 'Wilt'], [72, 'Capsule']],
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
      pair,
      node: pair === 0 ? 0.065 : 0.106 + 0.124 * rank,
      born: pair === 0 ? -4 : pair === 1 ? 4 : 11 + 6 * (pair - 2) / Math.max(1, pairs - 2),
      length: pair === 0 ? 0.44 : pair === 1 ? 0.94 : 1.48 + 0.24 * rank,
      stalk: pair === 0 ? 0.1 : pair === 1 ? 0.17 : 0.21 + 0.1 * rank,
    }
  })
}

export function moonveilAt(g: Flower, day: number, thirst = 0) {
  const age = Math.max(0, Math.min(day, lastDay))
  const nodes = moonveilNodes(g)
  let height = nodes[0].node
  for (let i = 1; i < nodes.length; i++) {
    const previous = nodes[i - 1]
    height += (nodes[i].node - previous.node) * ramp(age, Math.max(1, previous.born), nodes[i].born)
  }
  // Only after the rosette has established itself does the flowering stem run up.
  height += (1 - nodes[nodes.length - 1].node) * ramp(age, 17, 32)
  const leaves = Array.from({ length: g.leaves + 2 }, (_, i) => {
    const { pair, born } = nodes[Math.floor(i / 2)]
    const size = ramp(age, born, born + 8) * (pair ? 1 : 1 - ramp(age, 17, 24))
    const rank = pair / (nodes.length - 1)
    const dry = pair ? ramp(age, 48 + 14 * rank, 67 + 11 * rank) : ramp(age, 13, 22)
    return { size, dry, droop: 0.88 * dry + 0.64 * thirst * (1 - dry) }
  })
  const blooms = Array.from({ length: g.blooms }, (_, i) => {
    // Outer rings open before the inner whorl. A many-headed plant
    // invests in lateral shoots later than the terminal flower.
    // Late flowers share the final ripening window with earlier ones.
    const t = age - i * 4 * (1 - ramp(age, 60, lastDay))
    const dry = ramp(t, 51, 63)
    return {
      branch: ramp(t, 21, 32),
      bud: ramp(t, 23, 35),
      open: ramp(t, 30, 40 + g.layers),
      dry,
      droop: dry * 0.72 + thirst * (1 - dry) * 0.53,
      shed: ramp(t, 57, 67),
      fruit: ramp(t, 57, 71),
    }
  })
  return { height, leaves, blooms, stemDry: ramp(age, 58, 76) }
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
export type Study = { seek: (day: number, thirst: number) => void }
