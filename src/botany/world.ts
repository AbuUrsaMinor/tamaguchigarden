import { isGenome, moonveil, offspring, randomSequence, silverfrond, type Genome } from './genome.ts'
import { secondMoonveil } from './mornings.ts'

// A handful of planting sites leave enough air between the mature silhouettes.
// The two middle sites can support either family.
export const sites = [
  { x: 0.58, z: -0.99, sun: 1, scale: 0.67 },
  { x: -0.91, z: 0, sun: 0.42, scale: 0.78 },
  { x: -0.53, z: -1.32, sun: 0.93, scale: 0.49 },
  { x: 1.26, z: -0.15, sun: 0.74, scale: 0.44 },
]

type Seed = { genome: Genome, parents: number[], origin: number, ready: number, expires: number }
export type Plant = {
  id: number, born: number, parents: number[], genome: Genome, growth: number,
  pollen?: { genome: Genome, id: number }, released: boolean, stress: number,
}
type Bed = { water: number, light: number, nutrients: number, litter: number, plant?: Plant }
export type World = {
  version: 1, seed: number, day: number, nextId: number, beds: Bed[], bank: Seed[],
  rain: number, temperature: number, tree: number, blossom: number,
  caps: number[], globes: number[], events: string[],
  totals: { births: number, deaths: number, crosses: number, seeds: number, spores: number, flushes: number },
}

const clamp = (x: number) => Math.max(0, Math.min(1, x))
const flower = (p: Plant) => p.genome.family === 'Moonveil'
export const inBloom = (p: Plant) => flower(p) && p.growth >= 3.6 && p.growth < 6.7
export const labAge = (p: Plant) => Math.min(72, flower(p)
  ? Math.min(4, p.growth)*10 + Math.max(0, p.growth-4)*5
  : Math.min(5, p.growth)*10 + Math.max(0, p.growth-5)*0.63)

function sprout(id: number, born: number, genome: Genome, growth = 0, parents: number[] = []): Plant {
  return { id, born, genome, growth, parents, released: false, stress: 0 }
}

export function startWorld(seed: number): World {
  const beds: Bed[] = sites.map(s => ({ water: 0.71, light: s.sun, nutrients: 0.72, litter: 0.14 }))
  beds[0].plant = sprout(1, -3, moonveil, 4.1)
  beds[1].plant = sprout(2, -2, silverfrond, 3.4)
  beds[2].plant = sprout(3, -1, secondMoonveil, 2.75)
  return {
    version: 1, seed, day: 1, nextId: 4, beds,
    bank: [moonveil, silverfrond, secondMoonveil, moonveil, silverfrond].map((genome, i) => ({
      genome, origin: i%sites.length, ready: 2+i*3, expires: 100+i*7, parents: [],
    })),
    rain: 0.24, temperature: 18, tree: 0, blossom: 0,
    caps: [1, 0.83, 0.32, 0, -3, -4], globes: [3, -3, 5, 2, 6, 1, -1, 3],
    events: ['The first Moonveil is open beside a young fern.'],
    totals: { births: 0, deaths: 0, crosses: 0, seeds: 0, spores: 0, flushes: 0 },
  }
}

function distance(a: number, b: number) {
  return Math.hypot(sites[a].x-sites[b].x, sites[a].z-sites[b].z)
}

function feedSoil(w: World) {
  // Compute shade from yesterday's canopy before updating any occupant.
  w.beds.forEach((bed, i) => {
    let shade = w.tree * [0.09, 0.16, 0.24, 0.05][i]
    w.beds.forEach(({ plant }, j) => {
      if (j !== i && plant) shade += 0.11*clamp(plant.growth/4)/(0.28+distance(i,j))
    })
    bed.light = Math.max(0.13, sites[i].sun - shade)
    const evaporation = 0.027 + bed.light*0.07 + (w.temperature-15)*0.002
    const drainage = Math.max(0, bed.water - 0.58)*0.34
    bed.water = clamp(bed.water + w.rain - evaporation - drainage - (bed.plant ? 0.028 : 0))
    const decay = bed.litter * (0.04 + bed.water*0.15)
    bed.litter -= decay
    bed.nutrients = clamp(bed.nutrients + decay*0.67 + 0.004 - (bed.plant ? 0.019 : 0))
  })
}

function release(w: World, p: Plant, i: number, random: () => number) {
  const donor = p.pollen
  const fern = !flower(p)
  const count = fern ? 4 : donor ? 5 : 2
  for (let k = 0; k < count; k++) {
    // Mostly small, linked variations. Rare larger changes use the lab mutation.
    const seed = Math.floor(random()*4294967296)
    const genome = offspring(p.genome, seed, donor?.genome ?? (random() < 0.08 && fern ? undefined : p.genome))
    if (genome.family === 'Moonveil' && random() < 0.24) {
      genome.hue = (genome.hue + 36 + Math.floor(random()*72)) % 360
    }
    const parents = donor ? [p.id, donor.id] : [p.id]
    w.bank.push({ genome, parents, origin: i, ready: w.day + 1 + Math.floor(random()*6), expires: w.day + (fern ? 120 : 60) })
  }
  p.released = true
  if (fern) w.totals.spores += count
  else w.totals.seeds += count
  w.events.push(fern ? 'Silverfrond released spores.' : 'A ripe capsule scattered seeds.')
}

function germinate(w: World, bed: Bed, i: number, random: () => number) {
  if (bed.water < 0.16 || bed.nutrients < 0.12 || random() > 0.35 + bed.water*0.68) return
  // A single vacancy can take one seed or spore. Preference for nearby
  // parents and suitable light lets the same bed change hands over time.
  let winner = -1, best = 0
  w.bank.forEach((s, j) => {
    if (s.ready > w.day) return
    const fern = s.genome.family === 'Silverfrond'
    const suitability = fern ? (0.69-bed.light)*bed.water : bed.light - 0.32
    if (suitability <= 0) return
    const score = random()*suitability/(1+0.38*distance(i,s.origin))
    if (score > best) { best = score; winner = j }
  })
  if (winner < 0) return
  const [s] = w.bank.splice(winner, 1)
  bed.plant = sprout(w.nextId++, w.day, s.genome, 0.32, s.parents)
  w.totals.births++
  w.events.push(s.genome.family + ' emerged in the ' + (sites[i].x < 0 ? 'left' : 'right') + ' patch.')
}

function canopy(w: World, random: () => number) {
  w.tree = clamp((w.day-1)/13)
  // After reaching full size the crown rests between short flushes.
  if (w.tree < 1) w.blossom = w.tree
  else if (w.day === 14) w.blossom = 1
  else if (w.blossom >= 1.25) w.blossom = 0
  else if (w.blossom > 0) w.blossom += 0.085
  else if (w.rain > 0.18 && random() < 0.13) w.blossom = 0.82
  for (const [index, offset] of [0, 4].entries()) {
    const moisture = w.beds[index].water
    const age = w.caps[offset]
    if (age >= 4) {
      for (let j = offset; j < (index ? 6 : 4); j++) w.caps[j] = -1
      w.beds[index].litter += 0.07
    } else if (age < 0) {
      if (moisture < 0.51 || random() > 0.08 + w.rain) continue
      for (let j = offset; j < (index ? 6 : 4); j++) w.caps[j] = 0.92 - (j-offset)*0.36
      w.totals.flushes++
      w.events.push('Dewcaps pushed through the damp soil.')
    } else {
      for (let j = offset; j < (index ? 6 : 4); j++) w.caps[j]++
    }
  }
  w.globes = w.globes.map((age, i) => {
    const next = age >= 8 ? -2-random()*3 : age + 0.61 + w.beds[i%sites.length].water*0.62
    if (age < 1.24 && next >= 1.24) w.events.push('A purple globe came into flower.')
    return next
  })
}

// One deterministic day. Only the working copy is mutated. Rendering, visit
// frequency and the number of frames drawn consume no simulation randomness.
function tick(w: World) {
  w.day++
  const random = randomSequence(w.seed ^ Math.imul(w.day, 0x9e3779b1))
  w.events = []
  w.temperature = Math.round(17 + 5*Math.sin(w.day*0.12) + 6*random())
  w.rain = random() < 0.38 ? 0.14 + 0.36*random() : 0
  w.bank = w.bank.filter(s => s.expires >= w.day)
  feedSoil(w)
  canopy(w, random)
  for (const bed of w.beds) {
    const p = bed.plant
    if (!p) continue
    const open = inBloom(p)
    p.stress = clamp((0.3-bed.water)*3 + (0.24-bed.nutrients)*2)
    // Larger heads take longer to develop. Light accelerates the flowering
    // stems while ferns keep unfolding in the shade.
    const g = p.genome
    const rate = g.family === 'Moonveil'
      ? 0.72 + 0.43*bed.light - 0.003*(g.layers*g.petals - 16) - 0.04*(g.blooms-1)
      : 1 - 0.024*(g.fronds-7)
    p.growth += rate * (0.84 + bed.nutrients*0.17 + random()*0.11) * (1-0.44*p.stress)
    if (!open && inBloom(p)) w.events.push('Moonveil opened its petals.')
    if (open && !inBloom(p)) w.events.push('A Moonveil flower is fading.')
  }
  w.beds.forEach((bed, i) => {
    const p = bed.plant
    if (!p) return
    if (inBloom(p) && !p.pollen) {
      const mate = w.beds.find(({ plant: q }, j) => q && i !== j && inBloom(q) && random() < 0.94/(1+distance(i,j)*0.32))?.plant
      if (mate) {
        p.pollen = { genome: mate.genome, id: mate.id }
        w.totals.crosses++
        w.events.push('Pollen passed between two Moonveils.')
      }
    }
    if (!p.released && p.growth >= (flower(p) ? 9.5 : 20)) release(w, p, i, random)
    if (p.growth >= (flower(p) ? 11.4 : 42)) {
      bed.litter += flower(p) ? 0.27 : 0.56
      w.events.push(p.genome.family + ' left a patch of leaf litter.')
      delete bed.plant
      w.totals.deaths++
    }
  })
  w.beds.forEach((bed, i) => {
    if (!bed.plant) germinate(w, bed, i, random)
  })
}

export function advance(world: World, days: number) {
  if (!Number.isSafeInteger(days) || days < 0) throw new RangeError('Expected whole days')
  const copy = structuredClone(world)
  for (let i = 0; i < days; i++) tick(copy)
  return copy
}

export function isWorld(value: unknown): value is World {
  const w = value as World
  const validParents = (ids: number[]) => Array.isArray(ids) && ids.every(Number.isSafeInteger)
  return !!w && w.version === 1 && Number.isSafeInteger(w.seed) &&
    Number.isSafeInteger(w.day) && w.day > 0 && Number.isSafeInteger(w.nextId) &&
    Array.isArray(w.beds) && w.beds.length === sites.length &&
    w.beds.every(b => b && [b.water,b.light,b.nutrients,b.litter].every(Number.isFinite) &&
      (!b.plant || (isGenome(b.plant.genome) && Number.isFinite(b.plant.growth) &&
        Number.isSafeInteger(b.plant.id) && Number.isSafeInteger(b.plant.born) &&
        Number.isFinite(b.plant.stress) && typeof b.plant.released === 'boolean' &&
        validParents(b.plant.parents) && (!b.plant.pollen || (isGenome(b.plant.pollen.genome) &&
          b.plant.pollen.genome.family === b.plant.genome.family && Number.isSafeInteger(b.plant.pollen.id)))))) &&
    Array.isArray(w.bank) && w.bank.every(s => s && isGenome(s.genome) && sites[s.origin] &&
      Number.isFinite(s.ready) && Number.isFinite(s.expires) && validParents(s.parents)) &&
    Array.isArray(w.caps) && w.caps.length === 6 && w.caps.every(Number.isFinite) &&
    Array.isArray(w.globes) && w.globes.length === 8 && w.globes.every(Number.isFinite) &&
    Array.isArray(w.events) && w.events.every(e => typeof e === 'string') && !!w.totals &&
    [w.tree,w.blossom,w.temperature,w.rain].every(Number.isFinite) &&
    [w.totals.births,w.totals.deaths,w.totals.seeds,w.totals.spores,w.totals.crosses,w.totals.flushes].every(Number.isSafeInteger)
}
