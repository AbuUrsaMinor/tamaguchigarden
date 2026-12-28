import * as T from 'three'
import { express, type Expression, type Program } from './program.ts'
import { ground } from './forestFloor.ts'
import { randomSequence } from './genome.ts'
import { blade, stalk } from './surfaces.ts'
import { unfoldingInstances } from './unfoldLeaf.ts'

const V = T.Vector3
const { smoothstep, clamp, lerp } = T.MathUtils

function foliage(form: Expression, capacity: number) {
  const path = new T.CubicBezierCurve3(new V(), new V(0.35, 0.14, 0),
    new V(0.71, 0.19, 0.04), new V(1, -0.13, 0.01))
  const leaf = blade((t, x) => {
    const u = Math.max(0, (t - 0.12) / 0.88)
    const w = 0.014 * (1 - t) + Math.sin(u * Math.PI) ** 0.81 * (0.31 + 0.011 * Math.cos(u * 57))
    return path.getPoint(t).add(new V(0, Math.abs(x) * w * (0.28 + 0.07*Math.sin(16*t)), -x*w*form.width*form.outline(t, 18)))
  }, 4, 18)
  const colours = []
  const uv = leaf.attributes.uv
  for (let i = 0; i < uv.count; i++) {
    const u = uv.getX(i), t = uv.getY(i)
    const light = 0.55 + 0.51*t + (u === 0.5 ? 0.34 : u*0.17)
    colours.push(light, light, light*0.93)
  }
  leaf.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
  const material = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, emissive: 0x091806 })
  const { leaves, unfold } = unfoldingInstances(leaf, path, material, capacity)
  leaves.name = 'Sapling leaves'
  return { leaves, unfold }
}

// Each shoot extends from a fixed node once the parent has reached it.
// The first fork forms low down. Higher branches and their leaves come later.
export function sapling(program?: Program) {
  const form = express('Sapling', program)
  // The trunk carries three twigs per branch. Each extra generation
  // bifurcates the tips, retaining the attachment and the parent's heading.
  const terminal = 1 + form.levels
  const tips = form.count * 3 * 2 ** (terminal - 2)
  const flowerBudget = tips * 3
  const leafBudget = 7 + form.count*7 + (2*tips - form.count*3)*8
  const rand = randomSequence(331)
  const tree = new T.Group()
  tree.name = 'Sapling'
  tree.position.set(0.13, ground(0.13, -2.15) - 0.06, -2.15)
  const bark = new T.MeshLambertMaterial({ vertexColors: true })
  const steps: ((age: number) => void)[] = []
  const { leaves, unfold } = foliage(form, leafBudget)
  tree.add(leaves)
  const tint = new T.Color()
  const shootGreen = new T.Color(0x9eae50)
  const young = new T.Color(0xa6c944)
  const woodBrown = new T.Color(0x67472e)
  const item = new T.Object3D()
  let used = 0
  const blossomRand = randomSequence(235)
  const petal = blade((t, x) => new V(t, t*t*0.35 + x*x*0.14,
    x*Math.sin(Math.PI*t)**0.55*(0.29 + 0.53*t)), 4, 6)
  const petals = new T.InstancedMesh(petal, new T.MeshLambertMaterial({ side: T.DoubleSide }), flowerBudget*5)
  const hearts = new T.InstancedMesh(new T.SphereGeometry(0.25, 7, 5),
    new T.MeshLambertMaterial({ color: 0xffaf3f }), flowerBudget)
  petals.name = 'Sapling petals'
  hearts.name = 'Blossom centres'
  tree.add(petals, hearts)
  let flowers = 0
  let blossomAge = 0
  function blossom(node: T.Vector3, birth: number) {
    const index = flowers++
    const angle = blossomRand()*Math.PI*2
    const pitch = 0.46 + blossomRand()*1.34
    const size = 0.079 + blossomRand()*0.046
    const pink = new T.Color(0xff97a8).lerp(new T.Color(0xffedd7), blossomRand())
    const opening = new T.Color(0xc03c65)
    const direction = new T.Quaternion().setFromEuler(new T.Euler(pitch, angle, 0, 'YXZ'))
    steps.push(() => {
      const time = blossomAge
      const bud = smoothstep(time, birth, birth+0.042) * (1 - smoothstep(time, 1.1, 1.25))
      const spread = smoothstep(time, birth+0.028, birth+0.094)
      item.position.copy(node)
      item.scale.setScalar(size*bud*spread)
      item.quaternion.copy(direction)
      item.updateMatrix()
      hearts.setMatrixAt(index, item.matrix)
      for (let i = 0; i < 5; i++) {
        const release = form.open(smoothstep(spread, i*0.045, 0.82+i*0.045))
        item.rotation.set(0, i*2*Math.PI/5, lerp(1.38, -0.09, release), 'YZX')
        item.quaternion.premultiply(direction)
        item.scale.set(size*bud*(0.78+0.22*release), size*bud, size*bud*(0.54+0.46*release))
        item.updateMatrix()
        petals.setMatrixAt(index*5+i, item.matrix)
        petals.setColorAt(index*5+i, tint.copy(opening).lerp(pink, release))
      }
    })
  }
  function shoot(base: T.Vector3, tip: T.Vector3, size: number, start: number, duration: number, depth: number) {
    const delta = tip.clone().sub(base)
    const curve = new T.CatmullRomCurve3([new V(),
      delta.clone().multiplyScalar(0.43).add(new V(-0.15, -0.07, 0.08).multiplyScalar(delta.length()*0.43)),
      delta.clone().multiplyScalar(0.74).add(new V(0.04, 0.04, -0.035)), delta])
    const wood = new T.Mesh(stalk(curve, size, 0.72, [], 0.8, depth ? 9 : 32), bark)
    wood.name = ['Trunk', 'Branch', 'Twig'][depth] ?? 'Fork'
    wood.position.copy(base)
    tree.add(wood)
    // Progress is linear along the path. Rebuild only the growing tip's
    // positions so earlier branch joints never slide up the trunk.
    const positions = wood.geometry.attributes.position
    const mature = positions.clone()
    const colours = new T.BufferAttribute(new Float32Array(positions.count * 3), 3)
    wood.geometry.setAttribute('color', colours)
    const rings = wood.geometry.parameters.tubularSegments
    const stride = wood.geometry.parameters.radialSegments + 1
    const point = new V(), apex = new V()
    const spine = Array.from({ length: rings+1 }, (_, i) => curve.getPointAt(i/rings))
    let growth = 0
    wood.geometry.computeBoundingSphere()
    steps.push(age => {
      growth = clamp((age-start)/duration, 0, 1)
      wood.visible = growth > 0
      curve.getPointAt(growth, apex)
      if (!wood.visible) return
      const end = growth * rings
      // New internodes are soft green. Older wood thickens from below
      // and the live end remains tucked between the folded blades.
      for (let j = 0; j <= rings; ++j) {
        const since = age - (start + duration*j/rings)
        const thick = smoothstep(since, 0, depth ? 0.11 : 0.4)
        const radius = (0.47 + 0.53*thick) * smoothstep(end-j, 0, depth ? 1.6 : 2.8)
        tint.copy(shootGreen).lerp(woodBrown, smoothstep(since, 0.015, depth ? 0.16 : 0.34))
        for (let i = j*stride; i < (j+1)*stride; i++) {
          if (j > end) point.copy(apex)
          else point.fromBufferAttribute(mature, i).lerp(spine[j], 1-radius)
          positions.setXYZ(i, point.x, point.y, point.z)
          colours.setXYZ(i, tint.r, tint.g, tint.b)
        }
      }
      positions.needsUpdate = colours.needsUpdate = true
    })
    const forks = depth === 0 ? Array.from({ length: form.count }, (_, i) => (460 + 486*i/(form.count-1))/1000)
      : depth === 1 ? [0.32, 0.56, 0.8] : depth < terminal ? [0.39, 0.76] : []
    const heading = Math.atan2(delta.z, delta.x)
    const fork = form.forks[depth - 2]
    const forkAngle = (i: number) => fork ? heading + (i ? 1 : -1)*(fork.angle + form.spread*0.45)
      : i*2.4 + (depth ? heading + 1.4 : 0.35)
    forks.forEach((t, i) => {
      const node = curve.getPointAt(t).add(base)
      const angle = forkAngle(i)
      const rank = i*6/(form.count-1)
      const reach = fork ? delta.length()*fork.ratio : (depth ? 0.21 + rand()*0.15 : 1.16 - 0.104*rank) * (1+form.spread*0.79)
      const rise = fork ? delta.y*fork.ratio : (depth ? 0.16 + rand()*0.2 : 0.69 + rand()*0.36 - 0.057*rank) * (1+form.lift)
      const end = node.clone().add(new V(Math.cos(angle)*reach, rise, Math.sin(angle)*reach*0.64))
      shoot(node, end, size*0.5, start + t*duration + 0.01, depth > 1 ? duration*0.6 : depth ? 0.115 : 0.224, depth+1)
    })
    if (depth === terminal) {
      for (const t of [0.42, 0.73, 1]) {
        const birth = Math.max(start + duration*t, 0.808 + 0.095*blossomRand())
        blossom(curve.getPointAt(t).add(base), birth)
      }
    }
    // The lower pair opens first. Later blades spiral up the leader,
    // with an axillary shoot just above each of the upper leaf bases.
    const nodes = depth === 0 ? [0.09, 0.09, 0.17, 0.24, 0.31, 0.39, ...forks, 1]
      : depth === 1 ? [0.14, forks[0], 0.44, forks[1], forks[2], 1]
      : [0.13, 0.26, 0.39, 0.51, 0.64, 0.76, 0.88, 1]
    nodes.forEach((t, i) => {
      const pair = !depth && i < 2
      const slot = used++
      const joint = forks.indexOf(t)
      const yaw = joint < 0 ? i*2.4 - heading : -forkAngle(joint)
      const angle = pair ? 0.18 + i*Math.PI : yaw + rand()*0.38
      const length = pair ? 0.32 : form.length * 0.68**Math.max(0,depth-2) * (depth === 0 ? 0.41 : depth === 1 ? 0.31 : 0.2) * (0.88 + rand()*0.34)
      const pigment = new T.Color(0x41733b).lerp(new T.Color(0x91b146), rand()*0.79)
      const node = curve.getPointAt(t)
      const arrival = start + duration*t
      const lead = depth === 0 ? 0.063 : depth === 1 ? 0.055 : 0.021
      const born = pair ? -0.035 : Math.max(start, arrival - lead)
      const finish = arrival + (depth === 0 ? 0.075 : 0.047)
      steps.push(age => {
        const progress = growth ? clamp((age-born)/(finish-born), 0, 1) : 0
        const lower = smoothstep(progress, 0.32, 0.94)
        const drop = pair ? smoothstep(age, 0.38+i*0.04, 0.49+i*0.04) : 0
        item.position.copy(growth < t ? apex : node).add(base)
        item.position.y = lerp(item.position.y, 0.026, drop)
        item.position.x += (i ? -1 : 1)*drop*0.15
        item.rotation.set(0.36 + 0.3*Math.sin(angle), angle, lerp(0.58, 0.23 + 0.16*Math.sin(i), lower) - 0.16*drop, 'YZX')
        item.scale.setScalar(length)
        item.updateMatrix()
        leaves.setMatrixAt(slot, item.matrix)
        unfold(slot, progress)
        leaves.setColorAt(slot, tint.copy(young).lerp(pigment, lower).lerp(woodBrown, drop))
      })
    })
  }
  shoot(new V(), new V(0.29, 3.26, 0.1), 0.052, -0.032, 0.7 - (terminal-2)*0.062, 0)
  leaves.count = used
  hearts.count = flowers
  petals.count = flowers*5
  function seek(age: number, bloom = age) {
    // Once established, the tree can flower again without regrowing its wood.
    blossomAge = age < 1 ? Math.min(age, bloom) : bloom
    steps.forEach(step => step(age))
    leaves.morphTexture!.needsUpdate = true
    for (const mesh of [leaves, hearts, petals]) {
      mesh.instanceMatrix.needsUpdate = true
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
      mesh.boundingSphere = null
    }
  }
  return { tree, seek }
}
