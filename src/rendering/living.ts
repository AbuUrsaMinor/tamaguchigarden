import * as T from 'three'
import { ground } from '../botany/forestFloor.ts'
import { labAge, sites, type World } from '../botany/world.ts'
import { specimen } from '../botany/specimen.ts'
import { meadow } from '../botany/meadow.ts'
import { sapling } from '../botany/sapling.ts'
import { dewcaps } from '../botany/undergrowth.ts'
import { dewcap } from '../botany/mornings.ts'
import { randomSequence } from '../botany/genome.ts'
import { blade } from '../botany/surfaces.ts'
import type { Study } from '../botany/growth.ts'

export function disposeMeshes(root: T.Object3D) {
  const materials = new Set<T.Material>()
  const geometry = new Set<T.BufferGeometry>()
  root.traverse(obj => {
    if (obj instanceof T.InstancedMesh) obj.dispose()
    if (obj instanceof T.Mesh || obj instanceof T.LineSegments) {
      materials.add(obj.material)
      geometry.add(obj.geometry)
    }
  })
  materials.forEach(m => m.dispose())
  geometry.forEach(g => g.dispose())
}

// Fallen leaf fragments on the bank below each patch shrink as the litter
// decomposes. Align each blade to the slope at its own position.
function leafLitter() {
  const rand = randomSequence(409)
  const flake = blade((t, x) => new T.Vector3((t-0.5)*2,
    0.16*x*x + 0.08*Math.sin(5*t), x*0.49*Math.sin(Math.PI*t)), 4, 7)
  const mesh = new T.InstancedMesh(flake, new T.MeshLambertMaterial({ side: T.DoubleSide }), sites.length*12)
  const item = new T.Object3D()
  const pieces = Array.from({ length: mesh.count }, (_, i) => {
    const bed = i%sites.length
    const x = sites[bed].x + rand()*0.8 - 0.4, z = 2.67 + rand()*0.52
    item.position.set(x, ground(x,z)+0.028, z)
    const normal = new T.Vector3(ground(x-0.03,z)-ground(x+0.03,z), 0.06,
      ground(x,z-0.03)-ground(x,z+0.03)).normalize()
    item.quaternion.setFromUnitVectors(new T.Vector3(0,1,0), normal)
    item.rotateY(rand()*Math.PI*2)
    item.scale.setScalar(0.06 + rand()*0.095)
    item.updateMatrix()
    mesh.setColorAt(i, new T.Color(0x754024).lerp(new T.Color(0xe4a04a), rand()))
    return { bed, base: item.matrix.clone(), threshold: rand()*0.38 }
  })
  const scale = new T.Vector3()
  function seek(w: World) {
    pieces.forEach(({ bed, base, threshold }, i) => {
      const size = T.MathUtils.smoothstep(w.beds[bed].litter, threshold, threshold+0.16)
      mesh.setMatrixAt(i, item.matrix.copy(base).scale(scale.setScalar(size)))
    })
    mesh.instanceMatrix.needsUpdate = true
    mesh.boundingSphere = null
  }
  return { mesh, seek }
}

// Keep the terrain, canopy and individuals alive across steps. A new genome
// needs new geometry only when a site changes hands.
export function livingScene(veins: T.Texture, light: T.IUniform<number>) {
  const group = new T.Group()
  const tree = sapling()
  const litter = leafLitter()
  const caps: ((cap: ReturnType<typeof dewcap>) => void)[] = []
  const meadowSteps: ((day: number, ages?: number[]) => void)[] = []
  group.add(tree.tree, dewcaps(caps), meadow(meadowSteps), litter.mesh)
  const actors = new Map<number, { id: number, body: T.Group, clock: Study }>()
  function seek(w: World) {
    tree.seek(w.tree, w.blossom)
    litter.seek(w)
    caps.forEach((step, i) => step(dewcap(w.caps[i])))
    meadowSteps.forEach(step => step(w.day, w.globes))
    w.beds.forEach(({ plant }, i) => {
      let actor = actors.get(i)
      if (actor && plant?.id !== actor.id) {
        group.remove(actor.body)
        disposeMeshes(actor.body)
        actors.delete(i)
        actor = undefined
      }
      if (!plant) return
      if (!actor) {
        const clock: Study = { seek: () => {} }
        const body = specimen(plant.genome, veins, light, clock)
        const { x, z, scale } = sites[i]
        body.scale.multiplyScalar(scale)
        body.position.set(x, ground(x,z) + 1.72*body.scale.y - 0.04, z)
        body.traverse(obj => {
          if (obj instanceof T.Mesh) obj.castShadow = obj.receiveShadow = true
        })
        group.add(body)
        actor = { id: plant.id, body, clock }
        actors.set(i, actor)
      }
      actor.clock.seek(labAge(plant), plant.stress)
    })
  }
  return { group, seek }
}
