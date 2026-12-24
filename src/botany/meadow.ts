import * as T from 'three'
import { randomSequence } from './genome.ts'
import { ground } from './forestFloor.ts'

const { sin, cos, PI } = Math
const up = new T.Vector3(0, 1, 0)
const tau = PI * 2

// A curved, folded ribbon with a central crease. Width and tint vary from
// attachment to tip. The same cross sections work for blades and ray petals.
function ribbon(rows: number[][]) {
  const pos = [], colours = [], indices = []
  for (const [y, z, width, fold, tint] of rows) {
    for (const side of [-1, 0, 1]) {
      pos.push(side * width, y + Math.abs(side) * fold, z)
      const value = tint * (side === -1 ? 0.81 : side ? 1 : 0.93)
      colours.push(value, value, value)
      const i = pos.length / 3 - 1
      if (i >= 3 && side !== -1) indices.push(i - 4, i - 1, i, i - 4, i, i - 3)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setIndex(indices)
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
  geo.computeVertexNormals()
  return geo
}

// Each tiny six-pointed flower faces outwards from a radial stalk.
function floret() {
  const pos = [], colours = []
  for (let i = 0; i < 6; i++) {
    const a = i * tau / 6
    for (const [angle, r, h, light] of [
      [a, 0.02, 0.27, 0.12], [a-0.42, 0.045, 0.88, 0.58], [a+0.42, 0.045, 0.88, 0.44],
      [a-0.48, 0.046, 0.87, 0.69], [a, 0.14, 1, 1.65], [a+0.48, 0.046, 0.87, 0.58],
      [a-0.48, 0.046, 0.87, 0.69], [a+0.48, 0.046, 0.87, 0.58], [a, 0, 0.845, 0.24],
    ]) {
      pos.push(cos(angle)*r, h, sin(angle)*r)
      colours.push(light, light, light)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
  geo.computeVertexNormals()
  return geo
}

export function meadow(steps?: ((morning: number, ages?: number[]) => void)[]) {
  const rand = randomSequence(2199)
  const group = new T.Group()
  group.name = 'Meadow'
  const material = new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true })
  const plain = new T.MeshLambertMaterial()
  const item = new T.Object3D()
  function batch(geometry: T.BufferGeometry, capacity: number, surface = material) {
    const mesh = new T.InstancedMesh(geometry, surface, capacity)
    mesh.count = 0
    group.add(mesh)
    function add(at: T.Vector3, axis: T.Vector3, angle: number, w: number, h: number, d: number, colour: T.Color) {
      item.position.copy(at)
      item.quaternion.setFromUnitVectors(up, axis)
      item.rotateY(angle)
      item.scale.set(w, h, d)
      item.updateMatrix()
      mesh.setMatrixAt(mesh.count, item.matrix)
      mesh.setColorAt(mesh.count++, colour)
    }
    return Object.assign(add, { mesh })
  }
  const stem = batch(new T.CylinderGeometry(0.78, 1, 1, 6, 1, true), 256, plain)
  const leaf = batch(ribbon([[0,0,0.02,0,0.14],[0.44,0.12,0.08,0.03,0.44],
    [0.83,0.41,0.086,0.04,0.78],[1,0.79,0.051,0.019,0.94],[0.86,1,0,0,0.72]]), 1152)
  const rosette = batch(ribbon(Array.from({ length: 10 }, (_, j) => {
    const t = j/9
    return [sin(t*2.08), t**1.48, 0.083*sin(PI*t)**0.86, 0.021*sin(PI*t),
      0.2 + 0.76*t + 0.16*sin(t*PI)]
  })), 880)
  const ray = batch(ribbon([[0,0.08,0.03,0,0.48],[0.02,0.44,0.133,0.054,0.57],
    [0.1,0.76,0.178,0.086,0.91],[0.26,0.95,0.097,0.04,1.23],[0.29,1,0,0,1.04]]), 3000)
  const disc = batch(new T.SphereGeometry(1, 10, 6), 256, plain)
  const star = batch(floret(), 2200)
  const openings = [-1, 8.44, 1.8, 4.65, 6, 10.1, 2.4, 8.1]
  let globeIndex = 0
  function schedule(mesh: T.InstancedMesh, start: number, bloom: number) {
    if (!steps) return
    const index = globeIndex - 1
    // The local origin of every floret is the tip of its stalk. Extend the
    // upper florets first, keeping their angles and the stalk itself fixed.
    const end = mesh.count
    const bases = mesh.instanceMatrix.array.slice(start*16, end*16)
    const colours = mesh.instanceColor!.array.slice(start*3, end*3)
    const matrix = new T.Matrix4(), colour = new T.Color(), bud = new T.Color(0x779343)
    const scale = new T.Vector3()
    steps.push((morning, ages) => {
      const age = ages ? ages[index] : morning - bloom
      for (let i = start; i < end; i++) {
        const lag = (1 - (i-start)/(end-start)) * 0.62
        const open = T.MathUtils.smoothstep(age - lag, 0, 1.12) * (ages ? 1 - T.MathUtils.smoothstep(age, 6, 8) : 1)
        const size = 0.22 + 0.78*open
        matrix.fromArray(bases, (i-start)*16).scale(scale.setScalar(size))
        mesh.setMatrixAt(i, matrix)
        colour.fromArray(colours, (i-start)*3).lerp(bud, (1-open)**2)
        mesh.setColorAt(i, colour)
      }
      mesh.instanceMatrix.needsUpdate = true
      mesh.instanceColor!.needsUpdate = true
      mesh.boundingSphere = null
    })
  }
  function sprig(x: number, z: number, y: number, radius: number, colour: number, globe = false) {
    const tip = new T.Vector3(x, y, z)
    const foot = new T.Vector3(x + (rand()-0.5)*0.45, 0, z + (rand()-0.5)*0.18)
    foot.y = ground(foot.x, foot.z) - 0.07
    tip.y = Math.max(foot.y + 0.28, tip.y)
    const axis = tip.clone().sub(foot).normalize()
    const thickness = globe ? 0.016 : 0.0065
    stem(foot.clone().lerp(tip, 0.5), axis, 0, thickness, tip.distanceTo(foot), thickness, new T.Color(globe ? 0x63814d : 0x497134))
    for (let i = 0; i < 5; i++) {
      const length = Math.min(0.73, tip.distanceTo(foot)*0.51) * (0.32 + rand()*0.61)
      const at = foot.clone().lerp(tip, i * (globe ? 0.023 : 0.12))
      const green = new T.Color(0x24583e).lerp(new T.Color(0x85a63f), rand()*0.72)
      leaf(at, axis, i*2.4 + x*6, length, length, length*(0.43 + rand()*0.64), green)
    }
    const pigment = new T.Color(colour).multiplyScalar(globe ? 1.38 : 0.69 + 0.16*sin(x*27+z*17))
    if (globe) {
      const start = star.mesh.count
      // Equal-area spiral. Slight differences in stalk length break the outline.
      const count = Math.round(115 + radius*365)
      for (let i = 0; i < count; i++) {
        const a = i*2.39996, h = 2*(i+0.5)/count - 1, r = Math.sqrt(1-h*h)
        const normal = new T.Vector3(cos(a)*r, h, sin(a)*r)
        const size = radius*(0.9 + rand()*0.16)
        const c = pigment.clone().lerp(new T.Color(0xffc7ee), rand()**4*0.36)
        star(tip, normal, rand()*tau, size, size, size, c.multiplyScalar(0.69 + h*0.24 + rand()*0.4))
      }
      disc(tip, up, 0, radius*0.48, radius*0.47, radius*0.48, pigment.multiplyScalar(0.28))
      const bloom = openings[globeIndex++]
      schedule(star.mesh, start, bloom)
      schedule(disc.mesh, disc.mesh.count-1, bloom)
    } else {
      const face = new T.Vector3(rand()-0.5, 0.3 + rand()*0.73, 0.18 + rand()*0.92).normalize()
      const petals = 9 + Math.floor(6*rand())
      for (let i = 0; i < petals; i++) {
        const l = radius * (0.87 + rand()*0.23)
        ray(tip, face, (i+rand()*0.29)*tau/petals, l*1.12, l*(rand()*1.36 + 0.32), l, pigment)
      }
      disc(tip, face, 0, radius*0.31, radius*0.23, radius*0.31, new T.Color(0xef9421))
    }
  }
  for (const [x, y, z, r, c] of [
    [-1.23, 1.82, -1.02, 0.37, 0xb43083], [-0.42, 2.02, -1.43, 0.29, 0xad469c],
    [-1.57, 1.28, -0.77, 0.214, 0x97246c], [1.42, 1.93, -1.42, 0.248, 0xc2468f],
    [3.13, 1.5, -1.49, 0.36, 0x9e3788], [3.84, 1.12, -1.28, 0.29, 0xc04581],
    [-2.65, 1.04, -1.64, 0.21, 0x97378c], [-4.02, 1.55, -1.47, 0.28, 0x9d3789],
  ]) sprig(x, z, y, r, c, true)

  // Each drift shares one pigment. Leave the rock and mushrooms clear.
  const cream = 0xfff1cc, cornflower = 0x7487cc, honey = 0xf6a736, rose = 0xd9536b
  for (const [x, z, y, spread, radius, count, colour] of [
    [-1.36,-1.23,0.66,0.67,0.13,10,honey], [-0.53,-1.69,0.78,0.86,0.078,13,cream],
    [0.03,-1.46,0.48,0.62,0.1,12,cornflower], [1.52,-0.83,0.51,0.39,0.12,9,rose],
    [1.24,-0.14,0.17,0.54,0.079,8,cream], [-1.5,0.49,-0.17,0.5,0.085,7,cornflower],
    [-1.26,2.88,-1.29,0.8,0.118,10,cream], [-0.84,3.24,-1.62,0.6,0.098,8,honey],
    [1.31,2.98,-1.19,0.65,0.094,12,cornflower], [0.63,3.44,-1.84,0.66,0.11,7,rose],
    [-2.55,-0.22,0.48,0.76,0.15,13,rose], [2.94,-0.85,0.59,0.61,0.13,14,honey],
    [3.04,0.17,0.26,0.91,0.125,14,cream], [3.74,0.1,0.41,1.06,0.11,12,rose],
    [-3.52,-0.15,0.2,0.9,0.135,10,cream], [-3.98,0.84,0.19,0.9,0.13,12,honey],
    [2.55,1.29,-0.22,0.92,0.12,12,rose], [-2.42,1.07,-0.28,1.06,0.118,13,honey],
  ]) {
    for (let i = 0; i < count; i++) {
      const dx = (rand()-0.5)*spread, dz = (rand()-0.5)*0.43
      sprig(x+dx, z+dz, y + (rand()-0.43)*0.56, radius*(0.59+rand()*0.55), colour)
    }
  }
  // Low rosettes spill into the foreground and break up the bare earth.
  for (let i = 0; i < 75; i++) {
    const x = (rand()-0.5)*6.7, z = 2.54 + rand()*1.12
    const base = new T.Vector3(x, ground(x, z) - 0.04, z)
    for (let j = 0; j < 11; j++) {
      const length = (0.13 + rand()*0.38)*(Math.abs(x) < 0.52 ? 0.58 : 1)
      const green = new T.Color(0x244d38).lerp(new T.Color(0x90ae42), rand()*0.84)
      rosette(base, up, j*2.4+x, length*(1.08+0.38*sin(x*12)), length, length*(0.52+rand()), green)
    }
  }
  return group
}
