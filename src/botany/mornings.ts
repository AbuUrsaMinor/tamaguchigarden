import { moonveil, offspring } from './genome.ts'

export const morningCount = 14
// This seed is already in the soil when the study begins.
export const secondMoonveil = offspring(moonveil, 699604986)

function ease(t: number, start: number, end: number) {
  const u = Math.max(0, Math.min(1, (t - start) / (end - start)))
  return u*u*(3 - 2*u)
}

// Development is quicker before bloom. Slow down for the open flowers,
// then leave the capsule standing for several mornings.
function flowerAge(days: number) {
  const age = Math.max(0, days)
  return Math.min(72, age <= 4 ? age*10 : 40 + (age-4)*5)
}

// Two flushes in the same mycelium. Each cap has its own emergence time.
export function dewcap(age: number) {
  const fade = ease(age, 2.15, 3.48)
  const height = ease(age, 0, 1.17) * (1 - fade)
  const width = ease(age, 0, 1.46) * (1 - fade * 0.62)
  return { height, width, fade }
}

// Absolute time keeps replays, jumps and backward steps identical.
export function morningAt(day: number) {
  const morning = Math.min(morningCount, Math.max(1, day))
  const firstAge = morning + 0.52
  const secondAge = morning - 7.72
  return {
    morning,
    first: flowerAge(firstAge),
    standing: firstAge < 11,
    second: flowerAge(secondAge),
    fern: 17 + Math.min(morning - 1, 4)*8 + Math.max(0, morning - 5)*2.1,
    tree: (morning - 1) / (morningCount - 1),
    caps: [1.12, 1.48, 1.87, 2.28, 4.93, 5.35].map((birth, i) => {
      const first = morning - birth
      return dewcap(first > 6 ? first - 8.53 - (i%2)*0.45 : first)
    }),
  }
}
export type Morning = ReturnType<typeof morningAt>
