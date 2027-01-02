import { inheritedLeaf } from './inheritedLeaf.ts'
import { express, type Expression } from './program.ts'
import * as T from 'three'
import { bladeStudy } from './bladeStudy.ts'
import { idleClock, type Study } from './growth.ts'
import { leaves, type LeafRecipe } from './leafRecipe.ts'
import { extension, roseCane, stemPlan, stems, type Shoot } from './stemRecipe.ts'
import { roseFlower } from './rose.ts'
import { dandelionFlower } from './dandelion.ts'
import { roseLeaf } from './stemForms.ts'
import { shootTube, stemStudy } from './stemStudy.ts'
import { forgetMeNotFlower, openingAge, posyFlower } from './flower.ts'
import { delicateFlower } from './bell.ts'

const V = T.Vector3
const { clamp, smoothstep } = T.MathUtils
const { PI, sin, cos, exp } = Math
const upright = new V(0, 1, 0)
const ground = -1.72
// A whole leaf held by the foot of its stalk, leaning out from a joint or
// crown. Leaves to either side roll their upper face towards the viewer.
function mountedLeaf(parent: Study, form: Expression, recipe: LeafRecipe, veins: T.Texture, light: T.IUniform<number>, index: number,
  yaw: number, tilt: number, size: number, born: number) {
  const clock = idleClock(parent.border)
  const leaf = bladeStudy(inheritedLeaf(recipe, form), veins, light, clock, index, 96)
  leaf.position.set(0.15, 2.35, 0)
  const face = new T.Group()
  face.rotation.y = PI + 0.6*sin(yaw)
  face.add(leaf)
  const mount = new T.Group()
  mount.rotation.set(tilt - 0.37*form.foliage.rise, yaw + index*0.26*form.foliage.turn, 0, 'YXZ')
  mount.add(face)
  let lastUnfold = -1
  return {
    mount,
    seek(age: number) {
      mount.visible = age >= born
      if (!mount.visible) return
      mount.scale.setScalar(size*(0.3 + 0.7*smoothstep(age, born, born + 0.4)))
      const unfold = smoothstep(age, born - 0.08, born + 0.4)
      if (unfold === lastUnfold) return
      clock.seek(form.open(unfold), 0)
      lastUnfold = unfold
    },
  }
}

// Deeper greens and quiet veins keep the low leaves behind their buds.
const calm = (leaf: LeafRecipe, pigment: [number, number, number]): LeafRecipe => ({
  ...leaf, surface: { ...leaf.surface!, pigment, midrib: 0.48, sideVeins: 0.27 },
})
const harebellLeaf = calm(leaves.Lilac, [0.23, 0.37, 0.12])
const posyLeaf = calm(leaves.Pear, [0.22, 0.4, 0.11])

// Rosette leaves behind the crown stand up. Those in front lie flatter, so
// the camera sees their upper side instead of the underneath.
const rosetteTilt = (yaw: number, index: number) => 1.18 + 0.47*cos(yaw) + 0.06*(index%3)

const stalkSegments = 96
const stalkSides = 10
const lean = new V(0.95, 0, 0.31).normalize()
const binormal = new V().crossVectors(upright, lean)

type StalkHabit = {
  length: number
  radius: number
  taper: number
  reach: (age: number) => number
  angle: (distance: number, length: number, age: number) => number
}

const nodding: StalkHabit = {
  length: 3.9, radius: 0.043, taper: 0.48,
  reach: age => 0.07 + 0.93*smoothstep(age, 0, 0.76),
  angle(distance, length, age) {
    const bent = clamp((distance - (length - 2.3))/2.3, 0, 1)
    return 0.075*sin(2.1*distance) + 2.75*smoothstep(age, 0.38, 1)*bent**2.4
  },
}

// New length is added at the tip. Measure attachments along the stalk so
// the leaves and flowers keep their places as it bends.
function bendingStalk(material: T.Material, habit: StalkHabit) {
  const geo = new T.TubeGeometry(new T.LineCurve3(new V(), upright), stalkSegments, 1, stalkSides)
  const { position, normal } = geo.attributes
  const mesh = new T.Mesh(geo, material)
  const points = Array.from({ length: stalkSegments + 1 }, () => new V(0, ground, 0))
  const tip = new V()
  let length = 0, age = 0
  const angle = (distance: number) => habit.angle(distance, length, age)
  function direction(theta: number, out: T.Vector3) {
    return out.copy(lean).multiplyScalar(sin(theta)).addScaledVector(upright, cos(theta))
  }
  function at(distance: number, out: T.Vector3) {
    const u = clamp(distance/length, 0, 1)*stalkSegments
    const i = Math.min(stalkSegments - 1, Math.floor(u))
    return out.lerpVectors(points[i], points[i + 1], u - i)
  }
  const step = new V(), across = new V(), out = new V()
  function seek(time: number) {
    age = time
    length = habit.length*habit.reach(age)
    const span = length/stalkSegments
    for (let i = 1; i <= stalkSegments; i++) {
      points[i].copy(points[i - 1]).addScaledVector(direction(angle((i - 0.5)*span), step), span)
    }
    for (let i = 0; i <= stalkSegments; i++) {
      const distance = i*span, theta = angle(distance)
      // The normal lies in the plane of the bend, a quarter turn ahead.
      direction(theta + PI/2, across)
      const radius = habit.radius*(1 - habit.taper*distance/habit.length) * (0.55 + 0.45*smoothstep(age, 0, 0.7))
        * (1 + 0.55*exp(-(((length - distance)/0.07)**2)))
      for (let k = 0; k <= stalkSides; k++) {
        const a = 2*PI*(k % stalkSides)/stalkSides
        out.copy(across).multiplyScalar(-cos(a)).addScaledVector(binormal, sin(a))
        const j = i*(stalkSides + 1) + k
        normal.setXYZ(j, out.x, out.y, out.z)
        out.multiplyScalar(radius).add(points[i])
        position.setXYZ(j, out.x, out.y, out.z)
      }
    }
    position.needsUpdate = normal.needsUpdate = true
    geo.boundingSphere = null
    direction(angle(length), tip)
  }
  return { mesh, seek, at, angle, tip, length: () => length }
}

export function delicateStem(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Delicate')) {
  const group = new T.Group()
  const stalk = bendingStalk(new T.MeshLambertMaterial({ color: 0x7e9c4b }), nodding)
  stalk.mesh.name = 'Delicate stalk'
  group.add(stalk.mesh)
  // Round leaves at the soil and narrow ones higher up, as on a harebell.
  const basal = Array.from({ length: 6 }, (_, i) => {
    const yaw = 0.4 + 2.4*i
    const leaf = mountedLeaf(clock, form, harebellLeaf, veins, light, i, yaw, rosetteTilt(yaw, i),
      0.23 - 0.012*i, -0.2 + 0.055*i)
    leaf.mount.position.y = ground - 0.02
    group.add(leaf.mount)
    return leaf
  })
  const joints = [[0.62, 1.75, 0.2], [1.16, -1.35, 0.3], [1.66, 1.1, 0.4]].map(([distance, yaw, born], i) => {
    const leaf = mountedLeaf(clock, form, leaves.Willow, veins, light, i, yaw, 0.78, 0.2 - 0.025*i, born)
    leaf.mount.name = 'Stalk leaf ' + i
    group.add(leaf.mount)
    return { distance, leaf }
  })
  const { head: bud, seek: bloom } = delicateFlower(form)
  bud.name = 'Nodding bud'
  group.add(bud)
  clock.seek = age => {
    stalk.seek(age)
    for (const leaf of basal) leaf.seek(age)
    for (const { distance, leaf } of joints) {
      stalk.at(Math.min(distance, stalk.length()), leaf.mount.position)
      leaf.seek(age)
    }
    stalk.at(stalk.length(), bud.position)
    bud.quaternion.setFromUnitVectors(upright, stalk.tip)
    bud.scale.setScalar(0.2 + 0.62*smoothstep(age, 0.12, 0.8))
    bloom(openingAge(age))
  }
  return group
}

// Each stalk finishes extending before its own bud opens. The last two
// start a little closer together, leaving time for the last bloom to settle.
const posyStalks = [
  { yaw: 0.65, reach: 0.38, height: 2.10, birth: 0.03, tilt: 0.82 },
  { yaw: 4.35, reach: 0.85, height: 1.77, birth: 0.16, tilt: 0.72 },
  { yaw: 1.65, reach: 0.87, height: 1.51, birth: 0.29, tilt: 0.88 },
  { yaw: 3.7, reach: 0.46, height: 2.62, birth: 0.40, tilt: 0.6 },
  { yaw: 5.6, reach: 0.54, height: 1.16, birth: 0.51, tilt: 1.05 },
]
const budTime = 0.33
const bloomTime = 0.16

export function posyStem(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Posy')) {
  const group = new T.Group()
  const foliage = Array.from({ length: 11 }, (_, i) => {
    const yaw = 2.4*i
    const leaf = mountedLeaf(clock, form, posyLeaf, veins, light, i, yaw, rosetteTilt(yaw, i),
      0.31 - 0.009*i, i < 3 ? -0.2 + 0.05*i : 0.047*(i - 2))
    leaf.mount.position.set(0.05*sin(2.4*i), ground, 0.05*cos(2.4*i))
    group.add(leaf.mount)
    return leaf
  })
  const green = new T.MeshLambertMaterial({ vertexColors: true, color: 0xd2e6a8 })
  const stalks = posyStalks.map(({ yaw, reach, height, birth, tilt }, i) => {
    const point = (out: number, rise: number) =>
      new V(sin(yaw)*(0.07 + reach*out), ground - 0.05 + height*rise, cos(yaw)*(0.07 + reach*out))
    const tip = point(1, 1)
    const heading = new V(0.52*sin(yaw), cos(tilt), sin(tilt)).normalize()
    const path = new T.CatmullRomCurve3([point(0, 0), point(0.13, 0.38), point(0.58, 0.75),
      tip.clone().addScaledVector(heading, -0.17), tip])
    const shoot: Shoot = { path, depth: 1, nodes: 1, start: birth, duration: 0.31, heading: yaw,
      parent: -1, joint: 0, rank: i }
    const tube = shootTube({ ...stems.Soft, taper: 0.28 }, shoot, 0.037, green, clock.border)
    tube.mesh.name = 'Posy stalk ' + i
    const { head: bud, seek: bloom } = posyFlower(form, clock.border ? 4 : 1)
    bud.name = 'Posy bud ' + i
    group.add(tube.mesh, bud)
    return { shoot, tube, bud, bloom }
  })
  clock.seek = age => {
    for (const leaf of foliage) leaf.seek(age)
    for (const { shoot, tube, bud, bloom } of stalks) {
      tube.seek(age)
      bud.visible = tube.mesh.visible
      if (!bud.visible) continue
      const reach = extension(shoot, age)
      shoot.path.getPointAt(reach, bud.position)
      bud.quaternion.setFromUnitVectors(upright, shoot.path.getTangentAt(reach))
      bud.rotateY(shoot.rank*2.4)
      const local = age - shoot.start
      bud.scale.setScalar(0.125 + 0.225*smoothstep(local, 0.08, budTime))
      bloom(clamp((local-budTime)/bloomTime, 0, 1))
    }
  }
  return group
}

// A travelling curl releases the older joints onto a gentler arch.
const hooked: StalkHabit = {
  length: 4.65, radius: 0.039, taper: 0.68,
  reach: age => 0.04 + 0.57*smoothstep(age, 0, 0.57) + 0.39*smoothstep(age, 0.38, 0.96),
  angle(distance, length) {
    const arch = -0.25 + 0.087*cos(2.6*distance) + 1.55*smoothstep(distance, 1.52, 4.36)
    const curl = Math.max(0, 1-(length-distance)/0.86)
    return arch + 2.58*smoothstep(length, 1.5, 2.77)*curl**1.55
  },
}

const softBlade = calm({
  ...leaves.Willow, breadth: 1.38, widest: 0.57, tip: 0.78, petiole: 0.13,
  margin: { count: 0, depth: 0, peak: 0.5 },
}, [0.19, 0.37, 0.15])

// Alternate short flower stalks along the arch. The joints bunch together
// at the youngest end, where the final buds remain folded.
const sprayJoints = [2.13, 2.32, 2.65, 2.86, 3.14, 3.39, 3.64, 3.94, 4.13, 4.28, 4.43, 4.55]
const openCount = 8

export function forgetMeNotStem(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Forget-me-not')) {
  const group = new T.Group()
  const green = new T.MeshLambertMaterial({ color: 0x749e57 })
  const stalk = bendingStalk(green, hooked)
  stalk.mesh.name = 'Forget-me-not stem'
  group.add(stalk.mesh)
  const foliage = [0, 0.05, 0.1, 0.29, 0.6, 0.92, 1.18, 1.53].map((distance, i) => {
    const yaw = (i < 3 ? -1.6 : 0.86) + i*2.61
    const leaf = mountedLeaf(clock, form, softBlade, veins, light, i, yaw, i < 3 ? 1.12 + 0.32*cos(yaw) : 0.96,
      0.277 - 0.015*i, i < 3 ? -0.16 + 0.1*i : 0.015 + distance*0.12)
    group.add(leaf.mount)
    return { leaf, distance }
  })
  const { head: tip, seek: bud } = forgetMeNotFlower(clock.border ? 'border' : 'spray', form)
  bud(0)
  const flowers = sprayJoints.map((distance, i) => {
    const joint = new T.Group()
    joint.name = 'Spray joint ' + i
    const side = i%2 && i < openCount ? 1 : -1
    const reach = (side > 0 ? 0.206 : 0.255) - 0.11*smoothstep(distance, 3.2, 4.6)
    const end = new V(side*reach, 0.045 + 0.035*sin(4*i), 0.24 + 0.055*cos(i*2))
    // The last bend of each little stalk sets the flower's face. Fan out
    // from the arch with a shared forward lean and a little individual lift.
    const tilt = 0.55 + 0.31*sin(2.4*i - 0.8)
    const lift = 0.3 + 0.34*cos(1.6*i)
    const facing = new V(side*sin(tilt), lift, cos(tilt)).normalize()
    const path = new T.CubicBezierCurve3(new V(), new V(side*reach*0.6, -0.025, 0.02),
      end.clone().addScaledVector(facing, -0.12), end)
    const pedicel = new T.Mesh(new T.TubeGeometry(path, 20, 0.015, 6), green)
    // Buds beyond the last open flower can share the tip's folded geometry.
    const flower = i < openCount ? forgetMeNotFlower(clock.border ? 'border' : 'spray', form) : undefined
    const head = flower?.head ?? tip.clone()
    head.name = 'Forget-me-not ' + i
    joint.add(pedicel, head)
    group.add(joint)
    const heading = new V()
    return (age: number) => {
      const advance = stalk.length()-distance
      joint.visible = advance > 0
      if (!joint.visible) return
      stalk.at(distance, joint.position)
      joint.quaternion.setFromAxisAngle(binormal, stalk.angle(distance))
      const growth = smoothstep(advance, 0, 0.48)
      const { tubularSegments, radialSegments } = pedicel.geometry.parameters
      pedicel.geometry.setDrawRange(0, Math.round(tubularSegments*growth)*radialSegments*6)
      path.getPointAt(growth, head.position)
      head.quaternion.setFromUnitVectors(upright, path.getTangentAt(growth, heading))
      head.rotateY(2.4*i)
      head.scale.setScalar((0.139 + 0.096*growth)*(1 - 0.17*smoothstep(distance, 3, 4)))
      flower?.seek(clamp((age - (0.54 + 0.049*i))/0.116, 0, 1))
    }
  })
  tip.name = 'Folded tip'
  group.add(tip)
  clock.seek = age => {
    stalk.seek(age)
    for (const { distance, leaf } of foliage) {
      stalk.at(distance, leaf.mount.position)
      leaf.seek(age)
    }
    for (const update of flowers) update(age)
    stalk.at(stalk.length(), tip.position)
    tip.quaternion.setFromUnitVectors(upright, stalk.tip)
    tip.visible = age > 0.32
    tip.scale.setScalar(0.193*smoothstep(age, 0.32, 0.48))
  }
  return group
}

// The arch keeps its leafy tip. Each upright lateral finishes in a short
// green stalk that turns from the shoot's tangent towards the light.
export function roseStem(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Rose')) {
  const shoots = stemPlan(roseCane)
  const wood = idleClock(clock.border)
  const plant = stemStudy(roseCane, roseLeaf, veins, light, wood, shoots, form)
  const green = new T.MeshStandardMaterial({ color: 0x658237, roughness: 0.93 })
  const settled = 0.62
  // Lower shoots flower first. Leave the last bud at its first pink seam.
  const laterals = [
    { opens: 0.73, length: 0.34, size: 0.76, lightward: 1.48 },
    { opens: 0.805, length: 0.51, size: 0.71, lightward: 0.83 },
    { opens: 0.89, length: 0.47, size: 0.71, lightward: 0.58 },
    { opens: 0.96, length: 0.54, size: 0.58, lightward: 0.94 },
  ]
  const flowers = shoots.slice(1).map(({ path, rank }) => {
    const { opens, length, size, lightward } = laterals[rank-1]
    const start = path.getPointAt(1)
    const tangent = path.getTangentAt(1)
    const direction = tangent.clone().add(new V(0.08, 0.34, lightward)).normalize()
    const curve = new T.QuadraticBezierCurve3(start, start.clone().addScaledVector(tangent, length*0.4),
      start.clone().addScaledVector(tangent, length*0.4).addScaledVector(direction, length*0.6))
    const segments = 48, sides = 8
    const stalk = new T.Mesh(new T.TubeGeometry(curve, segments, 0.017, sides), green)
    stalk.name = 'Rose stalk '+rank
    const { head, seek } = roseFlower('cane', form)
    head.name = 'Rose '+rank
    plant.add(stalk, head)
    const axis = new V()
    return (age: number) => {
      const growth = smoothstep(age, settled + 0.027*(rank-1), opens - 0.018*(rank-1))
      head.visible = stalk.visible = growth > 0
      if (!head.visible) return
      stalk.geometry.setDrawRange(0, Math.ceil(segments*growth)*sides*6)
      const scale = size*(0.14 + 0.86*smoothstep(growth, 0.12, 1))
      curve.getTangentAt(growth, axis)
      curve.getPointAt(growth, head.position).addScaledVector(axis, 0.26*scale)
      head.quaternion.setFromUnitVectors(upright, axis)
      head.rotateY(rank*2.4)
      head.scale.setScalar(scale)
      seek(clamp((age-opens)/0.26, 0, 1))
    }
  })
  let lastWood = -1
  clock.seek = age => {
    const body = Math.min(1, age/settled)
    if (body !== lastWood) wood.seek(body, 0)
    lastWood = body
    for (const update of flowers) update(age)
  }
  return plant
}

// A rosette of deeply cut blades, with the lobes swept back towards
// the crown. The leafless scape extends a second time as the fruit ripens.
const dandelionLeaf: LeafRecipe = {
  ...calm(leaves.Pear, [0.19, 0.374, 0.086]), length: 4.28, breadth: 1.12, widest: 0.68,
  base: 0.65, tip: 0.84, petiole: 0.22, rake: -1.32, cup: 0.18, twist: 0.24, lobes: 0.76,
  veins: [0.075, 0.19, 0.31, 0.45, 0.58, 0.713, 0.867], spines: 0.19,
  margin: { count: 28, depth: 0.046, peak: 0.23 },
}

export function dandelionStem(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Dandelion')) {
  const plant = new T.Group()
  const leaves = Array.from({ length: 11 }, (_, i) => {
    const yaw = 0.75 + i*2.4
    const tilt = 1.31 + 0.196*cos(yaw) - 0.36*(i/10)**2 + 0.065*sin(5*i)
    const leaf = mountedLeaf(clock, form, dandelionLeaf, veins, light, i, yaw, tilt, 0.36+0.042*sin(3.5*i), 0.047*i-0.09)
    leaf.mount.name = 'Dandelion leaf '+i
    leaf.mount.position.set(0.06*sin(yaw), ground, 0.06*cos(yaw))
    plant.add(leaf.mount)
    return leaf
  })
  const stalk = bendingStalk(new T.MeshStandardMaterial({ color: 0x8eab46, roughness: 0.84 }), {
    radius: 0.055, length: 3.25, taper: 0.18,
    reach: age => 0.024 + 0.697*smoothstep(age, 0.24, 0.43) + 0.279*smoothstep(age, 0.78, 0.94),
    angle(distance, length, age) {
      const nod = smoothstep(age, 0.67, 0.786) - smoothstep(age, 0.79, 0.92)
      return -0.17*cos(1.62*distance) + (0.25 + 0.85*nod + 0.27*sin(PI*smoothstep(age, 0.4, 0.78)))*(distance/length)**3
    },
  })
  stalk.mesh.name = 'Dandelion scape'
  const { head, seek } = dandelionFlower(true, form)
  head.name = 'Dandelion head'
  const scape = new T.Group()
  scape.rotation.y = -0.75
  scape.add(stalk.mesh, head)
  plant.add(scape)
  clock.seek = age => {
    for (const leaf of leaves) leaf.seek(Math.min(1, age/0.43))
    stalk.mesh.visible = head.visible = age >= 0.205
    if (!head.visible) return
    stalk.seek(age)
    stalk.at(stalk.length(), head.position)
    head.quaternion.setFromUnitVectors(upright, stalk.tip)
    head.scale.setScalar(0.12 + 0.73*smoothstep(age, 0.205, 0.4))
    seek(clamp((age-0.4)/0.6, 0, 1))
  }
  return plant
}
