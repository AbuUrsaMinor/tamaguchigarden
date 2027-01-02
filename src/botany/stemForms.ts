import { inheritedLeaf } from './inheritedLeaf.ts'
import { express, type Expression } from './program.ts'
import * as T from 'three'
import { bladeStudy } from './bladeStudy.ts'
import { compoundLeaf, dividedFrond } from './compoundLeaf.ts'
import { Leaflets } from './fern.ts'
import { openingAge, tulipFlower } from './flower.ts'
import { idleClock, type Study } from './growth.ts'
import { leaves, type LeafRecipe, type LeafSurface } from './leafRecipe.ts'
import { extension, stems, type Shoot } from './stemRecipe.ts'
import { shootTube } from './stemStudy.ts'
import { stalk } from './surfaces.ts'

const V = T.Vector3
const { smoothstep, lerp } = T.MathUtils
const { PI, sin, cos } = Math
const upright = new V(0, 1, 0)
const ground = -1.72

export const roseLeaf: LeafRecipe = {
  ...leaves.Walnut,
  length: 1.65, breadth: 1.04, widest: 0.44, tip: 1.24, cup: 0.19, twist: 0.19,
  division: { pairs: 2, angle: 1.01, axis: 2.26 },
  margin: { count: 13, depth: 0.081, peak: 0.8 },
  surface: { ...leaves.Walnut.surface, pigment: [0.178, 0.394, 0.149], vein: [0.54, 0.705, 0.32],
    midrib: 0.56, sideVeins: 0.26, mottling: 0.48, sheen: 0.34 },
}

// Each frond traces an arc in its own plane. The front pair spread low
// over the soil while the tallest blade arches back from the centre.
const crownFronds = [
  { x: -0.15, z: -0.07, yaw: -0.19, tilt: -0.22, lean: -0.25, bend: -0.75, length: 3.51, breadth: 1.21, pairs: 13, birth: -0.12, end: 0.68 },
  { x: 0.15, z: -0.05, yaw: 0.32, tilt: 0.14, lean: 0.25, bend: 1.08, length: 3.23, breadth: 1.19, pairs: 12, birth: 0.01, end: 0.77 },
  { x: -0.095, z: -0.23, yaw: 0.31, tilt: -0.355, lean: -0.14, bend: 0.61, length: 4.12, breadth: 1.38, pairs: 15, birth: 0.14, end: 1 },
  { x: -0.11, z: 0.1, yaw: 0.57, tilt: 0.29, lean: -0.49, bend: -1.56, length: 2.46, breadth: 1.07, pairs: 9, birth: 0.29, end: 0.87 },
  { x: 0.12, z: 0.13, yaw: -0.72, tilt: 0.54, lean: 0.37, bend: 1.59, length: 2.32, breadth: 1.03, pairs: 9, birth: 0.42, end: 0.96 },
]

export function fernCrown(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Fern')) {
  const crown = new T.Group()
  crown.position.y = ground
  const scales = new Leaflets()
  for (let i = 0; i < 17; i++) {
    const angle = 2.4*i
    const tip = new V(0.26*sin(angle), 0.23 + 0.1*sin(7*i), 0.26*cos(angle))
    scales.strip(new V(0, -0.07, 0), tip, 0.063, 0.04, angle, 0.08, 9)
  }
  crown.add(new T.Mesh(scales.geometry(), new T.MeshLambertMaterial({ color: 0x746733, side: T.DoubleSide })))
  const steps = crownFronds.map(({ x, z, yaw, tilt, lean, bend, length, breadth, pairs, birth, end }, i) => {
    const surface: LeafSurface = {
      ...leaves.Fern.surface, pigment: [0.19, 0.4, 0.115], vein: [0.63, 0.74, 0.31],
    }
    const recipe = inheritedLeaf({ ...leaves.Fern, length, breadth: breadth*form.size(i), rake: 0.52, surface }, form)
    const point = new V()
    const path = new T.CatmullRomCurve3(Array.from({ length: 49 }, (_, j) => {
      if (!j) return point.clone()
      const t = (j-0.5)/48
      const angle = lean*(1 + form.spread) + bend*(1 - 0.5*form.lift)*t**1.68 + 0.057*sin(10*t + i)
      return point.addScaledVector(new V(sin(angle), cos(angle), 0), recipe.length/48).clone()
    }))
    const local = idleClock(clock.border)
    const frond = dividedFrond(recipe, veins, light, local, { path, curl: -Math.sign(lean), pairs: Math.round(pairs*form.count/15) })
    frond.name = 'Frond '+i
    frond.rotation.set(tilt, yaw, 0)
    crown.add(frond)
    return (age: number) => {
      frond.visible = age > birth
      if (!frond.visible) return
      // Bring the wound tip up through the soil at its own diameter. The
      // first quarter of the roll pays out as stalk before any pinnae open.
      const phase = T.MathUtils.clamp((age-birth)/(end-birth), 0, 1)
      const rise = smoothstep(phase, 0, 0.14)
      // Start inside the thick centre of the soil plug, clear of its underside.
      frond.position.set(x, -Math.min(0.39, 0.1*recipe.length + 0.1)*(1-rise), z*rise)
      const stalk = 0.23*smoothstep(phase, 0.04, 0.34)
      const open = stalk + 0.77*smoothstep(phase, 0.29, 1)
      // Young coils catch the light above the darker, open blades.
      const fresh = 1 - smoothstep(open, 0.23, 0.94)
      surface.pigment[0] = 0.16 + 0.16*fresh
      surface.pigment[1] = 0.37 + 0.14*fresh
      local.seek(form.open(open), 0)
    }
  })
  clock.seek = age => steps.forEach(seek => seek(age))
  return crown
}

function orientBetween(mesh: T.Object3D, base: T.Vector3, tip: T.Vector3) {
  const direction = new V().subVectors(tip, base)
  mesh.position.copy(base).lerp(tip, 0.5)
  mesh.scale.y = direction.length()
  if (mesh.scale.y > 0) mesh.quaternion.setFromUnitVectors(upright, direction.normalize())
}

const internodes = [
  { length: 0.96, start: 0.21, end: 0.79 },
  { length: 0.78, start: 0.12, end: 0.64 },
  { length: 0.66, start: 0.09, end: 0.51 },
]

// A new band of stem length lifts all the existing joints above it.
// The upper nodes appear first, with the longer basal section gaining
// most of its length later in the sequence.
export function grassJoint(age: number, node: number) {
  let height = 0
  for (let i = 0; i <= node; i++) {
    const { length, start, end } = internodes[i]
    height += length*(0.085 + 0.915*smoothstep(age, start, end))
  }
  return height
}

export function grassStem(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Grass')) {
  const tuft = new T.Group()
  const steps: ((age: number) => void)[] = []
  const culmMaterial = new T.MeshStandardMaterial({ color: 0x72954b, roughness: 0.83 })
  const collarMaterial = new T.MeshStandardMaterial({ color: 0x99ac66, roughness: 0.88 })
  const sheathMaterial = new T.MeshStandardMaterial({ color: 0x567c37, roughness: 0.81, side: T.DoubleSide })
  const collar = new T.SphereGeometry(0.038, 12, 6)
  // Vary the height, lean and birth time of shoots from one tuft.
  for (const [index, [x, z, lean, height, birth]] of [
    [-0.08, -0.07, -0.26, 1.18, 0],
    [0.03, -0.18, 0.21, 1, 0.13],
    [-0.24, 0.19, -0.47, 0.69, 0.2],
    [0.23, 0.23, 0.46, 0.69, 0.31],
    [-0.15, 0.29, -0.32, 0.47, 0.43],
    [0.26, -0.07, 0.39, 0.79, 0.19],
    [-0.28, -0.03, -0.37, 0.82, 0.25],
    [0.07, 0.31, 0.14, 0.52, 0.38],
  ].slice(0, form.count).entries()) {
    const shoot = new T.Group()
    shoot.position.set(x, ground, z)
    shoot.rotation.z = -lean*(1 + form.spread)
    tuft.add(shoot)
    const at = (y: number) => new V(lean*0.095*y*y, y*height, 0.08*sin(y))
    const row = internodes.map((_, node) => {
      const radius = 0.028 - 0.003*node
      const stem = new T.Mesh(new T.CylinderGeometry(radius*0.93, radius, 1, 12), culmMaterial)
      const sheath = new T.Mesh(new T.CylinderGeometry(radius*1.36, radius*1.01, 1, 14, 1, true,
        node%2 ? 0.56 : PI+0.56, 2*PI-1.12), sheathMaterial)
      const ring = new T.Mesh(collar, collarMaterial)
      ring.scale.setScalar(radius/0.033)
      ring.scale.y *= 0.45
      const leafClock = idleClock(clock.border)
      const leaf = bladeStudy(inheritedLeaf({ ...leaves.Grass, length: (1.65 - 0.32*node)*height*form.size(node),
        breadth: (0.157 - 0.029*node)*height, cup: 0.67 }, form), veins, light, leafClock, index*3+node, 72)
      const socket = new T.Group()
      socket.name = 'Grass joint ' + node
      socket.rotation.set(0.1, (node % 2)*PI + index*0.29 + 0.2, (node%2 ? -1 : 1)*0.3, 'YXZ')
      leaf.position.y = 2.35
      socket.add(leaf)
      shoot.add(stem, sheath, ring, socket)
      return { stem, sheath, ring, socket, leafClock }
    })
    steps.push(age => {
      const local = (age - birth)/(1 - birth)
      shoot.visible = local >= 0
      if (!shoot.visible) return
      let base = at(0)
      for (const [node, { stem, sheath, ring, socket, leafClock }] of row.entries()) {
        const joint = at(grassJoint(local, node))
        orientBetween(stem, base, joint)
        const foot = base.clone().lerp(joint, 0.23)
        orientBetween(sheath, foot, joint)
        ring.position.copy(joint)
        socket.position.copy(joint)
        const born = node*0.093
        socket.visible = local >= born
        leafClock.seek(form.open(smoothstep(local, born, born+0.42)), 0)
        base = joint
      }
    })
  }
  clock.seek = age => steps.forEach(seek => seek(age))
  return tuft
}

function runnerCrown(parent: Study, form: Expression, position: T.Vector3, start: number, size: number, veins: T.Texture, light: T.IUniform<number>) {
  const crown = new T.Group()
  crown.position.copy(position)
  const recipe = { ...leaves.Clover, breadth: 1.26, length: 1.32,
    division: { pairs: 1, angle: 1.05, axis: 1.55 }, notch: undefined,
    surface: { ...leaves.Clover.surface, chevron: 0, pigment: [0.24, 0.43, 0.115] as [number, number, number] },
    margin: { count: 15, depth: 0.042, peak: 0.72 } }
  const fans = Array.from({ length: form.count }, (_, i) => {
    const clock = idleClock(parent.border)
    const stalks = compoundLeaf(inheritedLeaf(recipe, form), veins, light, clock)
    const mount = new T.Group()
    mount.scale.setScalar(size*(1 - i*0.105)*form.size(i))
    mount.rotation.set(0.38, 2.4*i + start*3.1, 0.47 + 0.14*i + 0.44*form.spread, 'YXZ')
    stalks.position.y += 2.35
    mount.add(stalks)
    crown.add(mount)
    return { mount, clock }
  })
  return {
    mesh: crown,
    seek(age: number) {
      crown.visible = age >= start
      for (const [i, fan] of fans.entries()) {
        const born = start + i*0.045
        fan.mount.visible = age >= born
        fan.clock.seek(form.open(smoothstep(age, born, born + 0.24)), 0)
      }
    },
  }
}

export function runnerStem(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Runner')) {
  const group = new T.Group()
  const path = new T.CatmullRomCurve3([
    new V(-1.13, ground+0.08, 0.09), new V(-0.74, ground+0.24, 0.04),
    new V(-0.18, ground+0.09, 0.06), new V(0.43, ground+0.23, 0.24),
    new V(1.13, ground+0.065, 0.16),
  ])
  const runner: Shoot = { path, depth: 0, nodes: 2, start: 0.14, duration: 0.59,
    heading: 0, parent: -1, joint: 0, rank: 0 }
  const material = new T.MeshLambertMaterial({ vertexColors: true, color: 0xb89154 })
  const tube = shootTube({ ...stems.Soft, taper: 0.09 }, runner, 0.038, material, clock.border)
  tube.mesh.name = 'Runner'
  group.add(tube.mesh)
  const rootMaterial = new T.MeshStandardMaterial({ color: 0xa18456, roughness: 0.95 })
  const plants = [0, 0.5, 1].map((station, i) => {
    const position = path.getPointAt(station)
    const reached = runner.start + station*runner.duration
    const birth = i ? reached + 0.047 : 0
    const plant = runnerCrown(clock, form, position, birth, [0.51, 0.43, 0.34][i], veins, light)
    plant.mesh.name = i ? 'Daughter crown ' + i : 'Parent crown'
    group.add(plant.mesh)
    const roots = i ? [0.15, 2.8, 4.75].map(angle => {
      const path = new T.CatmullRomCurve3([new V(), new V(cos(angle)*0.047,-0.09,sin(angle)*0.047),
        new V(cos(angle)*0.105,-0.26,sin(angle)*0.105)])
      const mesh = new T.Mesh(stalk(path, 0.013, 0.2, [], 0.83, 16), rootMaterial)
      mesh.position.copy(position)
      group.add(mesh)
      return mesh
    }) : []
    return { plant, roots, reached, birth }
  })
  clock.seek = age => {
    tube.seek(age)
    for (const { plant, roots, reached, birth } of plants) {
      plant.seek(age)
      const growth = smoothstep(age, reached, birth+0.09)
      for (const root of roots) {
        root.visible = growth > 0
        root.scale.setScalar(growth)
      }
    }
  }
  return group
}

// Wrap the base of the blade itself around the stem. Both leaf skins
// continue into the clasp, and the rest of the blade peels away from it.
function tulipClasp(geometry: T.BufferGeometry, side: number, lean: number) {
  const { position, anatomy, uv } = geometry.attributes
  const peeled = new V()
  const tilt = new T.Euler(0.06, 0, -side*lean)
  return (girth: number, foot: T.Vector3) => {
    for (let k = 0; k < position.count; k++) {
      const t = uv.getY(k)
      const release = smoothstep(t, 0.008, 0.132)
      const skin = anatomy.getZ(k)
      peeled.fromBufferAttribute(position, k)
      peeled.y += 2.35
      peeled.applyEuler(tilt)
      peeled.x = side*Math.max(girth + 0.013 + 0.002*skin, side*peeled.x + girth + 0.012)
      if (release < 1) {
        const from = 1.21*(2*uv.getX(k) - 1)
        const to = Math.atan2(-side*peeled.z, side*peeled.x)
        const angle = lerp(from, to, release)
        const radius = lerp(girth + 0.007 + 0.004*skin, Math.hypot(peeled.x, peeled.z), release)
        peeled.set(
          side*radius*cos(angle) + foot.x*(1 - release),
          lerp(foot.y + 0.2*t, peeled.y, release),
          -side*radius*sin(angle) + foot.z*(1 - release),
        )
      }
      position.setXYZ(k, peeled.x, peeled.y, peeled.z)
    }
    position.needsUpdate = true
    geometry.computeVertexNormals()
    geometry.boundingSphere = null
  }
}

export function tulipStem(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Tulip')) {
  const group = new T.Group()
  const path = new T.CatmullRomCurve3([new V(-0.1, ground, 0), new V(0.05, -0.87, 0.04),
    new V(0.15, 0.37, 0.06), new V(-0.05, 1.38, 0.03)])
  const shoot: Shoot = { path, depth: 0, nodes: 3, start: -0.04, duration: 0.83, heading: 0,
    parent: -1, joint: 0, rank: 0 }
  const green = new T.MeshLambertMaterial({ vertexColors: true, color: 0xd2e6a8 })
  const stem = shootTube({ ...stems.Soft, taper: 0.26 }, shoot, 0.075, green, clock.border)
  stem.mesh.name = 'Tulip stem'
  group.add(stem.mesh)
  // The blade starts partway around the stem, with a flush base and no petiole.
  const recipe: LeafRecipe = { ...leaves.Grass, basal: false, petiole: 0,
    length: 2.48, breadth: 0.66, widest: 0.27, base: 0.16, tip: 1.23, cup: 0.33, twist: 0.23,
    surface: { ...leaves.Grass.surface, pigment: [0.36, 0.55, 0.36], midrib: 0.43, sideVeins: 0.04 } }
  const leavesOnStem = [0.12, 0.25, 0.39].map((u, i) => {
    const leafClock = idleClock(clock.border)
    const leaf = bladeStudy(inheritedLeaf({ ...recipe, length: recipe.length*(1 - 0.19*i), breadth: recipe.breadth*(1 - 0.15*i) }, form),
      veins, light, leafClock, i, 96)
    leaf.children[0].visible = false
    const joint = new T.Group()
    const blade = leaf.children[1] as T.Mesh<T.BufferGeometry>
    blade.name = 'Tulip leaf'
    const wrap = tulipClasp(blade.geometry, i%2 ? 1 : -1, 0.57 - i*0.064)
    const turn = new T.Quaternion().setFromAxisAngle(upright, [0.33, -0.3, 1.14][i])
    joint.add(leaf)
    group.add(joint)
    return { u, joint, leafClock, wrap, turn, birth: 0.036 + i*0.097 }
  })
  const { head: bud, seek: bloom } = tulipFlower(form, clock.border ? 2 : 1)
  bud.name = 'Closed bud'
  group.add(bud)
  const foot = new V()
  const inverse = new T.Quaternion()
  const length = path.getLength()
  clock.seek = age => {
    stem.seek(age)
    const reach = extension(shoot, age)
    for (const { u, joint, leafClock, wrap, turn, birth } of leavesOnStem) {
      joint.visible = age >= birth
      if (!joint.visible) continue
      const station = Math.min(reach, u)
      const open = smoothstep(age, birth, birth+0.45)
      const base = Math.max(0, station - lerp(0.05, 0.1, open)/length)
      path.getPointAt(station, joint.position)
      joint.quaternion.setFromUnitVectors(upright, path.getTangentAt(station)).multiply(turn)
      path.getPointAt(base, foot).sub(joint.position).applyQuaternion(inverse.copy(joint.quaternion).invert())
      leafClock.seek(open, 0)
      wrap(stem.girth(base, age, reach), foot)
    }
    bud.visible = age > 0.64
    path.getPointAt(reach, bud.position)
    bud.quaternion.setFromUnitVectors(upright, path.getTangentAt(reach))
    const fill = smoothstep(age, 0.64, 0.8)
    bud.scale.set(0.24 + 0.76*fill, 0.18 + 0.82*fill, 0.24 + 0.76*fill)
    const opening = openingAge(age)
    bud.rotateX(0.37*smoothstep(opening, 0, 1))
    bloom(opening)
  }
  return group
}
