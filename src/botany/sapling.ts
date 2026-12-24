import * as T from 'three'
import { ground } from './forestFloor.ts'
import { randomSequence } from './genome.ts'
import { blade, stalk } from './surfaces.ts'

// Each shoot extends from a fixed node once the parent has reached it.
// The first fork forms low down. Higher branches and their leaves come later.
export function sapling() {
  const rand = randomSequence(331)
  const tree = new T.Group()
  tree.name = 'Sapling'
  tree.position.set(0.13, ground(0.13, -2.15) - 0.06, -2.15)
  const V = T.Vector3
  const bark = new T.MeshLambertMaterial({ color: 0x67472e })
  const steps: ((age: number) => void)[] = []
  const leaf = blade((t, x) => {
    const w = Math.sin(t*Math.PI)**0.86 * (0.32 + 0.012*Math.cos(t*62))
    return new V(t, Math.sin(t*3)*0.15 - t*t*0.22 + Math.abs(x)*w*0.39, x*w)
  }, 4, 14)
  const colours = []
  const uv = leaf.attributes.uv
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i), t = uv.getY(i)
    const light = 0.53 + 0.61*t + (u === 0.5 ? 0.31 : u*0.18)
    colours.push(light, light, light*0.95)
  }
  leaf.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
  const leaves = new T.InstancedMesh(leaf, new T.MeshLambertMaterial({
    vertexColors: true, side: T.DoubleSide,
  }), 256)
  tree.add(leaves)
  const item = new T.Object3D()
  let used = 0
  const blossomRand = randomSequence(235)
  const petal = blade((t, x) => new V(t, t*t*0.35 + x*x*0.14,
    x*Math.sin(Math.PI*t)**0.55*(0.29 + 0.53*t)), 4, 6)
  const petals = new T.InstancedMesh(petal, new T.MeshLambertMaterial({ side: T.DoubleSide }), 400)
  const hearts = new T.InstancedMesh(new T.SphereGeometry(0.25, 7, 5),
    new T.MeshLambertMaterial({ color: 0xffaf3f }), 80)
  tree.add(petals, hearts)
  let flowers = 0
  let blossomAge = 0
  function blossom(node: T.Vector3, birth: number) {
    const index = flowers++
    const angle = blossomRand()*Math.PI*2
    const pitch = 0.46 + blossomRand()*1.34
    const size = 0.061 + blossomRand()*0.06
    const pink = new T.Color(0xff97a8).lerp(new T.Color(0xffedd7), blossomRand())
    steps.push(() => {
      const age = blossomAge
      const bud = T.MathUtils.smoothstep(age, birth, birth+0.05) * (1 - T.MathUtils.smoothstep(age, 1.1, 1.25))
      const spread = T.MathUtils.smoothstep(age, birth+0.02, birth+0.095)
      item.position.copy(node)
      item.scale.setScalar(size*bud*(0.46+0.54*spread))
      item.rotation.set(pitch, angle, 0, 'XYZ')
      item.updateMatrix()
      hearts.setMatrixAt(index, item.matrix)
      for (let i = 0; i < 5; i++) {
        item.rotation.set(pitch, angle+i*2*Math.PI/5, (1-spread)*1.24, 'XYZ')
        item.updateMatrix()
        petals.setMatrixAt(index*5+i, item.matrix)
        petals.setColorAt(index*5+i, new T.Color(0xe44276).lerp(pink, spread))
      }
    })
  }
  function shoot(base: T.Vector3, tip: T.Vector3, size: number, start: number, duration: number, depth: number) {
    const delta = tip.clone().sub(base)
    const curve = new T.CatmullRomCurve3([new V(),
      delta.clone().multiplyScalar(0.43).add(new V(-0.15, -0.07, 0.08).multiplyScalar(delta.length()*0.43)),
      delta.clone().multiplyScalar(0.74).add(new V(0.04, 0.04, -0.035)), delta])
    const wood = new T.Mesh(stalk(curve, size, 0.72, [], 0.8, depth ? 9 : 32), bark)
    wood.position.copy(base)
    tree.add(wood)
    // Progress is linear along the path. Rebuild only the growing tip's
    // positions so earlier branch joints never slide up the trunk.
    const positions = wood.geometry.attributes.position
    const mature = positions.clone()
    const rings = wood.geometry.parameters.tubularSegments
    const stride = wood.geometry.parameters.radialSegments + 1
    const point = new V(), next = new V()
    const spine = Array.from({ length: rings+1 }, (_, i) => curve.getPointAt(i/rings))
    wood.geometry.computeBoundingSphere()
    steps.push(age => {
      const growth = T.MathUtils.clamp((age-start)/duration, 0, 1)
      wood.visible = growth > 0
      if (!wood.visible) return
      const end = growth * rings
      const ring = Math.floor(end)
      for (let i = 0; i < positions.count; i++) {
        const a = Math.min(i, ring*stride + i%stride)
        point.fromBufferAttribute(mature, a)
        // Taper into a live growing tip instead of exposing a cut end.
        if (i !== a) point.lerpVectors(spine[ring], spine[ring+1], end-ring)
        else {
          const j = Math.floor(i / stride)
          next.copy(spine[j])
          point.lerp(next, 1 - T.MathUtils.smoothstep(end-j, 0, depth ? 3 : 7))
        }
        positions.setXYZ(i, point.x, point.y, point.z)
      }
      positions.needsUpdate = true
    })
    if (depth < 2) {
      const count = depth ? 3 : 7
      for (let i = 0; i < count; i++) {
        const t = (depth ? 0.32 : 0.46) + i * (depth ? 0.24 : 0.081)
        const node = curve.getPointAt(t).add(base)
        const angle = i*2.4 + (depth ? Math.atan2(delta.z, delta.x) + 1.4 : 0.35)
        const reach = depth ? 0.21 + rand()*0.15 : 1.16 - 0.104*i
        const rise = depth ? 0.16 + rand()*0.2 : 0.69 + rand()*0.36 - 0.057*i
        const end = node.clone().add(new V(Math.cos(angle)*reach, rise, Math.sin(angle)*reach*0.64))
        shoot(node, end, size*0.5, start + t*duration, depth ? 0.14 : 0.26, depth+1)
      }
    }
    if (depth === 2) {
      for (const t of [0.42, 0.73, 1]) {
        const birth = Math.max(start + duration*t, 0.835 + 0.105*blossomRand())
        blossom(curve.getPointAt(t).add(base), birth)
      }
    }
    const count = depth === 2 ? 8 : 6
    for (let i = 0; i < count; i++) {
      const t = 0.13 + 0.86*i/(count-1)
      const birth = start + duration*t
      const node = curve.getPointAt(t).add(base)
      const angle = i*2.4 + rand()*0.49
      const length = 0.17 + 0.15*rand()
      const pigment = new T.Color(0x397643).lerp(new T.Color(0x9ab646), rand()*0.75)
      const slot = used++
      steps.push(age => {
        const spread = T.MathUtils.smoothstep(age, birth, birth+0.09)
        item.position.copy(node)
        item.rotation.set(0.5 + 0.54*Math.sin(angle), angle, 1.34 - spread*1.1, 'YZX')
        item.scale.setScalar(length * spread)
        item.updateMatrix()
        leaves.setMatrixAt(slot, item.matrix)
        leaves.setColorAt(slot, new T.Color(0xd67a38).lerp(pigment, spread))
      })
    }
  }
  shoot(new V(), new V(0.29, 3.26, 0.1), 0.052, -0.04, 0.73, 0)
  leaves.count = used
  hearts.count = flowers
  petals.count = flowers*5
  function seek(age: number, bloom = age) {
    blossomAge = bloom
    steps.forEach(step => step(age))
    for (const mesh of [leaves, hearts, petals]) {
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      mesh.boundingSphere = null
    }
  }
  return { tree, seek }
}
