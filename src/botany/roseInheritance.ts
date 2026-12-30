import { randomSequence } from './genome.ts'
import { founder, recipes, type Axis, type Program } from './program.ts'

export type RoseFamily = {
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
  repeat.ivory = ivory
  repeat.opening = opening
  repeat.shape.breadth = breadth
  repeat.shape.reach = reach
  repeat.shape.edge = { op: 'scallop', lobes: 5, bite: ivory ? 19 : 10 }
  repeat.foliage.width = ivory ? 43 : 91
  repeat.foliage.rise = ivory ? 45 : 5
  repeat.foliage.cut = ivory ? 68 : 24
  return parent
}

export const pollenParents = {
  Ivory: cultivar(1706, 24, 28, 91, 128, 32, 34, true),
  Apricot: cultivar(433, 43, 26, 119, 72, 81, 52),
  Plum: cultivar(1123, 19, 289, 88, 110, 42, 79),
}

const mean = (a: number, b: number) => (a + b)/2
const hue = (a: number, b: number) => (a + ((b-a+540)%360-180)/2 + 360)%360

// Quantitative traits blend. For the rim and any recursive sub-branch
// keep the complete instruction with the more pronounced edge.
function combine(a: Axis, b: Axis): Axis {
  const l = a.repeat, r = b.repeat
  const repeat = structuredClone(l.shape.edge.bite >= r.shape.edge.bite ? l : r)
  repeat.ivory = !!l.ivory && !!r.ivory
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

// Stock and edited roses start with a small range around the visible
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

function pollen(parent: Program, random: () => number) {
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
  repeat.ivory = take(g => g.repeat.ivory)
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

export function crossRoses(left: Program, right: Program, seed: number, generation = 1): RoseFamily {
  if (left === right || left.species !== 'Rose' || right.species !== 'Rose') {
    throw new RangeError('Choose two different roses')
  }
  const random = randomSequence(seed)
  const offspring = Array.from({ length: 4 }, (): Program => {
    const alleles: [Axis, Axis] = [pollen(left, random), pollen(right, random)]
    return { version: 2, species: 'Rose', generation: Math.max(left.generation, right.generation) + 1,
      seed: Math.floor(random()*2**32), axis: combine(...alleles), alleles }
  })
  return { parents: [left, right], offspring, generation, seed }
}

export function firstRoses(rose: Program, donor: keyof typeof pollenParents) {
  const other = pollenParents[donor]
  return crossRoses(rose, other, (Math.imul(rose.seed, 31) + other.seed) >>> 0)
}

export function nextRoses(family: RoseFamily, first: number, second: number) {
  const i = Math.min(first, second), j = Math.max(first, second)
  if (i === j || !family.offspring[i] || !family.offspring[j]) throw new RangeError('Choose two siblings')
  const seed = (Math.imul(family.seed, 1664525) + 1013904223 + i*4 + j) >>> 0
  return crossRoses(family.offspring[i], family.offspring[j], seed, family.generation+1)
}

export function rosePigment(rose: Program) {
  if (rose.axis.repeat.ivory) return 'Ivory'
  return rose.alleles?.some(parent => parent.repeat.ivory) ? 'Carries ivory' : 'Coloured'
}
