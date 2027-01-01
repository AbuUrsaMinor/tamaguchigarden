import * as T from 'three'
import { express, type Program } from './program.ts'
import { forestFloor, mossForms } from './forestFloor.ts'
import { moonveil, silverfrond, type Genome } from './genome.ts'
import { milestones, type Study } from './growth.ts'
import { compoundLeaf, dividedFrond } from './compoundLeaf.ts'
import { bladeStudy } from './bladeStudy.ts'
import { leafNames, leaves, leafReference, type LeafRecipe } from './leafRecipe.ts'
import { leafStudy } from './leafStudy.ts'
import { meadowStudy } from './meadowStudy.ts'
import { daisyColours, daisyShade, meadow } from './meadow.ts'
import { dewcap, secondMoonveil } from './mornings.ts'
import { sapling } from './sapling.ts'
import { specimen } from './specimen.ts'
import { flowerForm, flowerNames, stemForm, stemNames, type Stages } from './organStudies.ts'
import { dewcaps, whispergrass } from './undergrowth.ts'

type Profile = {
  variants: readonly string[]
  stages: Stages
  end: number
  portrait: number
  illustrative?: boolean
}

const colours = Object.keys(daisyColours) as (keyof typeof daisyColours)[]
const habits = [...mossForms].reverse()

export const catalogue = {
  Moonveil: { variants: ['Founder', 'Second bloom'], stages: milestones.Moonveil, end: 72, portrait: 43 },
  Silverfrond: { variants: ['Lace', 'Feathered', 'Broad'], stages: milestones.Silverfrond, end: 72, portrait: 40 },
  'Purple globe': { variants: [], end: 12, portrait: 7,
    stages: [[0, 'Leaves'], [3.6, 'Bud'], [5, 'Opening'], [7, 'Bloom'], [11, 'Seeds']] },
  Daisies: { variants: colours, end: 9.9, portrait: 6,
    stages: [[0, 'Sprout'], [2, 'Bud'], [3, 'Opening'], [5, 'Bloom'], [8, 'Wilt'], [9, 'Seeds']] },
  Sapling: { variants: [], end: 14, portrait: 14,
    stages: [[0, 'Shoot'], [3, 'Leaves'], [6, 'Branches'], [12, 'Buds'], [14, 'Blossom']] },
  Dewcap: { variants: [], end: 4, portrait: 2,
    stages: [[0, 'Pins'], [0.8, 'Stems'], [1.5, 'Caps'], [2.4, 'Mature'], [3, 'Fading']] },
  Velvetmoss: { variants: habits, end: 1, portrait: 1, illustrative: true,
    stages: [[0, 'Patches'], [0.35, 'Shoots'], [0.7, 'Spread'], [1, 'Cover']] },
  Whispergrass: { variants: [], end: 1, portrait: 1, illustrative: true,
    stages: [[0, 'Shoots'], [0.3, 'Blades'], [0.6, 'Stalks'], [1, 'Seeds']] },
  Rosette: { variants: [], end: 1, portrait: 1, illustrative: true,
    stages: [[0, 'Shoot'], [0.25, 'Leaves'], [0.6, 'Spread'], [1, 'Rosette']] },
} as const satisfies Record<string, Profile>
export type StudyName = keyof typeof studies
export type WholePlantName = keyof typeof catalogue
export type PlantName = WholePlantName | StudyName
export const plantNames = Object.keys(catalogue) as WholePlantName[]
const studies = {
  'Leaf study': {
    variants: [...leafNames, 'Moonveil'], end: 1, portrait: 1, illustrative: true,
    stages: [[0, 'Shoot'], [0.2, 'Extend'], [0.4, 'Unfold'], [0.74, 'Settle'], [1, 'Mature']],
  },
  'Stem study': {
    variants: stemNames, end: 1, portrait: 1, illustrative: true,
    stages: [[0, 'Shoot'], [0.25, 'Early'], [0.5, 'Halfway'], [0.75, 'Late'], [1, 'Mature']],
  },
  'Flower study': {
    variants: flowerNames, end: 1, portrait: 1, illustrative: true,
    stages: [[0, 'Bud'], [0.45, 'Opening'], [1, 'Bloom']],
  },
} satisfies Record<string, Profile>
export const isStudy = (name: PlantName): name is StudyName => name in studies
export function profile(name: PlantName, variant = 0): Profile {
  if (!isStudy(name)) return catalogue[name]
  const study = studies[name]
  const stages = name === 'Flower study' ? flowerForm(variant)?.stages
    : name === 'Stem study' ? stemForm(variant)?.stages : undefined
  return stages ? { ...study, stages } : study
}

export function startingGenome(name: 'Moonveil' | 'Silverfrond', variant: number): Genome {
  if (name === 'Moonveil') return variant ? secondMoonveil : moonveil
  return { ...silverfrond, division: 2 - variant }
}

function daisyPigment(variant: number, program?: Program) {
  const base = daisyColours[colours[variant]]
  const hue = daisyShade(program)
  return hue ? new T.Color(base).offsetHSL(hue, 0, 0).getHex() : base
}

// The gallery samples isolated representatives. Only the two laboratory
// families use thirst. None of these clocks advance a saved world.
export function exhibit(name: PlantName, variant: number, veins: T.Texture, light: T.IUniform<number>, clock: Study, program?: Program, edited?: Genome, parentVariant = 0) {
  if (name === 'Flower study') {
    const form = flowerForm(variant)
    const species = form.name === 'Daisy' ? 'Daisies' : form.name
    const pigment = species === 'Daisies' ? daisyPigment(parentVariant, program) : undefined
    const { head, seek } = form.grow(express(species, program), pigment)
    // Centre the cup on the rotation axis and fill the studio lighting area.
    head.scale.setScalar(form.scale)
    if (form.hangs) head.rotation.set(0, 0.38, Math.PI, 'YXZ')
    head.position.y = (form.hangs ? 1 : -1) * form.centre * head.scale.y
    clock.seek = seek
    return head
  }
  if (name === 'Leaf study') {
    if (variant === leafReference) return leafStudy(veins, light, clock)
    const recipe: LeafRecipe = leaves[leafNames[variant]]
    const grow = recipe.coiled ? dividedFrond : recipe.division ? compoundLeaf : bladeStudy
    return grow(recipe, veins, light, clock)
  }
  if (name === 'Stem study') {
    const stem = stemForm(variant)
    return stem.grow(veins, light, clock, express(stem.name, program))
  }
  if (name === 'Moonveil' || name === 'Silverfrond') {
    const genome = edited?.family === name ? edited : startingGenome(name, variant)
    return specimen(genome, veins, light, clock, program)
  }
  if (name === 'Daisies') return meadowStudy(clock, daisyPigment(variant, program), false, program)
  if (name === 'Purple globe') return meadowStudy(clock, undefined, false, program)
  if (name === 'Sapling') {
    const { tree, seek } = sapling(program)
    tree.position.set(-0.15, -1.72, 0)
    clock.seek = day => seek(day / 14)
    return tree
  }
  if (name === 'Dewcap') {
    const steps: ((pose: ReturnType<typeof dewcap>) => void)[] = []
    const cluster = dewcaps(steps, true, program)
    cluster.scale.setScalar(3.1)
    cluster.position.set(-2.39, -1.72, -4.1)
    clock.seek = day => steps.forEach((step, i) => step(dewcap(day + 0.18 - i * 0.36)))
    return cluster
  }
  if (name === 'Velvetmoss') {
    const { group, setMoss, growMoss } = forestFloor(true, program)
    setMoss(habits[variant])
    group.scale.setScalar(1.72)
    group.position.set(0.84, 1.48, -1.72)
    clock.seek = growMoss()
    return group
  }
  if (name === 'Whispergrass') {
    const { grass, seek } = whispergrass(true, program)
    grass.scale.set(1.45, 1.66, 1.45)
    for (const part of grass.children) {
      part.position.set(part.position.x - 1.28, 0, part.position.z - 0.43)
    }
    grass.position.y = -1.72
    clock.seek = age => seek(0.16 + age*0.84)
    return grass
  }
  const steps: ((day: number, ages?: number[]) => void)[] = []
  const group = meadow(steps, name, undefined, { Rosette: program })
  group.position.y = -1.72
  group.scale.setScalar(1.25)
  clock.seek = day => steps.forEach(step => step(day))
  return group
}
