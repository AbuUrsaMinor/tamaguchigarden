import { advance, isWorld, startWorld, type World } from './world.ts'

export type GardenSave = { date: number, world: World }

// Count local dates rather than blocks of 24 hours, including across DST.
export function calendarDay(now: Date) {
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000
}

export function resume(saved: GardenSave | undefined, now: Date, seed: number): GardenSave {
  const date = calendarDay(now)
  if (saved === undefined) return { date, world: startWorld(seed) }
  if (!saved || !Number.isSafeInteger(saved.date) || saved.date < 0 || !isWorld(saved.world)) {
    throw new Error('Unrecognised garden save')
  }
  if (date <= saved.date) return saved
  return { date, world: advance(saved.world, date - saved.date) }
}

// A forecast owns its checkpoints. Keep only a sparse history when scrubbing years.
export function forecast(today: World) {
  const checkpoints = [today]
  const interval = 30
  return (offset: number) => {
    const index = Math.floor(offset/interval)
    while (checkpoints.length <= index) {
      checkpoints.push(advance(checkpoints[checkpoints.length - 1], interval))
    }
    return advance(checkpoints[index], offset%interval)
  }
}
