import * as T from 'three'
import type { Programs } from './program.ts'
import { moonveil, silverfrond, type Genome } from './genome.ts'
import { plantBorder } from './borderPlants.ts'
import { ground } from './forestFloor.ts'
import { morningAt, secondMoonveil, type Morning } from './mornings.ts'
import { seasonAt, type Planting } from './gardenStudy.ts'
import { specimen } from './specimen.ts'
import { dewcaps } from './undergrowth.ts'
import { meadow } from './meadow.ts'
import { sapling } from './sapling.ts'
import type { Study } from './growth.ts'

// Both timelines use the same anchored plants. Only the lab has a seeded planting.
export function fortnight(veins: T.Texture, light: T.IUniform<number>, plot?: Planting, programs: Programs = {}) {
  const group = new T.Group()
  function plant(genome: Genome, x: number, z: number, scale: number) {
    const clock: Study = { seek: () => {} }
    const body = specimen(genome, veins, light, clock, programs[genome.family])
    body.scale.multiplyScalar(scale)
    body.position.set(x, ground(x, z) + 1.72*body.scale.y - 0.04, z)
    group.add(body)
    return { body, clock }
  }
  const offset = plot?.offset ?? 0
  const first = plant(plot?.first ?? moonveil, 0.64 + offset, -0.94, 0.75)
  const rootHeight = 1.72 * first.body.scale.y
  const root = first.body.position.clone()
  root.y -= rootHeight
  const next = plant(plot?.second ?? secondMoonveil, 0.38 - offset, -0.26, 0.64)
  const fern = plant(plot?.fern ?? silverfrond, -0.89 + offset, 0, 0.86)
  const caps: ((cap: Morning['caps'][number]) => void)[] = []
  const tree = sapling(programs.Sapling)
  // The border has a shady end. Its second crown starts later and has
  // less divided blades so its outline stays distinct against the bark.
  const bank = plot?.fern.family === 'Silverfrond' && plant({ ...plot.fern, division: 1, fronds: 6 }, -4.01 + offset, -0.02, 0.95)
  if (plot) {
    tree.tree.scale.setScalar(0.86)
    tree.tree.position.set(4.29, ground(4.29, -1.97) - 0.06, -1.97)
  }
  const meadowSteps: ((day: number, ages?: number[]) => void)[] = []
  group.add(tree.tree, dewcaps(caps, false, programs.Dewcap), meadow(meadowSteps, undefined, plot, programs))
  const border = plot && plantBorder(veins, light, programs, plot)
  if (border) group.add(border.group)
  function seek(day: number) {
    const state = plot ? seasonAt(day, plot) : morningAt(day)
    first.body.visible = state.standing
    if (plot) {
      // The dry stalk falls away from the next shoot, pivoting at the soil.
      const tilt = -1.86 * T.MathUtils.smoothstep(state.morning, 76, 86)
      first.body.rotation.x = tilt
      first.body.position.set(0, rootHeight, 0).applyQuaternion(first.body.quaternion).add(root)
    }
    if (state.standing) first.clock.seek(state.first, 0)
    next.body.visible = state.second > 0
    if (next.body.visible) next.clock.seek(state.second, 0)
    fern.body.visible = state.fern > 0
    if (fern.body.visible) fern.clock.seek(state.fern, 0)
    if (bank) {
      bank.body.visible = day > 6
      if (bank.body.visible) bank.clock.seek(Math.min(72, (day-6)*1.12), 0)
    }
    border?.seek(state.morning)
    tree.seek(state.tree)
    caps.forEach((step, i) => step(state.caps[i]))
    meadowSteps.forEach(step => step(state.morning))
  }
  return { group, seek }
}
