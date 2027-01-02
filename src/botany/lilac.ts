import { express, type Expression } from './program.ts'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { idleClock, type Study } from './growth.ts'
import { leaves, type LeafRecipe } from './leafRecipe.ts'
import { stems, stemPlan } from './stemRecipe.ts'
import { stemStudy } from './stemStudy.ts'
import { blade, joinSeam, poses } from './surfaces.ts'

const { PI, sin, cos, exp } = Math
const up = new T.Vector3(0, 1, 0)
const { smoothstep, lerp } = T.MathUtils
const V = T.Vector3
const throat = 0.8
const mouth = 0.128
const steps = 6

function colour(geometry: T.BufferGeometry, sample: (t: number, x: number) => T.Color) {
  const { uv } = geometry.attributes
  const rgb = new T.BufferAttribute(new Float32Array(uv.count*3), 3)
  for (let i = 0; i < uv.count; i++) {
    const { r, g, b } = sample(uv.getY(i), uv.getX(i)*2-1)
    rgb.setXYZ(i, r, g, b)
  }
  geometry.setAttribute('color', rgb)
  return geometry
}

// One continuous tube below the four lobes. The two anthers sit just
// inside the mouth so they only come into view as the lobes part.
function tube(small: boolean) {
  const sides = small ? 16 : 80
  const plum = new T.Color(0x754590), haze = new T.Color(0xc891db), cream = new T.Color(0xffefd9)
  const green = new T.Color(0x627b3b), lime = new T.Color(0xb8be6c)
  const pipe = blade((t, x) => {
    const a = PI*(1+x)
    const r = 0.026 + 0.052*smoothstep(t, 0, 0.19) + 0.019*t + (mouth-0.097)*t**7 + 0.005*cos(4*a)*sin(PI*t)
    return new V(r*sin(a), throat*t, r*cos(a))
  }, sides, small ? 6 : 32)
  joinSeam(pipe, sides)
  colour(pipe, (t,x) => plum.clone().lerp(haze, 0.3 + 0.61*t + 0.075*cos(4*PI*x))
    .lerp(cream, smoothstep(t, 0.91, 1)))
  const calyx = blade((t, x) => {
    const a = PI*(1+x)
    const tooth = (0.5 + 0.5*cos(4*a))**3
    const r = 0.027 + 0.079*(1-(1-t)**3) - 0.019*t**4 + 0.018*t**5*tooth
    return new V(r*sin(a), 0.184*t + 0.106*t**3*tooth, r*cos(a))
  }, sides, small ? 3 : 16)
  joinSeam(calyx, sides)
  colour(calyx, (t,x) => green.clone().lerp(lime, t*(0.63+0.29*cos(4*PI*x))))
  const gold = new T.Color(0xffce65)
  const anthers = [-1, 1].map(side => colour(new T.SphereGeometry(1, small ? 5 : 24, small ? 4 : 16)
    .scale(0.026, 0.068, 0.043).rotateZ(-side*0.22).translate(side*0.061, 0.752, 0),
  (t,x) => gold.clone().lerp(cream, t*0.64).multiplyScalar(1 - 0.37*exp(-84*x*x))))
  const parts = [pipe, calyx, ...anthers]
  if (!small) {
    // The short filaments join the inside of the tube below the opening.
    for (const side of [-1, 1]) {
      const filament = new T.CylinderGeometry(0.012, 0.002, 0.13, 10)
        .rotateZ(0.4*side).translate(0.0725*side, 0.661, 0)
      parts.push(colour(filament, () => cream))
    }
    const floor = new T.CircleGeometry(0.083, 32).rotateX(-PI/2).translate(0, 0.18, 0)
    parts.push(colour(floor, () => plum))
  }
  return parts
}

// A bud folds the tips together around a common axis. Follow the same
// lengths of tissue as the folds release, first at the rim, then the throat.
function lobe(form: Expression, index: number, age: number, small: boolean) {
  const phase = index*2*PI/form.count
  const open = smoothstep(age, 0.028*(1+sin(index*4)), 0.94 + 0.038*cos(index*5))
  const rows = 40
  const line = [new V(0, throat, mouth)]
  for (let i = 0; i < rows; i++) {
    const t = (i+0.5)/rows
    const closed = 0.88-2.2*t
    const flat = 0.88 + 0.4*form.spread - 0.46*form.lift + 0.66*(1-exp(-8*t)) + 0.37*sin(5*t+1.6*index)*t + 0.36*t**6
    const angle = lerp(closed, flat, smoothstep(open, 0.12*(1-t), 1-0.12*t))
    const length = lerp(mouth*2.2/(cos(0.88)-cos(1.32)), (0.727 + 0.021*sin(phase))*form.length*form.size(index), open)
    line.push(line[i].clone().add(new V(0, cos(angle), sin(angle)).multiplyScalar(length/rows)))
  }
  const geo = blade((t, x) => {
    const { y, z } = line[Math.round(t*rows)]
    const seam = (0.13*x**8 + 0.048*x*x)*sin(PI*t)*(1-open)
    const r = z*(1-seam)
    const spread = smoothstep(open, 0, 0.87)*smoothstep(t, 0, 0.27)
    const width = Math.sqrt(form.width)*form.outline(t, small ? 10 : rows)*(0.108 + 0.237*(1-exp(-4*t)))*(1-t**2.64)**0.56
    const a = x*PI/form.count
    const side = lerp(r*sin(a), width*x, spread)
    const reach = lerp(r*cos(a), r - 0.08*x*x*width, spread)
    const fold = t*(1-open)*0.63 + 0.11*t*open
    const lift = (0.079*x*x + 0.034*x + 0.013*sin(7*x + index))*sin(PI*t)*open
    return new V(side, y + lift, reach).applyAxisAngle(up, phase + fold)
  }, small ? 6 : 40, small ? 10 : rows)
  const root = new T.Color(0xffefd9), violet = new T.Color(0xac71d6), edge = new T.Color(0xe9ceff)
  if (form.hue) for (const colour of [violet, edge]) colour.offsetHSL(form.hue, 0, 0)
  return colour(geo, (t, x) => root.clone().lerp(violet, smoothstep(t, 0, 0.24+0.07*cos(7*x)))
    .lerp(edge, 0.7*t + 0.22*x**6)
    .multiplyScalar(0.89 + 0.062*sin(17*x+2*t) + 0.04*cos(48*x+t) + 0.06*cos(phase)))
}

const bud = new T.Color(0xd898df), bloom = new T.Color(0xfffaff)
function corolla(form: Expression, small: boolean) {
  const fixed = tube(small)
  const samples = Array.from({ length: steps+1 }, (_, step) => {
    const lobes = Array.from({ length: form.count }, (_, i) => lobe(form, i, step/steps, small))
    return mergeGeometries([...fixed, ...lobes])!
  })
  const geometry = poses(samples[0], ...samples.slice(1))
  const silk = new T.MeshStandardMaterial({ roughness: 0.92, side: T.DoubleSide, vertexColors: true, emissive: 0x210f2a })
  const flower = new T.Mesh(geometry, silk)
  flower.name = 'Lilac floret'
  function pose(age: number, pigment: T.Color) {
    const time = form.open(age)*steps
    const next = Math.min(steps, Math.floor(time)+1)
    const weights = flower.morphTargetInfluences!
    weights.fill(0)
    if (next > 1) weights[next-2] = next-time
    weights[next-1] = time-next+1
    pigment.copy(bud).lerp(bloom, smoothstep(age, 0.04, 0.78))
  }
  return { flower, pose }
}

export function lilacFlower(form = express('Lilac')) {
  const head = new T.Group()
  const { flower, pose } = corolla(form, false)
  flower.rotation.y = 0.52
  head.add(flower)
  return { head, seek: (age: number) => pose(age, flower.material.color) }
}

const foliage: LeafRecipe = {
  ...leaves.Lilac,
  surface: { ...leaves.Lilac.surface!, pigment: [0.19, 0.35, 0.15], midrib: 0.43, sideVeins: 0.24 },
}
const twig = {
  ...stems.Woody, nodes: 4, length: 1.96, branches: 0, levels: 0, opposite: true, turn: 90,
  heading: 0.91, sway: 0.26, zigzag: 0.014, thickness: 0.068, taper: 0.57, bark: 0.49, leaf: 1.48, shed: false,
}
const leafy = 0.39

// Each fork waits for its parent to arrive. The side branches get shorter
// and lose their outer forks towards the tip, giving the panicle its taper.
function panicle(base: T.Vector3) {
  const stalks: { from: T.Vector3, to: T.Vector3, width: number, start: number, end: number }[] = []
  const sites: { stalk: typeof stalks[number], axis: T.Vector3, size: number, opens: number }[] = []
  function branch(from: T.Vector3, to: T.Vector3, width: number, start: number, end: number) {
    const stalk = { from, to, width, start, end }
    stalks.push(stalk)
    return stalk
  }
  function fork(joint: T.Vector3, heading: number, t: number, born: number) {
    const count = t > 0.84 ? 4 : 5
    for (let k = 0; k < count; k++) {
      const i = sites.length
      const a = heading + 2.4*k + 0.28*sin(i)
      const direction = new V(sin(a), 0.52 + 0.53*cos(4*i) + 0.33*t, cos(a))
        .add(new V(sin(heading), 0, cos(heading)).multiplyScalar(0.52)).normalize()
      const foot = joint.clone().addScaledVector(direction, 0.13 + 0.049*sin(i*3.4))
      const axis = direction.clone().add(new V(0.48*sin(6.7*i), 0.26, 0.38)).normalize()
      const start = born + 0.004*k
      const stalk = branch(joint, foot, 0.007, start, start+0.026)
      sites.push({ stalk, axis, size: (0.187 + 0.018*sin(7*i))*(1-0.16*t),
        opens: 0.692 + 0.306*t**1.25 + 0.037*sin(i*5.7) + 0.007*k })
    }
  }
  let previous = base, time = leafy
  for (let level = 0; level < 9; level++) {
    const t = level/9
    const centre = base.clone().add(new V(0.22*t - 0.07*sin(5*t), 0.46 + 1.69*t, 0.08*sin(4*t)))
    const arrived = 0.416 + 0.147*t
    branch(previous, centre, 0.026-0.013*t, time, arrived)
    previous = centre
    time = arrived
    for (const sign of [0, 1]) {
      const a = 0.74 + level*1.72 + sign*PI + 0.14*cos(level+sign)
      const span = (0.52+0.065*sin(level*7+sign*4))*(1-0.84*t)
      const joint = centre.clone().add(new V(span*sin(a), 0.18 + 0.07*cos(a), span*cos(a)))
      branch(centre, joint, 0.014, arrived, arrived+0.036)
      const forks = level < 5 ? 3 : level < 8 ? 2 : 1
      for (let j = 0; j < forks; j++) {
        const yaw = a + (j-(forks-1)/2)*1.21
        const reach = 0.27 - 0.14*t
        const tip = joint.clone().add(new V(reach*sin(yaw), 0.14+0.085*sin(j*4+a), reach*cos(yaw)))
        branch(joint, tip, 0.01, arrived+0.036, arrived+0.065)
        fork(tip, yaw, t, arrived+0.065)
      }
    }
  }
  const top = previous.clone().add(new V(0.04, 0.39, 0.02))
  branch(previous, top, 0.012, time, time+0.036)
  fork(top, 0, 1, time+0.036)
  // Make room for neighbouring throats before the stalks grow. Move both
  // ends of each flower together. Its short stalk shares the base vector.
  const mouths = sites.map(({ stalk, axis, size }) => stalk.to.clone().addScaledVector(axis, throat*size))
  const delta = new V()
  for (let pass = 0; pass < 6; pass++) {
    for (let i = 0; i < sites.length; i++) {
      for (let j = 0; j < i; j++) {
        const gap = 0.61*(sites[i].size + sites[j].size)
        delta.subVectors(mouths[i], mouths[j])
        if (delta.lengthSq() === 0 || delta.lengthSq() >= gap*gap) continue
        delta.multiplyScalar(0.5*(gap/delta.length()-1))
        mouths[i].add(delta)
        mouths[j].sub(delta)
      }
    }
  }
  sites.forEach(({ stalk, axis, size }, i) => stalk.to.copy(mouths[i]).addScaledVector(axis, -throat*size))
  return { stalks, sites }
}

export function lilacStem(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Lilac')) {
  const shoots = stemPlan(twig)
  const wood = idleClock(clock.border)
  const plant = stemStudy(twig, foliage, veins, light, wood, shoots, form)
  const { stalks, sites } = panicle(shoots[0].path.getPointAt(1))
  const branches = new T.InstancedMesh(new T.CylinderGeometry(0.8, 1, 1, 6).translate(0, 0.5, 0),
    new T.MeshLambertMaterial({ color: 0x82924c }), stalks.length)
  branches.name = 'Lilac branches'
  const { flower, pose } = corolla(form, true)
  const florets = new T.InstancedMesh(flower.geometry, flower.material, sites.length)
  florets.name = 'Lilac florets'
  // Three allocates the morph texture from the count on the first write.
  // Reserve every row before reducing the draw count to the visible buds.
  florets.setMorphAt(0, flower)
  florets.setColorAt(0, flower.material.color)
  plant.add(branches, florets)
  const stem = new T.Object3D(), direction = new V(), tint = new T.Color()
  let previous = -1
  clock.seek = age => {
    const body = Math.min(1, age/leafy)
    if (body !== previous) wood.seek(body, 0)
    previous = body
    branches.count = 0
    for (const { from, to, width, start, end } of stalks) {
      if (age <= start) continue
      direction.subVectors(to, from)
      stem.position.copy(from)
      stem.scale.set(width, direction.length()*smoothstep(age, start, end), width)
      stem.quaternion.setFromUnitVectors(up, direction.normalize())
      stem.updateMatrix()
      branches.setMatrixAt(branches.count++, stem.matrix)
    }
    branches.instanceMatrix.needsUpdate = true
    branches.boundingSphere = null
    // Keep a single set of sampled folds for the whole spray. Each floret
    // carries its own clock, pigment, direction and rotation about its tube.
    florets.count = 0
    sites.forEach(({ stalk, axis, size, opens }, i) => {
      const { from, to, start, end } = stalk
      if (age <= start) return
      const index = florets.count++
      pose(T.MathUtils.clamp((age-opens)/0.118, 0, 1), tint)
      flower.position.lerpVectors(from, to, smoothstep(age, start, end))
      flower.quaternion.setFromUnitVectors(up, axis)
      flower.rotateY(2.4*i)
      flower.scale.setScalar(size*(0.14+0.86*smoothstep(age, start, end+0.074)))
      flower.updateMatrix()
      florets.setMatrixAt(index, flower.matrix)
      florets.setMorphAt(index, flower)
      florets.setColorAt(index, tint.multiplyScalar(0.86+0.14*cos(i*8)))
    })
    if (florets.count) {
      florets.morphTexture!.needsUpdate = florets.instanceColor!.needsUpdate = true
      florets.instanceMatrix.needsUpdate = true
      florets.boundingSphere = null
    }
  }
  return plant
}
