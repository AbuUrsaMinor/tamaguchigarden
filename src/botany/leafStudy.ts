import * as T from 'three'
import { tissue } from '../rendering/tissue.ts'
import { leafBlade } from './foliage.ts'
import { moonveil } from './genome.ts'
import { moonveilNodes, type Study } from './growth.ts'
import { unfolding } from './unfoldLeaf.ts'
import { stalk } from './surfaces.ts'

const V = T.Vector3
const { smoothstep } = T.MathUtils

// A matched pair on one stem. Same mature mesh, materials and camera.
// Only the lower leaf uses the experimental motion.
export function leafStudy(veins: T.Texture, light: T.IUniform<number>, clock: Study) {
  const group = new T.Group()
  const green = tissue(moonveil, 'stem', veins, light)
  const leaf = tissue(moonveil, 'leaf', veins, light)
  const rough = moonveil.ridges * 0.01
  const x = -1.65, upper = 0.73, lower = -1.86
  const stem = new T.CatmullRomCurve3([
    new V(x - 0.12, -6, 0), new V(x, lower, 0), new V(x - 0.05, -0.5, 0),
    new V(x, upper, 0), new V(x + 0.18, 3.4, 0), new V(x + 0.1, 6, 0),
  ])
  group.add(new T.Mesh(stalk(stem, 0.13, rough, [(upper + 6) / 12, (lower + 6) / 12]), green))

  const { length, stalk: start } = moonveilNodes(moonveil)[2]
  const path = new T.CubicBezierCurve3(new V(), new V(0.39, 0.32, 0.04),
    new V(1.11, 0.51, 0.08), new V(length, 0.15, 0))
  // Continue the stalk underneath the midrib so the junction has visible thickness.
  const petiole = new T.CatmullRomCurve3(Array.from({ length: 10 }, (_, j) => path.getPoint(j * (start + 0.02) / 9)))
  const support = stalk(petiole, 0.027, rough * 0.5, [], 0.86)
  const blade = leafBlade(moonveil, path, length * moonveil.bladeWidth * 0.0022, 0.65, start, false)
  const current = new T.Group()
  current.name = 'Current'
  current.add(new T.Mesh(support, green), new T.Mesh(blade, leaf))
  const proposed = new T.Group()
  proposed.name = 'Unfolding'
  const growing = blade.clone()
  const stalkMesh = new T.Mesh(support.clone(), green)
  const unfold = unfolding(growing, path, start, stalkMesh)
  proposed.add(stalkMesh, new T.Mesh(growing, leaf))
  group.add(current, proposed)
  current.position.set(x, upper, 0)
  proposed.position.set(x, lower, 0)
  const zoom = 3.36 / length
  proposed.scale.setScalar(zoom)
  clock.seek = age => {
    // Start just after emergence so the reference blade is already visible.
    const size = smoothstep(0.18 + 0.82 * age, 0, 1)
    current.scale.setScalar(zoom * size)
    current.rotation.z = 0.73 * (1 - size)
    unfold(age)
  }
  return group
}
