import { randomSequence } from './genome.ts'
import { founder, recipes, type Axis, type Program, type Recessive, type Species } from './program.ts'

export type PlantFamily = {
  parents: [Program, Program]
  offspring: Program[]
  generation: number
  seed: number
}

// Contrasting parents within the existing Rose recipe. Ivory masks a warm
// pigment that can still pass to coloured descendants.
function cultivar(seed: number, petals: number, hue: number, breadth: number, reach: number,
  lift: number, opening: number, ivory = false) {
  const parent = founder('Rose')
  parent.seed = seed
  parent.axis.lift = lift
  const { repeat } = parent.axis
  repeat.density = 100*petals/recipes.Rose.limit
  repeat.hue = hue
  repeat.recessive = ivory ? 'ivory' : undefined
  repeat.opening = opening
  repeat.shape.breadth = breadth
  repeat.shape.reach = reach
  repeat.shape.edge = { op: 'scallop', lobes: 5, bite: ivory ? 19 : 10 }
  repeat.foliage.width = ivory ? 43 : 91
  repeat.foliage.rise = ivory ? 45 : 5
  repeat.foliage.cut = ivory ? 68 : 24
  return parent
}

const roseParents = {
  Ivory: cultivar(1706, 24, 28, 91, 128, 32, 34, true),
  Apricot: cultivar(433, 43, 26, 119, 72, 81, 52),
  Plum: cultivar(1123, 19, 289, 88, 110, 42, 79),
}

// The first mate carries a visible recessive form. The other two give
// contrasting spreading and upright habits. Counts use the host's organs.
type Mate = [name: string, count: number, hueShift: number]
type Crosses = [trait: Recessive, first: Mate, spreading: Mate, upright: Mate]
const crosses: Record<Exclude<Species, 'Rose'>, Crosses> = {
  Moonveil: ['narrow', ['Star', 12, 72], ['Blush', 6, 148], ['Frost', 10, 28]],
  Silverfrond: ['broad', ['Fan', 12, 0], ['Lace', 22, 0], ['Plume', 15, 0]],
  'Purple globe': ['compact', ['Button', 158, 53], ['Mist', 296, -69], ['Wine', 204, 65]],
  Daisies: ['narrow', ['Quill', 36, 54], ['Sunset', 19, -31], ['Lilac', 31, -124]],
  Sapling: ['compact', ['Dwarf', 5, 0], ['Canopy', 9, 0], ['Spire', 6, 0]],
  Dewcap: ['compact', ['Bell', 49, 0], ['Parasol', 28, 0], ['Bonnet', 57, 0]],
  Velvetmoss: ['broad', ['Velvet', 10, 0], ['Mat', 6, 0], ['Tuft', 9, 0]],
  Whispergrass: ['broad', ['Ribbon', 41, 0], ['Drift', 74, 0], ['Reed', 49, 0]],
  Rosette: ['broad', ['Spoon', 8, 0], ['Wheel', 16, 0], ['Lance', 12, 0]],
  Soft: ['narrow', ['Slim', 8, 0], ['Bower', 5, 0], ['Spike', 9, 0]],
  Woody: ['broad', ['Round', 5, 0], ['Arbour', 9, 0], ['Wand', 6, 0]],
  Shrub: ['narrow', ['Fine', 7, 0], ['Thicket', 6, 0], ['Hedge', 4, 0]],
  Twining: ['narrow', ['Thread', 7, 0], ['Drape', 11, 0], ['Twist', 8, 0]],
  Grass: ['broad', ['Blade', 7, 0], ['Meadow', 4, 0], ['Rush', 6, 0]],
  Runner: ['narrow', ['Fine', 5, 0], ['Creep', 4, 0], ['Crown', 2, 0]],
  Fern: ['narrow', ['Lace', 20, 0], ['Fan', 11, 0], ['Plume', 17, 0]],
  Tulip: ['narrow', ['Lily', 8, -54], ['Honey', 5, 54], ['Plum', 9, -92]],
  Delicate: ['broad', ['Flare', 7, 82], ['Sky', 4, -43], ['Blush', 6, 122]],
  Posy: ['narrow', ['Star', 7, -58], ['Peach', 4, -24], ['Iris', 6, -112]],
  'Forget-me-not': ['narrow', ['Star', 7, 79], ['Sky', 4, -36], ['Pink', 6, 124]],
  Lilac: ['broad', ['Round', 6, 62], ['Blue', 3, -58], ['Rose', 5, 87]],
  Clematis: ['narrow', ['Star', 11, -67], ['Coral', 6, 54], ['Lake', 9, -101]],
  Dandelion: ['compact', ['Button', 153, -27], ['Flame', 282, -56], ['Lemon', 233, 19]],
}

export function mates(species: Species): Record<string, Program> {
  if (species === 'Rose') return roseParents
  const [trait, ...options] = crosses[species]
  return Object.fromEntries(options.map(([name, count, shift], i) => {
    const parent = founder(species)
    parent.seed += [1013, 2026, 3041][i]
    const { axis } = parent
    const { repeat } = axis
    const { shape, foliage } = repeat
    repeat.density = 100*count/recipes[species].limit
    repeat.hue = (repeat.hue + shift + 360)%360
    repeat.opening = [39, 73, 24][i]
    if (i === 0) repeat.recessive = trait
    axis.lift = [48, 34, 84][i]
    axis.spread = [56, 85, 36][i]
    shape.breadth = Math.max(35, Math.min(145, Math.round(shape.breadth * [1, 1.38, 0.65][i])))
    shape.reach = [104, 85, 124][i]
    shape.edge.lobes = [4, 3, 2][i]
    shape.edge.bite = Math.min(35, shape.edge.bite + [6, 3, 1][i])
    foliage.span = [96, 114, 132][i]
    foliage.width = [70, 88, 47][i]
    foliage.rise = [24, -4, 43][i]
    foliage.cut = [57, 23, 12][i]
    if (species === 'Moonveil') {
      repeat.blooms = [3, 1, 2][i]
      foliage.leaves = [8, 10, 4][i]
    }
    return [name, parent]
  }))
}

const mean = (a: number, b: number) => (a + b)/2
const hue = (a: number, b: number) => (a + ((b-a+540)%360-180)/2 + 360)%360

// Quantitative traits blend. For the rim and any recursive sub-branch
// keep the complete instruction with the more pronounced edge.
function combine(a: Axis, b: Axis): Axis {
  const l = a.repeat, r = b.repeat
  const repeat = structuredClone(l.shape.edge.bite >= r.shape.edge.bite ? l : r)
  repeat.recessive = l.recessive === r.recessive ? l.recessive : undefined
  repeat.blooms = Math.round(mean(l.blooms, r.blooms))
  repeat.hue = hue(l.hue, r.hue)
  repeat.density = mean(l.density, r.density)
  repeat.opening = Math.round(mean(l.opening, r.opening))
  repeat.shape.breadth = Math.round(mean(l.shape.breadth, r.shape.breadth))
  repeat.shape.reach = Math.round(mean(l.shape.reach, r.shape.reach))
  for (const key of Object.keys(repeat.foliage) as (keyof typeof repeat.foliage)[]) {
    repeat.foliage[key] = Math.round(mean(l.foliage[key], r.foliage[key]))
  }
  return { op: 'grow', spread: mean(a.spread, b.spread), lift: mean(a.lift, b.lift), repeat }
}

// Stock and edited plants start with a small range around the visible
// value. No extra variation is invented when crossing descendants.
function initialCopies(axis: Axis): [Axis, Axis] {
  function copy(side: number) {
    const result = structuredClone(axis)
    function vary(value: number, amount: number, low: number, high: number) {
      return value + side*Math.max(0, Math.min(amount, value-low, high-value))
    }
    const { repeat } = result
    repeat.hue = (repeat.hue + side*29 + 360)%360
    repeat.density = vary(repeat.density, 17, 35, 100)
    repeat.opening = vary(repeat.opening, 17, 10, 90)
    repeat.shape.breadth = vary(repeat.shape.breadth, 20, 35, 145)
    repeat.shape.reach = vary(repeat.shape.reach, 22, 50, 140)
    repeat.foliage.span = vary(repeat.foliage.span, 22, 74, 145)
    repeat.foliage.width = vary(repeat.foliage.width, 22, 22, 100)
    result.lift = vary(result.lift, 20, 25, 95)
    result.spread = vary(result.spread, 22, 20, 98)
    return result
  }
  return [copy(-1), copy(1)]
}

function gamete(parent: Program, random: () => number) {
  const { axis, alleles } = parent
  const pair = alleles ?? initialCopies(axis)
  const before = alleles ? combine(...alleles) : axis
  // When a gardener edits a descendant, keep the change at that locus
  // while unrelated traits still segregate from the original pair.
  function take<T>(read: (copy: Axis) => T): T {
    const inherited = read(pair[random() < 0.5 ? 0 : 1])
    const current = read(axis)
    return current === read(before) ? inherited : current
  }
  const result = structuredClone(axis)
  result.lift = take(g => g.lift)
  result.spread = take(g => g.spread)
  const { repeat } = result
  if (parent.species === 'Moonveil') repeat.blooms = take(g => g.repeat.blooms)
  repeat.recessive = take(g => g.repeat.recessive)
  repeat.hue = take(g => g.repeat.hue)
  repeat.opening = take(g => g.repeat.opening)
  repeat.density = take(g => g.repeat.density)
  repeat.shape.breadth = take(g => g.repeat.shape.breadth)
  repeat.shape.reach = take(g => g.repeat.shape.reach)
  const rim = (g: Axis) => [g.repeat.shape.edge, g.repeat.shape.child] as const
  if (JSON.stringify(rim(axis)) === JSON.stringify(rim(before))) {
    const [edge, child] = structuredClone(rim(pair[random() < 0.5 ? 0 : 1]))
    repeat.shape.edge = edge
    repeat.shape.child = child
  }
  for (const key of Object.keys(repeat.foliage) as (keyof typeof repeat.foliage)[]) {
    repeat.foliage[key] = take(g => g.repeat.foliage[key])
  }
  return result
}

export function crossPlants(left: Program, right: Program, seed: number, generation = 1): PlantFamily {
  if (left === right || left.species !== right.species) {
    throw new RangeError('Choose two distinct parents of the same species')
  }
  const random = randomSequence(seed)
  const offspring = Array.from({ length: 4 }, (): Program => {
    const alleles: [Axis, Axis] = [gamete(left, random), gamete(right, random)]
    return { version: 2, species: left.species, generation: Math.max(left.generation, right.generation) + 1,
      seed: Math.floor(random()*2**32), axis: combine(...alleles), alleles }
  })
  return { parents: [left, right], offspring, generation, seed }
}

export function nextFamily(family: PlantFamily, first: number, second: number) {
  const i = Math.min(first, second), j = Math.max(first, second)
  if (i === j || !family.offspring[i] || !family.offspring[j]) throw new RangeError('Choose two siblings')
  const seed = (Math.imul(family.seed, 1664525) + 1013904223 + i*4 + j) >>> 0
  return crossPlants(family.offspring[i], family.offspring[j], seed, family.generation+1)
}

export function firstFamily(parent: Program, donor: string) {
  const other = mates(parent.species)[donor]
  if (!other) throw new RangeError('Unknown breeding parent')
  return crossPlants(parent, other, (Math.imul(parent.seed, 31) + other.seed) >>> 0)
}

export function traitName(trait: Recessive) {
  return trait === 'ivory' ? trait : trait + ' form'
}

export function inheritedTrait(plant: Program) {
  const visible = plant.axis.repeat.recessive
  const hidden = plant.alleles?.find(g => g.repeat.recessive)?.repeat.recessive
  if (visible) return visible[0].toUpperCase() + traitName(visible).slice(1)
  if (hidden) return 'Carries ' + traitName(hidden)
  return plant.species === 'Rose' ? 'Coloured' : 'Standard'
}
