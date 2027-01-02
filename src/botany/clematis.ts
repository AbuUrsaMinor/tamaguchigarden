import { express, type Expression } from './program.ts'
import * as T from 'three'
import { idleClock, type Study } from './growth.ts'
import { leaves, type LeafRecipe } from './leafRecipe.ts'
import { stems, stemPlan } from './stemRecipe.ts'
import { stemStudy } from './stemStudy.ts'

const { PI, sin, cos, exp } = Math
const { smoothstep, lerp } = T.MathUtils
const V = T.Vector3
const up = new V(0, 1, 0)
const turn = PI*(3-Math.sqrt(5))

// The same eight sepals enclose the bud and form the star. The outward
// face has a green keel. The carmine bar is on the folded inner face.
function sepal(form: Expression, head: T.Group, i: number, small: boolean, inside: T.Material, outside: T.Material) {
  // Both views integrate the same bends along the rib. Only the number
  // of samples across each sepal changes on the vine.
  const rows = 48, columns = small ? 16 : 48
  const blade = new T.PlaneGeometry(1, 1, columns, rows)
  const { position } = blade.attributes
  const lining = new T.BufferGeometry()
  lining.setIndex(blade.index)
  lining.setAttribute('position', position)
  lining.setAttribute('normal', blade.attributes.normal)
  const paint = new T.BufferAttribute(new Float32Array(position.count*3), 3)
  const backing = new T.BufferAttribute(new Float32Array(position.count*3), 3)
  blade.setAttribute('color', paint)
  lining.setAttribute('color', backing)
  const face = new T.Mesh(blade, inside), back = new T.Mesh(lining, outside)
  face.name = 'Clematis sepal '+i
  back.name = 'Clematis keel '+i
  const inner = i%2
  const phase = i*turn
  back.rotation.y = face.rotation.y = i*2*PI/form.count + 0.21
  head.add(face, back)
  const ivory = new T.Color(0xffdeee), silk = new T.Color(0xd3a6e5), stripe = new T.Color(0xae124e)
  const green = new T.Color(0x77904f), blush = new T.Color(0xeab6d3), tint = new T.Color()
  if (form.hue) for (const colour of [silk, stripe, blush]) colour.offsetHSL(form.hue, 0, 0)
  const size = form.size(i)*form.length
  const foot = 0.084 - 0.009*inner
  let previous = foot
  const ribs = Array.from({ length: rows+1 }, (_, j) => {
    const t = j/rows
    const radius = (foot + (0.193-0.017*inner)*(1-exp(-10*t)))*(1-t**1.95)
    const dr = radius-previous, dy = j ? 0.88/rows : 0
    previous = radius
    const width = Math.sqrt(form.width)*form.outline(t, rows)*(0.297 + 0.011*sin(phase) - 0.008*inner)*sin(PI*t)**0.91*(0.92+0.12*t)
    const span = Math.hypot(dr, dy)
    for (let k = 0; k <= columns; k++) {
      const x = 2*k/columns-1
      const vein = 0.049*cos(36*x + 1.7*t) + 0.028*sin(69*x + 1.8*t + phase)
      const band = exp(-10*x*x)*(0.85 - 0.12*cos(16*x) + 0.08*sin(PI*t))
      const index = (rows-j)*(columns+1)+k
      tint.copy(silk).lerp(ivory, 0.34 + 0.45*x**6).lerp(stripe, band)
        .multiplyScalar((0.83 + vein + 0.04*sin(phase))*(0.6 + 0.4*smoothstep(t, 0, 0.48)))
      paint.setXYZ(index, tint.r, tint.g, tint.b)
      tint.copy(blush).lerp(green, 0.16 + 0.73*exp(-8*x*x) + 0.09*(1-t))
        .multiplyScalar(0.82 + vein - 0.26*x**8 + 0.12*t)
      backing.setXYZ(index, tint.r, tint.g, tint.b)
    }
    const flat = 1.51 + 0.37*form.spread - 0.44*form.lift - 0.17*inner + 0.38*t**3 + 0.063*sin(6*t+phase) - 0.29*exp(-9*t)
    return { t, width, span, flat, closed: Math.atan2(dr, dy) }
  })
  let last = -1
  return (age: number) => {
    const delay = 0.028*inner + 0.01*(1+sin(phase))
    const time = T.MathUtils.clamp((age-delay)/(0.88 + 0.033*inner), 0, 1)
    if (time === last) return
    last = time
    let r = foot, y = 0
    ribs.forEach(({ t, width, span, closed, flat }, j) => {
      const open = smoothstep(time, 0.08*(1-t), 1-0.19*t)
      const angle = lerp(closed, flat, open)
      const length = span*lerp(1, size, open)
      r += length*sin(angle)
      y += length*cos(angle)
      const unfold = smoothstep(time, 0.04*(1-t), 0.67)*smoothstep(t, 0, 0.18)
      const twist = (0.17*(1-open) + 0.048*open*sin(phase))*t
      for (let k = 0; k <= columns; k++) {
        const x = 2*k/columns-1
        const a = 0.418*x*8/form.count
        const edge = 0.017*x**4*sin(29*t+phase+2*x) + 0.012*sin(8*t+phase)*x
        const pleat = (0.024*x*x + 0.022*(1-exp(-22*x*x)) - 0.005*(1-cos(14*x)) + edge)*sin(PI*t)
        const lift = pleat*unfold
        const across = lerp(r*sin(a)*(1-open*t**5), x*width, unfold)
        const reach = lerp(r*cos(a), r, unfold) - lift*cos(angle)
        position.setXYZ((rows-j)*(columns+1)+k, across*cos(twist) + reach*sin(twist),
          y + lift*sin(angle), reach*cos(twist) - across*sin(twist))
      }
    })
    position.needsUpdate = true
    blade.computeVertexNormals()
    blade.boundingSphere = lining.boundingSphere = null
  }
}

// The outer filaments splay first. Each anther remains seated at the
// moving end of its own filament as the centre opens into a brush.
function stamens(head: T.Group, small: boolean) {
  const count = 88
  const threads = new T.InstancedMesh(new T.CylinderGeometry(0.0038, 0.006, 1, small ? 4 : 7).translate(0, 0.5, 0),
    new T.MeshStandardMaterial({ color: 0xffe6ca, roughness: 0.92 }), count)
  const tips = new T.InstancedMesh(new T.SphereGeometry(1, small ? 6 : 12, small ? 4 : 8),
    new T.MeshStandardMaterial({ roughness: 0.94 }), count)
  threads.name = 'Clematis filaments'
  tips.name = 'Clematis anthers'
  head.add(threads, tips)
  const crimson = new T.Color(0x8e1536), gold = new T.Color(0xffbf72)
  const parts = Array.from({ length: count }, (_, i) => {
    const ring = Math.sqrt((i+0.5)/count)
    const a = i*turn
    tips.setColorAt(i, crimson.clone().lerp(gold, 0.12 + 0.08*sin(7*i) + 0.63*(1-ring)**4))
    return { ring, a, length: 0.227-0.033*ring + 0.023*sin(i*7) }
  })
  const frame = new T.Object3D(), axis = new V()
  return (age: number) => {
    parts.forEach(({ ring, a, length }, i) => {
      const open = smoothstep(age, 0.27 + 0.22*(1-ring), 1 - 0.16*ring)
      frame.position.set(0.076*ring*sin(a), 0.036, 0.076*ring*cos(a))
      frame.rotation.set(ring*(0.17 + 0.92*open), a, 0, 'YXZ')
      frame.scale.set(1, length, 1)
      frame.updateMatrix()
      threads.setMatrixAt(i, frame.matrix)
      axis.copy(up).applyQuaternion(frame.quaternion)
      frame.position.addScaledVector(axis, length + 0.024)
      frame.scale.set(0.009, 0.034, 0.011)
      frame.updateMatrix()
      tips.setMatrixAt(i, frame.matrix)
    })
    threads.instanceMatrix.needsUpdate = tips.instanceMatrix.needsUpdate = true
    threads.boundingSphere = tips.boundingSphere = null
  }
}

export function clematisFlower(small = false, form = express('Clematis')) {
  const head = new T.Group()
  const seat = new T.Mesh(new T.SphereGeometry(1, 20, 12), new T.MeshStandardMaterial({ color: 0x9ca653 }))
  seat.scale.set(0.094, 0.058, 0.094)
  head.add(seat)
  const inside = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.87, side: T.BackSide, emissive: 0x311020 })
  const outside = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.93 })
  const blades = Array.from({ length: form.count }, (_, i) => sepal(form, head, i, small, inside, outside))
  const centre = stamens(head, small)
  function seek(age: number) {
    for (const update of blades) update(form.open(age))
    centre(age)
  }
  return { head, seek }
}

const vine = {
  ...stems.Soft, nodes: 7, length: 3.58, heading: 0.42, sway: 0.5, turn: 185, opposite: true,
  petioleGrip: { x: 0.29, z: -0.42, radius: 0.076, height: 3.52 },
  leaf: 1.08, thickness: 0.045, bark: 0.36,
}
const foliage: LeafRecipe = {
  ...leaves.Pear, length: 2.26, breadth: 1.24, cup: 0.15, twist: 0.17, petiole: 0.22,
  division: { pairs: 1, angle: 0.99, axis: 0.92 },
  surface: { ...leaves.Pear.surface!, pigment: [0.16, 0.35, 0.12], midrib: 0.56, sideVeins: 0.32 },
}

export function clematisStem(veins: T.Texture, light: T.IUniform<number>, clock: Study, form = express('Clematis')) {
  const shoots = stemPlan(vine)
  const wood = idleClock(clock.border)
  const plant = stemStudy(vine, foliage, veins, light, wood, shoots, form)
  const green = new T.MeshLambertMaterial({ color: 0x82944c })
  const flowers = [
    { node: 5, end: [-0.87, 0.99, 0.5], direction: [-0.36, 0.37, 1], size: 0.83, born: 0.56, opens: 0.71 },
    { node: 3, end: [0.97, -0.18, 0.62], direction: [0.54, 0.5, 0.96], size: 0.75, born: 0.6, opens: 0.79 },
    { node: 7, end: [0.68, 1.68, 0.54], direction: [0.48, 0.89, 0.44], size: 0.67, born: 0.64, opens: 0.955 },
  ].map(({ node, direction, end, size, born, opens }) => {
    const start = shoots[0].path.getPointAt(node/vine.nodes)
    const tip = new V().fromArray(end)
    const face = new V().fromArray(direction).normalize()
    const path = new T.CubicBezierCurve3(start, start.clone().lerp(tip, 0.4).add(new V(0, 0.13, -0.02)),
      tip.clone().addScaledVector(face, -0.31), tip)
    const segments = 80, sides = 8
    const stalk = new T.Mesh(new T.TubeGeometry(path, segments, 0.017, sides), green)
    stalk.name = 'Clematis stalk '+node
    const { head, seek } = clematisFlower(true, form)
    head.name = 'Clematis '+node
    plant.add(stalk, head)
    const tangent = new V()
    return (age: number) => {
      stalk.visible = head.visible = age > born
      if (!head.visible) return
      const reach = smoothstep(age, born, opens)
      stalk.geometry.setDrawRange(0, Math.ceil(reach*segments)*sides*6)
      path.getPointAt(reach, head.position)
      path.getTangentAt(reach, tangent)
      head.quaternion.setFromUnitVectors(up, tangent)
      head.rotateY(node*turn)
      head.scale.setScalar(size*(0.09+0.91*smoothstep(reach, 0.08, 1)))
      seek(T.MathUtils.clamp((age-opens)/0.28, 0, 1))
    }
  })
  let last = -1
  clock.seek = age => {
    const body = Math.min(1, age/0.55)
    if (body !== last) wood.seek(body, 0)
    last = body
    for (const update of flowers) update(age)
  }
  return plant
}
