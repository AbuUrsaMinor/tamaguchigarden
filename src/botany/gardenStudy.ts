import { moonveil, offspring, randomSequence, silverfrond } from './genome.ts'
import { dewcap, secondMoonveil } from './mornings.ts'

// A reversible, illustrative season. These days never advance a saved world.
export const season = {
  end: 120,
  stages: [[0, 'Soil'], [12, 'Shoots'], [43, 'Bloom'], [71, 'Seeds'], [114, 'Blossom']],
} as const

export function planting(seed: number) {
  const rand = randomSequence(Math.imul(seed + 1, 2654435761))
  const nextSeed = () => Math.floor(rand() * 4294967296)
  const first = seed ? offspring(moonveil, nextSeed()) : moonveil
  return {
    seed, first,
    second: seed ? offspring(first, nextSeed()) : secondMoonveil,
    fern: seed ? offspring(silverfrond, nextSeed()) : silverfrond,
    offset: seed ? (rand() - 0.5) * 0.44 : 0,
    meadowSeed: nextSeed(),
    globeBirths: [1, 48, 23, 68, 11, 51, 22, 38].map(day => day + rand() * 6),
    flushes: [9 + rand() * 4, 45 + rand() * 5, 85 + rand() * 7],
    borderSeed: nextSeed(),
  }
}
export type Planting = ReturnType<typeof planting>

export function seasonAt(day: number, plot: Planting) {
  const time = Math.min(season.end, Math.max(0, day))
  let flush: number | undefined
  for (const birth of plot.flushes) if (time >= birth) flush = birth
  return {
    morning: time,
    first: Math.min(72, time),
    standing: time > 0 && time < 86,
    second: Math.max(0, time - 69),
    fern: Math.min(72, time * 0.87),
    tree: Math.max(0, time - 6) / (season.end - 6),
    caps: Array.from({ length: 6 }, (_, i) => dewcap(flush === undefined ? 0 : (time - flush - i * 1.15) / 5)),
  }
}
