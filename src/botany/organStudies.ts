import type { Group, IUniform, Texture } from 'three'
import { delicateFlower } from './bell.ts'
import { clematisFlower, clematisStem } from './clematis.ts'
import { daisyFlower } from './daisy.ts'
import { dandelionFlower } from './dandelion.ts'
import { forgetMeNotFlower, posyFlower, tulipFlower } from './flower.ts'
import { dandelionStem, delicateStem, forgetMeNotStem, posyStem, roseStem } from './flowerStems.ts'
import type { Expression, Species } from './program.ts'
import type { Study } from './growth.ts'
import { leaves } from './leafRecipe.ts'
import { lilacFlower, lilacStem } from './lilac.ts'
import { roseFlower } from './rose.ts'
import { fernCrown, grassStem, runnerStem, tulipStem } from './stemForms.ts'
import { stemLeaves, stems } from './stemRecipe.ts'
import { stemStudy } from './stemStudy.ts'

export type Stages = readonly (readonly [number, string])[]

type FlowerForm = {
  name: Species | 'Daisy'
  grow: (form: Expression, pigment?: number) => { head: Group, seek: Study['seek'] }
  centre: number
  scale: number
  hangs?: boolean
  tilt?: number
  stages?: Stages
}

const flowers: readonly FlowerForm[] = [
  { name: 'Tulip', grow: form => tulipFlower(form), centre: 0.42, scale: 3 },
  { name: 'Delicate', grow: delicateFlower, centre: 0.44, scale: 3, hangs: true },
  { name: 'Posy', grow: form => posyFlower(form), centre: 0.24, scale: 1.8 },
  { name: 'Forget-me-not', grow: form => forgetMeNotFlower(undefined, form), centre: 0.24, scale: 1.8 },
  { name: 'Daisy', grow: daisyFlower, centre: 0.12, scale: 2.07 },
  { name: 'Rose', grow: form => roseFlower(undefined, form), centre: 0.15, scale: 2.15, tilt: 0.55,
    stages: [[0, 'Bud'], [0.22, 'Reveal'], [0.45, 'Opening'], [1, 'Bloom']] },
  { name: 'Lilac', grow: lilacFlower, centre: 0.76, scale: 2.25, tilt: 0.82 },
  { name: 'Clematis', grow: form => clematisFlower(undefined, form), centre: 0.26, scale: 1.76, tilt: 1.02 },
  { name: 'Dandelion', grow: form => dandelionFlower(undefined, form), centre: 0.18, scale: 1.82, tilt: 0.72,
    stages: [[0, 'Bud'], [0.2, 'Opening'], [0.4, 'Bloom'], [0.65, 'Closed'], [1, 'Seeds']] },
]

type StemForm = {
  name: Species
  grow: (veins: Texture, light: IUniform<number>, clock: Study, form: Expression) => Group
  chooseLeaf?: boolean
  wideBase?: boolean
  stages?: Stages
}

const lateBloom: Stages = [[0, 'Shoot'], [0.4, 'Leaves'], [0.8, 'Bud'], [0.89, 'Opening'], [1, 'Bloom']]

const stemForms: readonly StemForm[] = [
  ...Object.entries(stems).map(([name, recipe]): StemForm => ({
    name: name as Species,
    chooseLeaf: true,
    grow: (veins, light, clock, form) => {
      const stem = { ...recipe, nodes: form.count, spread: recipe.spread + 30*form.spread }
      return stemStudy(stem, leaves[stemLeaves[0]], veins, light, clock, undefined, form)
    },
  })),
  { name: 'Grass', grow: grassStem },
  { name: 'Runner', grow: runnerStem, wideBase: true },
  { name: 'Tulip', grow: tulipStem, stages: lateBloom },
  { name: 'Rose', grow: roseStem,
    stages: [[0, 'Shoot'], [0.48, 'Leaves'], [0.75, 'Buds'], [0.85, 'Opening'], [1, 'Bloom']] },
  { name: 'Fern', grow: fernCrown },
  { name: 'Delicate', grow: delicateStem, stages: lateBloom },
  { name: 'Posy', grow: posyStem,
    stages: [[0, 'Shoot'], [0.19, 'Stalks'], [0.36, 'Buds'], [0.71, 'Opening'], [1, 'Bloom']] },
  { name: 'Forget-me-not', grow: forgetMeNotStem,
    stages: [[0, 'Shoot'], [0.28, 'Leaves'], [0.54, 'Buds'], [0.76, 'Opening'], [1, 'Bloom']] },
  { name: 'Lilac', grow: lilacStem,
    stages: [[0, 'Shoot'], [0.38, 'Leaves'], [0.67, 'Buds'], [0.81, 'Opening'], [1, 'Bloom']] },
  { name: 'Clematis', grow: clematisStem,
    stages: [[0, 'Shoot'], [0.42, 'Climb'], [0.72, 'Buds'], [0.85, 'Opening'], [1, 'Bloom']] },
  { name: 'Dandelion', grow: dandelionStem,
    stages: [[0, 'Shoot'], [0.2, 'Leaves'], [0.4, 'Bud'], [0.64, 'Bloom'], [0.79, 'Closed'], [1, 'Seeds']] },
]

export const flowerNames = flowers.map(form => form.name)
export const stemNames = stemForms.map(form => form.name)
export const flowerForm = (variant: number) => flowers[variant]
export const stemForm = (variant: number) => stemForms[variant]
