import * as T from 'three'
import { moonveil, silverfrond, type Genome } from './genome.ts'
import { ground } from './forestFloor.ts'
import { morningAt, secondMoonveil, type Morning } from './mornings.ts'
import { specimen } from './specimen.ts'
import { dewcaps } from './undergrowth.ts'
import { meadow } from './meadow.ts'
import { sapling } from './sapling.ts'
import type { Study } from './growth.ts'

// Build each plant once. Seeking updates the organs in place and never writes
// to the collection or to the regular Garden's two comparison poses.
export function fortnight(veins: T.Texture, light: T.IUniform<number>) {
  const group = new T.Group()
  function plant(genome: Genome, x: number, z: number, scale: number) {
    const clock: Study = { seek: () => {} }
    const body = specimen(genome, veins, light, clock)
    body.scale.multiplyScalar(scale)
    body.position.set(x, ground(x, z) + 1.72*body.scale.y - 0.04, z)
    group.add(body)
    return { body, clock }
  }
  const first = plant(moonveil, 0.64, -0.94, 0.75)
  const next = plant(secondMoonveil, 0.38, -0.26, 0.64)
  const fern = plant(silverfrond, -0.89, 0, 0.86)
  const caps: ((cap: Morning['caps'][number]) => void)[] = []
  const tree = sapling()
  const globes: ((morning: number) => void)[] = []
  group.add(tree.tree, dewcaps(caps), meadow(globes))
  function seek(day: number) {
    const state = morningAt(day)
    first.body.visible = state.standing
    first.clock.seek(state.first, 0)
    next.body.visible = state.second > 0
    next.clock.seek(state.second, 0)
    fern.clock.seek(state.fern, 0)
    tree.seek(state.tree)
    caps.forEach((step, i) => step(state.caps[i]))
    globes.forEach(step => step(state.morning))
  }
  return { group, seek }
}
