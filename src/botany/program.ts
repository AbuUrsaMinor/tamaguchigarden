import { randomSequence, type Flower } from './genome.ts'

// A branch describes proportions in the donor's own units. Each host supplies
// a safe number of sockets and a local frame for its repeated organ.
type Edge = { op: 'scallop', lobes: number, bite: number }
type Blade = { op: 'shape', breadth: number, reach: number, edge: Edge, child?: Blade }
// A flowering host reads these as shoot instructions. Donors such as
// ferns supply their own arrangement, dissection and palette.
type Foliage = {
  leaves: number, rise: number, turn: number, cut: number, span: number, width: number
}
export type Recessive = 'ivory' | 'broad' | 'narrow' | 'compact'
type Repeat = {
  op: 'repeat', foliage: Foliage, blooms: number, hue: number, recessive?: Recessive,
  density: number, opening: number, shape: Blade
}
export type Axis = { op: 'grow', spread: number, lift: number, repeat: Repeat }
export type Program = {
  version: 2
  species: Species
  generation: number
  seed: number
  axis: Axis
  // Only a two-parent cross has a recorded pair of inherited instructions.
  alleles?: [Axis, Axis]
}
export type Programs = Partial<Record<Species, Program>>
export type Slot = 'repeat' | 'shape' | 'edge' | 'branch' | 'foliage'

type Recipe = {
  foliage: Foliage
  blooms: number
  hue: number
  organ: string
  count: number
  limit: number
  breadth: number
  reach: number
  lobes: number
  bite: number
  spread: number
  lift: number
  opening: number
  seed: number
}

function recipe(data: Recipe) {
  const { foliage, blooms, hue, organ, count, limit, breadth, reach, lobes, bite, spread, lift, opening, seed } = data
  const edge: Edge = { op: 'scallop', lobes, bite }
  const shape: Blade = { op: 'shape', breadth, reach, edge }
  const repeat: Repeat = { op: 'repeat', foliage, blooms, hue, density: 100 * count / limit, opening, shape }
  return { organ, count, limit, spread, lift, seed, repeat }
}

export const recipes = {
  Moonveil: recipe({ foliage: { leaves: 6, rise: 14, turn: 90, cut: 18, span: 100, width: 75 },
    blooms: 1, hue: 186, organ: 'Petals', count: 8, limit: 13, breadth: 98,
    reach: 105, lobes: 3, bite: 5, spread: 65, lift: 50, opening: 82, seed: 319 }),
  Silverfrond: recipe({ foliage: { leaves: 10, rise: 32, turn: 28, cut: 98, span: 145, width: 96 },
    blooms: 1, hue: 149, organ: 'Leaflet pairs', count: 18, limit: 23, breadth: 72,
    reach: 78, lobes: 6, bite: 24, spread: 66, lift: 62, opening: 27, seed: 997 }),
  'Purple globe': recipe({ foliage: { leaves: 8, rise: 52, turn: 138, cut: 3, span: 121, width: 39 },
    blooms: 3, hue: 282, organ: 'Florets', count: 232, limit: 320, breadth: 84,
    reach: 72, lobes: 6, bite: 10, spread: 70, lift: 85, opening: 36, seed: 617 }),
  Daisies: recipe({ foliage: { leaves: 4, rise: -28, turn: 115, cut: 53, span: 92, width: 91 },
    blooms: 3, hue: 36, organ: 'Rays', count: 26, limit: 42, breadth: 58,
    reach: 116, lobes: 2, bite: 4, spread: 88, lift: 34, opening: 63, seed: 2199 }),
  Sapling: recipe({ foliage: { leaves: 8, rise: 21, turn: 138, cut: 6, span: 111, width: 86 },
    blooms: 3, hue: 326, organ: 'Branches', count: 7, limit: 9, breadth: 87,
    reach: 96, lobes: 4, bite: 6, spread: 79, lift: 58, opening: 54, seed: 331 }),
  Dewcap: recipe({ foliage: { leaves: 4, rise: -12, turn: 56, cut: 22, span: 87, width: 100 },
    blooms: 2, hue: 12, organ: 'Gills', count: 36, limit: 64, breadth: 128,
    reach: 62, lobes: 3, bite: 12, spread: 38, lift: 63, opening: 76, seed: 512 }),
  Velvetmoss: recipe({ foliage: { leaves: 10, rise: 4, turn: 115, cut: 40, span: 77, width: 60 },
    blooms: 2, hue: 82, organ: 'Shoots', count: 7, limit: 12, breadth: 66,
    reach: 56, lobes: 2, bite: 15, spread: 54, lift: 43, opening: 25, seed: 504 }),
  Whispergrass: recipe({ foliage: { leaves: 8, rise: 55, turn: 31, cut: 0, span: 139, width: 24 },
    blooms: 2, hue: 54, organ: 'Blades', count: 57, limit: 84, breadth: 42,
    reach: 132, lobes: 5, bite: 3, spread: 81, lift: 80, opening: 59, seed: 430 }),
  Rosette: recipe({ foliage: { leaves: 10, rise: -24, turn: 138, cut: 8, span: 120, width: 54 },
    blooms: 1, hue: 98, organ: 'Leaves', count: 11, limit: 18, breadth: 65,
    reach: 103, lobes: 1, bite: 8, spread: 72, lift: 52, opening: 45, seed: 127 }),
  Soft: recipe({ foliage: { leaves: 6, rise: 20, turn: 145, cut: 4, span: 114, width: 84 },
    blooms: 1, hue: 113, organ: 'Nodes', count: 6, limit: 10, breadth: 89,
    reach: 101, lobes: 2, bite: 4, spread: 40, lift: 47, opening: 45, seed: 787 }),
  Woody: recipe({ foliage: { leaves: 8, rise: 27, turn: 135, cut: 9, span: 92, width: 76 },
    blooms: 1, hue: 102, organ: 'Nodes', count: 7, limit: 10, breadth: 81,
    reach: 94, lobes: 4, bite: 8, spread: 74, lift: 58, opening: 37, seed: 727 }),
  Twining: recipe({ foliage: { leaves: 10, rise: 30, turn: 138, cut: 20, span: 98, width: 68 },
    blooms: 1, hue: 109, organ: 'Nodes', count: 9, limit: 12, breadth: 72,
    reach: 109, lobes: 3, bite: 7, spread: 75, lift: 69, opening: 32, seed: 347 }),
  Shrub: recipe({ foliage: { leaves: 6, rise: 21, turn: 132, cut: 7, span: 103, width: 87 },
    blooms: 1, hue: 101, organ: 'Nodes', count: 5, limit: 8, breadth: 96,
    reach: 98, lobes: 4, bite: 5, spread: 59, lift: 53, opening: 43, seed: 521 }),
  Grass: recipe({ foliage: { leaves: 4, rise: 48, turn: 150, cut: 1, span: 141, width: 25 },
    blooms: 1, hue: 98, organ: 'Shoots', count: 5, limit: 8, breadth: 37,
    reach: 132, lobes: 1, bite: 3, spread: 37, lift: 73, opening: 30, seed: 941 }),
  Runner: recipe({ foliage: { leaves: 6, rise: -14, turn: 137, cut: 19, span: 80, width: 98 },
    blooms: 1, hue: 97, organ: 'Fans', count: 3, limit: 5, breadth: 128,
    reach: 81, lobes: 7, bite: 10, spread: 78, lift: 42, opening: 33, seed: 439 }),
  Fern: recipe({ foliage: { leaves: 10, rise: 24, turn: 32, cut: 96, span: 139, width: 92 },
    blooms: 1, hue: 116, organ: 'Leaflet pairs', count: 15, limit: 22, breadth: 77,
    reach: 91, lobes: 7, bite: 29, spread: 69, lift: 51, opening: 26, seed: 647 }),
  Tulip: recipe({ foliage: { leaves: 4, rise: 50, turn: 149, cut: 2, span: 124, width: 44 },
    blooms: 1, hue: 346, organ: 'Tepals', count: 6, limit: 10, breadth: 107,
    reach: 130, lobes: 1, bite: 4, spread: 32, lift: 86, opening: 67, seed: 211 }),
  Rose: recipe({ foliage: { leaves: 8, rise: 26, turn: 137, cut: 39, span: 99, width: 69 },
    blooms: 3, hue: 342, organ: 'Petals', count: 32, limit: 48, breadth: 132,
    reach: 94, lobes: 3, bite: 6, spread: 67, lift: 61, opening: 72, seed: 709 }),
  Delicate: recipe({ foliage: { leaves: 6, rise: -14, turn: 137, cut: 9, span: 86, width: 95 },
    blooms: 1, hue: 246, organ: 'Lobes', count: 5, limit: 8, breadth: 74,
    reach: 118, lobes: 5, bite: 19, spread: 53, lift: 39, opening: 69, seed: 569 }),
  Posy: recipe({ foliage: { leaves: 6, rise: -20, turn: 138, cut: 5, span: 89, width: 84 },
    blooms: 3, hue: 15, organ: 'Petals', count: 5, limit: 8, breadth: 113,
    reach: 86, lobes: 2, bite: 11, spread: 89, lift: 41, opening: 62, seed: 107 }),
  'Forget-me-not': recipe({ foliage: { leaves: 6, rise: 23, turn: 138, cut: 4, span: 98, width: 72 },
    blooms: 3, hue: 222, organ: 'Petals', count: 5, limit: 8, breadth: 117,
    reach: 84, lobes: 2, bite: 12, spread: 84, lift: 49, opening: 53, seed: 419 }),
  Lilac: recipe({ foliage: { leaves: 8, rise: 18, turn: 90, cut: 4, span: 108, width: 97 },
    blooms: 3, hue: 278, organ: 'Lobes', count: 4, limit: 7, breadth: 98,
    reach: 91, lobes: 1, bite: 7, spread: 81, lift: 47, opening: 58, seed: 131 }),
  Clematis: recipe({ foliage: { leaves: 6, rise: 26, turn: 90, cut: 16, span: 104, width: 75 },
    blooms: 3, hue: 326, organ: 'Sepals', count: 8, limit: 12, breadth: 82,
    reach: 121, lobes: 3, bite: 8, spread: 93, lift: 35, opening: 66, seed: 853 }),
  Dandelion: recipe({ foliage: { leaves: 10, rise: -23, turn: 137, cut: 85, span: 130, width: 66 },
    blooms: 1, hue: 49, organ: 'Florets', count: 204, limit: 310, breadth: 49,
    reach: 132, lobes: 5, bite: 15, spread: 85, lift: 38, opening: 61, seed: 673 }),
}
export type Species = keyof typeof recipes

export function founder(species: Species): Program {
  const { seed, spread, lift, repeat } = recipes[species]
  return { version: 2, species, generation: 1, seed, axis: { op: 'grow', spread, lift, repeat: structuredClone(repeat) } }
}

function child(parent: Program, generation = parent.generation) {
  const copy = structuredClone(parent)
  copy.generation = generation + 1
  copy.seed = (Math.imul(parent.seed, 1664525) + 1013904223) >>> 0
  return copy
}

// A cut always includes its descendants. Hosts keep their roots, timing and
// attachment points. Independent copies allow either lineage to evolve next.
export function graft(host: Program, donor: Program, slot: Slot): Program {
  const next = child(host, Math.max(host.generation, donor.generation))
  const source = structuredClone(donor.axis.repeat)
  if (slot === 'repeat') next.axis.repeat = source
  else if (slot === 'foliage') {
    if (host.species !== 'Moonveil') throw new RangeError('This host has no separate foliage slot')
    next.axis.repeat.foliage = source.foliage
  } else if (slot === 'shape') next.axis.repeat.shape = source.shape
  else if (slot === 'edge') next.axis.repeat.shape.edge = source.shape.edge
  else {
    if (depth(source.shape) >= maxDepth) throw new RangeError('Branch too deep for this joint')
    next.axis.repeat.shape.child = source.shape
  }
  return next
}

export const maxDepth = 3
export function depth(shape: Blade): number {
  let levels = 1
  while (shape.child) {
    if (++levels > maxDepth) throw new RangeError('Pattern at its division limit')
    shape = shape.child
  }
  return levels
}

// Repeat the last rule at a finer scale. Each copy can later mutate separately.
export function duplicate(parent: Program): Program {
  const next = child(parent)
  let shape = next.axis.repeat.shape
  if (depth(shape) >= maxDepth) throw new RangeError('Pattern at its division limit')
  while (shape.child) shape = shape.child
  shape.child = { ...shape, edge: { op: 'scallop', lobes: clamp(shape.edge.lobes, 2, 3), bite: Math.max(27, shape.edge.bite) } }
  return next
}

export function mutate(parent: Program, sibling = 0): Program {
  const next = child(parent)
  next.seed = (next.seed + Math.imul(sibling, 2654435761)) >>> 0
  const rand = randomSequence(next.seed)
  function shift(value: number, low: number, high: number) {
    const distance = Math.ceil((high-low) * (0.18 + rand()*0.26))
    const sign = value-distance < low || (value+distance <= high && rand() < 0.5) ? 1 : -1
    return value + sign*distance
  }
  const axis = next.axis
  const repeat = axis.repeat
  let shape = repeat.shape
  const level = Math.floor(rand()*depth(shape))
  for (let i = 0; i < level; i++) shape = shape.child!
  const { edge } = shape
  edge.lobes = shift(edge.lobes, 1, 7)
  edge.bite = shift(edge.bite, 2, 45)
  if (rand() < 0.5) axis.spread = shift(axis.spread, 20, 98)
  else axis.lift = shift(axis.lift, 25, 95)
  if (rand() < 0.5) shape.breadth = shift(shape.breadth, 35, 145)
  else shape.reach = shift(shape.reach, 50, 140)
  repeat.density = shift(repeat.density, 35, 100)
  repeat.opening = shift(repeat.opening, 10, 90)
  const habit = repeat.foliage
  habit.leaves = shift(habit.leaves/2, 2, 5)*2
  habit.rise = shift(habit.rise, -30, 55)
  habit.turn = shift(habit.turn, 25, 150)
  habit.cut = shift(habit.cut, 0, 100)
  repeat.blooms = 1 + (repeat.blooms + Math.floor(2*rand()))%3
  repeat.hue = (repeat.hue + 66 + Math.floor(rand()*228))%360
  habit.span = shift(habit.span, 74, 145)
  habit.width = shift(habit.width, 22, 100)
  return next
}

// Each lobe owns a local coordinate system. Re-evaluate the child on each
// interval, attenuating at each level and stopping below the mesh resolution.
function contour(shape: Blade, t: number, samples: number): number {
  const { edge, child } = shape
  const u = t * edge.lobes
  const wave = Math.sin(Math.PI * u) ** 2
  const detail = child && samples >= 2 * edge.lobes * child.edge.lobes
    ? contour(child, u - Math.floor(u), samples / edge.lobes) * 0.57 : 0
  return wave * edge.bite / 100 + detail
}

// Inside a whorl, every second site carries a shorter daughter organ.
// Repeating the instruction inside each half gives 1, s, t, s*t, ... .
// Keep the original site budget even on a meadow of hundreds of plants.
function rhythm(shape: Blade, index: number): number {
  if (!shape.child) return 1
  const shrink = 0.46 + 0.0016*shape.child.reach + 0.001*shape.child.breadth
  return (index % 2 ? shrink : 1) * rhythm(shape.child, Math.floor(index/2))
}

// Side shoots inherit their own proportions. Their reach and departure
// angle control a real recursive fork on woody stems.
function forks(shape: Blade) {
  const pattern = []
  while (shape.child) {
    shape = shape.child
    pattern.push({
      ratio: 0.39 + shape.reach * 0.002,
      angle: 0.44 + shape.breadth * 0.0042,
    })
  }
  return pattern
}

const clamp = (x: number, low: number, high: number) => Math.min(high, Math.max(low, x))
function minimumCount(species: Species) {
  if (species === 'Moonveil') return 4
  if (species === 'Silverfrond') return 9
  return Math.ceil(recipes[species].limit*0.34)
}

export function express(species: Species, program?: Program, nativeCount = recipes[species].count) {
  if (program && program.species !== species) throw new RangeError('Graft a compatible branch first')
  const base = recipes[species]
  const { repeat, spread, lift } = program?.axis ?? base
  const { shape } = repeat
  const count = nativeCount + Math.round((repeat.density - base.repeat.density) * base.limit / 100)
  const minimum = minimumCount(species)
  const breadth = repeat.recessive === 'broad' ? 1.52 : repeat.recessive === 'narrow' ? 0.56 : 1
  const reach = repeat.recessive === 'compact' ? 0.68 : 1
  const original = base.repeat.shape
  // Warp each organ's release inside its own time window. A late organ
  // cannot appear before its joint, and the mature pose stays fixed.
  const pace = (repeat.opening - base.repeat.opening) / 100
  // Express contour changes relative to the founder's surface so
  // the original portraits and historical variants are exactly reproducible.
  const unchanged = !shape.child && shape.edge.lobes === original.edge.lobes && shape.edge.bite === original.edge.bite
  return {
    ivory: repeat.recessive === 'ivory',
    hue: (repeat.hue - base.repeat.hue)/360,
    foliage: {
      length: (repeat.foliage.span - base.repeat.foliage.span)/200,
      width: (repeat.foliage.width - base.repeat.foliage.width)/155,
      turn: (repeat.foliage.turn - base.repeat.foliage.turn)/180,
      rise: (repeat.foliage.rise - base.repeat.foliage.rise)/120,
      cut: (repeat.foliage.cut - base.repeat.foliage.cut)/200,
    },
    count: clamp(count, minimum, base.limit),
    width: clamp(breadth * shape.breadth / original.breadth, 0.45, 2.2),
    length: clamp(reach * (1 + (shape.reach - original.reach)/180), 0.62, 1.37),
    spread: (spread - base.spread)/100,
    lift: (lift - base.lift)/100,
    open: (progress: number) => progress + pace*progress*(1-progress),
    levels: depth(shape),
    forks: forks(shape),
    size: (i: number) => rhythm(shape, i),
    outline: unchanged ? () => 1 : (t: number, samples: number) =>
      1 + contour(original, t, samples) - contour(shape, t, samples),
  }
}
export type Expression = ReturnType<typeof express>

// Expose the instructions in the host's units. A manual adjustment edits
// the current generation, so grafts and the next mutation inherit the edit.
export function programTraits(plant: Program) {
  const { species, axis: { repeat } } = plant
  const { organ, limit } = recipes[species]
  const { shape } = repeat
  function trait(key: string, label: string, min: number, max: number, value: number,
    write: (target: Repeat, value: number) => void) {
    return { key, spec: [label, min, max, 1] as const, value,
      adjust(next: number) {
        const copy = structuredClone(plant)
        write(copy.axis.repeat, clamp(Math.round(next), min, max))
        return copy
      },
    }
  }
  return [
    trait('count', organ, minimumCount(species), limit, express(species, plant).count,
      (r, n) => { r.density = 100*n/limit }),
    trait('breadth', 'Breadth', 35, 145, shape.breadth, (r, n) => { r.shape.breadth = n }),
    trait('reach', 'Reach', 50, 140, shape.reach, (r, n) => { r.shape.reach = n }),
    trait('lobes', 'Edge lobes', 1, 7, shape.edge.lobes, (r, n) => { r.shape.edge.lobes = n }),
    trait('bite', 'Edge depth', 2, 45, shape.edge.bite, (r, n) => { r.shape.edge.bite = n }),
    trait('pace', 'Opening pace', 10, 90, repeat.opening, (r, n) => { r.opening = n }),
  ]
}

// The saved genome supplies the founder. Apply changes relative to the lab
// reference so the second bloom and seeded garden individuals keep their traits.
export function moonveilPlan(g: Flower, program?: Program) {
  const form = express('Moonveil', program, g.petals)
  const reference = recipes.Moonveil.repeat
  const repeat = program?.axis.repeat ?? reference
  const base = reference.foliage
  const habit = repeat.foliage
  const levels = form.levels
  const native = repeat.blooms === reference.blooms ? g.blooms : repeat.blooms
  // A three-headed parent already has both primary shoots. In that case
  // the first subdivision adds one daughter per shoot, the next adds two.
  const daughters = levels === 3 ? 2 : levels === 2 && native >= 3 ? 1 : 0
  const flower: Flower = {
    ...g, blooms: levels > 1 ? 3 : native, petals: form.count,
    bend: clamp(g.bend + 160*form.spread, -80, 100),
    cup: clamp(g.cup + 100*form.lift, 10, 125),
    leaves: clamp(g.leaves + habit.leaves - base.leaves, 4, 10),
    bladeWidth: clamp(g.bladeWidth + habit.width - base.width, 20, 100),
    rise: clamp(g.rise + habit.rise - base.rise, -35, 55),
    lobes: clamp(g.lobes + habit.cut - base.cut + 28*(levels-1), 0, 100),
    hue: (g.hue + repeat.hue - reference.hue + 360)%360,
  }
  const branching = levels > 1 || repeat.blooms !== reference.blooms
  // Each pair opens soon after its parent. All seven flowers can be
  // inspected together at the usual portrait age.
  const blooms = flower.blooms + 2*daughters
  const delays = branching ? [0, 0.9, 1.4, 2.3, 2.7, 3.2, 3.6].slice(0, blooms) : undefined
  return { flower, form, delays, daughters, turn: habit.turn, span: habit.span / 100 }
}
export type MoonveilPlan = ReturnType<typeof moonveilPlan>
