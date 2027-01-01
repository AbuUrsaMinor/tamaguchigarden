import * as T from 'three'
import { express, type Program, type Expression } from './program.ts'
import { daisyAt, globeAt, type Study } from './growth.ts'
import { blade, stalk } from './surfaces.ts'
import { unfolding } from './unfoldLeaf.ts'

const V = T.Vector3
const { sin, cos, PI, abs } = Math
const { smoothstep, lerp } = T.MathUtils
const turn = PI * (3 - Math.sqrt(5))
const up = new V(0, 1, 0)
const straw = new T.Color(0xb3944b)

function surface(colour: number, vertexColors = false) {
  return new T.MeshLambertMaterial({ color: colour, vertexColors, side: T.DoubleSide })
}

// Keep the small garden instances cheap. These surfaces are for one plant
// at inspection distance, using the same leaf hinges as the Moonveil study.
function basalLeaves(plant: T.Group, globe: boolean, distant: boolean, form: Expression) {
  const count = globe ? 7 : 10
  const leaves = Array.from({ length: count }, (_, i) => {
    const rank = i / (count - 1)
    const reach = (1.18 - rank * 0.53 + 0.13 * sin(i * 5)) * (1 + form.spread*0.68)
    const height = (globe ? 1.03 + rank * 0.92 : 0.19 + rank * 0.41) * (1 + form.lift)
    const path = new T.CubicBezierCurve3(new V(), new V(0, height * 0.51, 0.06),
      new V(0, height * 1.38, reach * 0.54), new V(0, height * (globe ? 0.77 : 0.64), reach))
    const geo = blade((t, x) => {
      const lobes = 1 + 0.075 * cos(42 * t + x) * x * x
      const width = globe ? 0.112 * (1 - t ** 2) ** 0.74
        : 0.204 * (0.075 + 0.925 * sin(PI * t ** 1.65) ** 0.57) * lobes
      const rib = 0.05 * Math.exp(-abs(x) * 15)
      const fold = rib + 0.23 * x * x + 0.17 * x * sin(5 * t + i)
      const tangent = path.getTangent(t)
      const normal = new V(0, tangent.z, -tangent.y)
      const section = new V(x * width, 0, 0).addScaledVector(normal, width * fold)
      if (globe) section.applyAxisAngle(tangent, t * 0.67 * sin(1.7 * i + t * 2))
      return path.getPoint(t).add(section)
    }, distant ? 2 : 12, distant ? 6 : 42)
    const uv = geo.attributes.uv
    const colors = []
    for (let j = 0; j < uv.count; j++) {
      const x = abs(uv.getX(j) * 2 - 1), t = uv.getY(j)
      const light = 0.46 + 0.56 * t + (x < 0.01 ? 0.35 : 0.09 * cos(t * 43 - x * 2))
      colors.push(light, light, light * (1 - x * 0.23))
    }
    geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    const tint = new T.Color(globe ? 0x387152 : 0x37652d).lerp(new T.Color(0x9dbd47), 0.25 + 0.51 * rank)
    const leaf = new T.Mesh(geo, surface(0xffffff, true))
    leaf.name = globe ? 'Strap leaf' : 'Rosette leaf'
    leaf.rotation.order = 'YXZ'
    leaf.rotation.y = (globe ? 1.68 : 1.24) + i * turn
    plant.add(leaf)
    const open = unfolding(geo, path, 0, undefined, true)
    const born = i === 1 ? -0.41 : (globe ? 2.45 : 1.95) * rank - 0.5
    return (day: number, dry: number) => {
      const progress = smoothstep(day, born, born + (globe ? 1.65 : 1.15))
      leaf.visible = progress > 0
      if (leaf.visible) open(progress, smoothstep(progress, 0, 0.23))
      leaf.rotation.x = dry * (globe ? 0.51 : 0.08) * (1 - rank * 0.5)
      leaf.material.color.copy(tint).lerp(straw, dry * (0.88 - rank * 0.34))
    }
  })
  return (day: number, dry: number) => leaves.forEach(move => move(day, dry))
}

export function meadowStudy(clock: Study, colour?: number, distant = false, program?: Program) {
  const plant = new T.Group()
  plant.position.y = -1.72
  const globe = colour === undefined
  const form = express(globe ? 'Purple globe' : 'Daisies', program)
  const leaves = basalLeaves(plant, globe, distant, form)
  const path = new T.CatmullRomCurve3(globe
    ? [new V(), new V(0.13, 0.92, 0.03), new V(0.22, 1.93, 0.1), new V(0.13, 2.85, 0)]
    : [new V(), new V(-0.15, 0.69, -0.02), new V(-0.22, 1.53, 0.07), new V(-0.15, 2.23, 0)])
  const tube = distant ? new T.TubeGeometry(path, 10, globe ? 0.042 : 0.028, 5)
    : stalk(path, globe ? 0.042 : 0.028, 0.4, [], 1, 128)
  const { tubularSegments, radialSegments } = tube.parameters
  const rest = tube.attributes.position.clone()
  const offset = new V()
  let previousRing = 0
  const stem = new T.Mesh(tube, surface(0x66823c))
  stem.name = 'Flower stalk'
  const head = new T.Group()
  head.name = 'Flower head'
  plant.add(stem, head)
  const flower = globe ? umbel(head, distant, form) : daisy(head, colour, distant, form)
  clock.seek = day => {
    const { bud, height, dry } = globe ? globeAt(day - 4) : daisyAt(day, 0)
    leaves(day, dry)
    stem.visible = head.visible = bud > 0
    // End the last full-thickness ring exactly inside the bud. Especially
    // at meadow resolution an extra ring could poke through a young head.
    path.getPointAt(height, head.position)
    const ring = Math.ceil(height * tubularSegments)
    const position = tube.attributes.position
    offset.copy(head.position).sub(path.getPointAt(ring / tubularSegments))
    for (let j = 0; j <= radialSegments; j++) {
      const old = previousRing * (radialSegments + 1) + j
      const end = ring * (radialSegments + 1) + j
      position.setXYZ(old, rest.getX(old), rest.getY(old), rest.getZ(old))
      position.setXYZ(end, rest.getX(end) + offset.x, rest.getY(end) + offset.y, rest.getZ(end) + offset.z)
    }
    previousRing = ring
    position.needsUpdate = true
    tube.setDrawRange(0, ring * radialSegments * 6)
    stem.material.color.setHex(0x66823c).lerp(straw, dry)
    head.quaternion.setFromUnitVectors(up, path.getTangentAt(height))
    if (head.visible) flower(day, bud, dry)
  }
  return plant
}

// Each lobe starts at the same socket throughout its life. Fold the green
// tips over the bud, then hinge them back as the flower clears the sheath.
function cover(head: T.Group, globe: boolean, distant: boolean) {
  const material = surface(0x658133)
  const geo = blade((t, x) => {
    const radius = sin(PI * t ** 0.78)
    const width = globe ? 0.117 : 0.102
    return new V(x * width * radius ** 0.71, t * (globe ? 0.65 : 0.47) - 0.055,
      (globe ? 0.179 : 0.163) * radius * (1 - 0.18 * x * x) + 0.029 * (1 - t))
  }, distant ? 2 : 8, distant ? 3 : 24)
  const lobes = Array.from({ length: globe ? 6 : 9 }, (_, i) => {
    const lobe = new T.Mesh(geo, material)
    lobe.name = globe ? 'sheath' : 'sepal'
    lobe.rotation.order = 'YXZ'
    lobe.rotation.y = i * 2 * PI / (globe ? 6 : 9)
    head.add(lobe)
    return lobe
  })
  return (bud: number, split: number, dry: number) => {
    material.color.setHex(0x72933b).lerp(straw, globe ? split : dry)
    lobes.forEach((lobe, i) => {
      lobe.scale.set(bud, bud * (1 - 0.41 * split), bud)
      lobe.rotation.x = split * (1.79 + 0.18 * sin(i * 4))
    })
  }
}

// A batch is rewritten in a fixed order on every seek, including replay.
function instances(parent: T.Group, name: string, geo: T.BufferGeometry, count: number) {
  const mesh = new T.InstancedMesh(geo, surface(0xffffff), count)
  mesh.name = name
  parent.add(mesh)
  const item = new T.Object3D()
  const tint = new T.Color()
  return (pose: (i: number, item: T.Object3D, colour: T.Color) => void) => {
    for (let i = 0; i < count; i++) {
      pose(i, item, tint)
      item.updateMatrix()
      mesh.setMatrixAt(i, item.matrix)
      mesh.setColorAt(i, tint)
    }
    mesh.instanceMatrix.needsUpdate = true
    mesh.instanceColor!.needsUpdate = true
    mesh.boundingSphere = null
  }
}

function daisy(head: T.Group, pigment: number, distant: boolean, form: Expression) {
  const sepals = cover(head, false, distant)
  const centre = new T.Mesh(new T.SphereGeometry(1, distant ? 8 : 28, distant ? 5 : 16), surface(0xe29216))
  centre.name = 'disc'
  head.add(centre)
  const grains = !distant && instances(head, 'Disc florets', new T.IcosahedronGeometry(1, 0), 138)
  const petal = blade((t, x) => {
    const w = form.width * form.outline(t, distant ? 4 : 24) * 0.118 * (0.25 + 0.75 * sin(PI * t ** 1.57) ** 0.45)
    const notch = (0.031 * x * x + 0.012 * cos(3 * PI * x)) * t ** 6
    const fluting = 0.005 * cos(3 * PI * x) + 0.033 * x * x
    return new V(x * w, fluting * sin(PI * t) + 0.074 * t * t - 0.042 * sin(t * PI), form.length * 0.79 * t - notch)
  }, distant ? 2 : 12, distant ? 4 : 24)
  const rays = instances(head, 'Ray petals', petal, form.count)
  const seed = new T.Color(0x724926)
  const inverse = new T.Quaternion()
  const fall = new V()
  return (day: number, bud: number, dry: number) => {
    const split = smoothstep(day, 2.58, 3.64)
    const { open } = daisyAt(day, 0)
    head.rotateX(0.94 * smoothstep(day, 2.63, 4.38) + dry * 0.83)
    inverse.copy(head.quaternion).invert()
    sepals(bud, split, dry)
    const radius = bud * (0.092 + open * 0.144)
    centre.position.y = radius * 0.54
    centre.scale.set(radius, 0.62 * radius, radius)
    centre.material.color.setHex(0xe29216).lerp(seed, dry)
    if (grains) grains((i, item, tint) => {
      const r = Math.sqrt((i + 0.5) / 138)
      item.position.set(r * cos(i * turn), 0.54 + 0.62 * Math.sqrt(1 - r * r), r * sin(i * turn)).multiplyScalar(radius)
      item.scale.setScalar(radius * (0.076 + 0.021 * sin(i * 3)))
      tint.setHex(i % 3 ? 0xffc13b : 0xe99311).lerp(seed, dry)
    })
    rays((i, item, tint) => {
      const inner = i % 2
      const angle = 2 * PI * i / form.count + 0.043 * sin(i * 9)
      const lag = inner * 0.18 + 0.052 * (1 + sin(i * 2))
      const spread = form.open(smoothstep(open, lag, 0.72 + lag))
      const drop = 0.5 + 0.5 * sin(i * 3)
      const shed = smoothstep(dry, 0.38 + 0.49 * drop, 0.79 + 0.21 * drop)
      item.position.set(sin(angle), 0, cos(angle)).multiplyScalar(radius * 0.78)
      item.position.y = radius * (0.18 + 0.13 * inner)
      item.rotation.set(lerp(-1.64, -0.02 - 0.21 * inner + 0.11 * sin(i * 7), spread) + dry * (1.25 + 0.25 * sin(i)),
        angle, 0.13 * sin(i * 3), 'YXZ')
      const length = lerp(0.37, form.size(i) * (1 - inner * 0.13 + 0.046 * sin(i * 4)), smoothstep(open, 0, 0.62 + lag))
      // Shed in a staggered sequence. Falling rays move down in world
      // space even though their original sockets tilt with the flower.
      if (shed) {
        fall.set(0.77 * sin(i * 7) * shed, -2.13 * shed ** 2, 0.53 * cos(i) * shed)
        item.position.add(fall.applyQuaternion(inverse))
        item.rotateX(shed * 2.7)
      }
      item.scale.set(0.36 + spread * 0.64, length, length)
        .multiplyScalar(bud * (1 - smoothstep(shed, 0.68, 1)))
      tint.setHex(pigment).multiplyScalar(0.93 + 0.11 * sin(i * 5)).lerp(straw, dry)
    })
  }
}

// The globe assembles from separate stalks. Each small flower rides its
// own tip and opens there, with the upper ones leading the lower ring.
function umbel(head: T.Group, distant: boolean, form: Expression) {
  const sheath = cover(head, true, distant)
  const count = form.count
  const violet = new T.Color(0x73335e)
  const direction = new V()
  const stalks = instances(head, 'Spokes', new T.CylinderGeometry(0.0037, 0.006, 1, 5).translate(0, 0.5, 0), count)
  const stars = instances(head, 'Florets', blade((t, x) => {
    const angle = x * PI
    const r = t * form.width * form.outline((x+1)/2, distant ? 12 : 36) * (0.033 + 0.046 * cos(3 * angle) ** 6)
    return new V(r * cos(angle), t * (0.031 + r * 0.47), r * sin(angle))
  }, distant ? 12 : 36, distant ? 1 : 3), count)
  const flowers = Array.from({ length: count }, (_, i) => {
    const polar = Math.acos(2 * (i + 0.5) / count - 1)
    return {
      polar, lag: polar * 0.35 + 0.22 * (1 + sin(i * 7)),
      length: form.size(i) * form.length * (0.54 + 0.035 * sin(13 * i)), tip: new V(),
      pigment: new T.Color(0x962d9e).lerp(new T.Color(0xf19bd8), 0.42 + 0.33 * sin(i * 12)).offsetHSL(form.hue, 0, 0),
    }
  })
  return (day: number, bud: number, dry: number) => {
    const { split } = globeAt(day - 4)
    head.rotateZ(dry * 0.42)
    sheath(bud, split, dry)
    stalks((i, item, tint) => {
      const { polar, lag, tip, length } = flowers[i]
      const fan = form.open(smoothstep(day, 3.76 + lag, 5.14 + lag))
      const angle = polar * (0.052 + 0.948 * fan)
      tip.set(cos(i * turn) * sin(angle), cos(angle), sin(i * turn) * sin(angle))
      item.quaternion.setFromUnitVectors(up, tip)
      item.scale.y = length * bud * (0.66 + 0.34 * fan)
      tip.multiplyScalar(item.scale.y)
      tint.setHex(0x648440).lerp(violet, fan).lerp(straw, dry)
    })
    stars((i, item, tint) => {
      const { tip, lag, pigment } = flowers[i]
      const open = smoothstep(day, 4.12 + lag, 5.52 + lag)
      const spent = smoothstep(dry, 0.06 + 0.22 * lag, 0.84 + 0.15 * sin(i))
      item.position.copy(tip)
      item.quaternion.setFromUnitVectors(up, direction.copy(tip).normalize())
      item.rotateY(i * turn)
      const width = bud * (0.26 + 0.74 * open) * (1 - 0.83 * spent)
      item.scale.set(width, bud * (1.65 - 0.65 * open - 0.63 * spent), width)
      tint.setHex(0x7d983f).lerp(pigment, smoothstep(day, 3.73 + lag, 4.93 + lag)).lerp(straw, spent)
    })
  }
}
