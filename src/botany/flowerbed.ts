import { address, bank, extend, extent, initial, last, openPonds, rocks, section, shoreClearance, span, validLandscape, validSection,
  type Addition, type Landscape } from './landscape.ts'
import { seeds, type Seed } from './seedTray.ts'
export { seeds, type Seed }

export type Spot = { x: number, z: number }
export type Individual = Spot & { id: number, seed: Seed, planted: number }
export type Flowerbed = {
  version: 2, land: Landscape, revision: number, plants: Individual[], removed?: Individual
}
export type Edit = { add: Addition } | { sow: Seed, spot: Spot, day: number } | { remove: number } | 'undo'

export function obstruction(plants: Individual[], seed: Seed, { x, z }: Spot, land = initial) {
  const at = address(x)
  if (!section(land, at) || !(Math.abs(x-at*span) <= extent.x+1e-9)) return 'Outside the bed'
  if (bank(land, x, z) < shoreClearance) return 'Too close to water'
  if (!(Math.abs(z) <= extent.z)) return 'Outside the bed'
  if (rocks(land, at).some(s => ((x-s.x)/(s.w+.09))**2 + ((z-s.z)/(s.d+.09))**2 < 1)) return 'Rocky ground'
  if (plants.some(p => Math.hypot(p.x-x, p.z-z) < seeds[p.seed].radius + seeds[seed].radius)) return 'Too close to another plant'
}

// Search in bed coordinates. A suggestion always requires an explicit tap.
export function suggest(plants: Individual[], seed: Seed, target: Spot, land = initial) {
  const at = Math.max(land.first, Math.min(last(land), address(target.x)))
  let nearest: Spot | undefined
  let distance = Infinity
  for (let i = -29; i <= 29; i++) {
    for (let j = -30; j <= 30; j++) {
      const spot = { x: at*span + i/20, z: j/20 }
      const d = Math.hypot(spot.x-target.x, spot.z-target.z)
      if (d < distance && !obstruction(plants, seed, spot, land)) {
        nearest = spot
        distance = d
      }
    }
  }
  return nearest
}

export function editBed(bed: Flowerbed, edit: Edit): Flowerbed {
  const { plants, removed, land } = bed
  const revision = bed.revision + 1
  if (typeof edit === 'object' && 'add' in edit) {
    const { side } = edit.add
    if (![-1,0,1].includes(side) || !validSection(edit.add) || (side === 0 && bed.revision)) return bed
    return { ...bed, revision, land: extend(land, edit.add) }
  }
  if (edit === 'undo') {
    if (!removed) return bed
    return { version: 2, land, revision, plants: [...plants, removed].sort((a,b) => a.id-b.id) }
  }
  if ('remove' in edit) {
    const plant = plants.find(p => p.id === edit.remove)
    if (!plant) return bed
    return { version: 2, land, revision, plants: plants.filter(p => p !== plant), removed: plant }
  }
  if (!Object.prototype.hasOwnProperty.call(seeds,edit.sow) || obstruction(plants, edit.sow, edit.spot, land)) return bed
  const plant = { id: revision, seed: edit.sow, planted: edit.day, x: edit.spot.x, z: edit.spot.z }
  return { version: 2, land, revision, plants: [...plants, plant] }
}

export function readBed(value?: unknown, seed = 0): Flowerbed {
  if (value === undefined) return { version: 2, land: { ...initial, seed }, revision: 0, plants: [] }
  // Promote the original one-screen record in memory. Persist on the next edit.
  const legacy = value as Omit<Flowerbed, 'version'> & { version: number }
  const b: Flowerbed = legacy?.version === 1 && legacy.land === undefined
    ? { ...legacy, version: 2, land: initial } : value as Flowerbed
  if (!b || b.version !== 2 || !validLandscape(b.land) ||
      !Number.isSafeInteger(b.revision) || b.revision < b.land.sections.length-1 ||
      !Array.isArray(b.plants)) throw new Error('Unrecognised flowerbed')
  const seen: Individual[] = []
  for (const p of b.removed === undefined ? b.plants : [...b.plants, b.removed]) {
    if (!p || !Number.isSafeInteger(p.id) || p.id < 1 || p.id > b.revision ||
        !Number.isSafeInteger(p.planted) || p.planted < 0 ||
        typeof p.seed !== 'string' || !Object.prototype.hasOwnProperty.call(seeds, p.seed) ||
        !Number.isFinite(p.x) || !Number.isFinite(p.z) ||
        seen.some(other => other.id === p.id) || obstruction(seen, p.seed, p, b.land)) {
      throw new Error('Unrecognised planting')
    }
    seen.push(p)
  }
  return { ...b, land: openPonds(b.land, seen) }
}

export function growth(p: Individual, day: number) {
  const age = Math.max(0, day-p.planted)
  const { days, end, stages } = seeds[p.seed]
  const progress = Math.min(1, age/days)
  let stage = 'Seed'
  if (age > 0) for (const [at, label] of stages) {
    if (at > progress*end) break
    stage = label
  }
  return { age, progress, stage }
}
