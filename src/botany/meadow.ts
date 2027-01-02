import * as T from 'three'
import { express, type Program, type Programs } from './program.ts'
import { randomSequence } from './genome.ts'
import { meadowStudy } from './meadowStudy.ts'
import { daisyAt, type Study } from './growth.ts'
import type { Planting } from './gardenStudy.ts'
import { blade } from './surfaces.ts'
import { unfoldingInstances } from './unfoldLeaf.ts'
import { borderWidth, onStone } from './border.ts'
import { ground } from './forestFloor.ts'

const { sin, PI } = Math
const { smoothstep } = T.MathUtils

type MeadowStep = (day: number, ages?: number[]) => void

const cream = 0xfff1cc, cornflower = 0x7487cc, honey = 0xf6a736, rose = 0xd9536b
export const daisyColours = { Cream: cream, Honey: honey, Blue: cornflower, Rose: rose }

// The gardener picks the daisy's colour. Let inherited pigment vary the
// shade within that choice, even after a large hue mutation.
export function daisyShade(program?: Program) {
  return 0.055 * Math.sin(2 * PI * express('Daisies', program).hue)
}

// Feed a single low-resolution copy of each gallery plant through the
// planting sites. Flexible surfaces share a vertex buffer. Repeated parts
// of the flower head share a draw call, even across different bloom ages.
function field(group: T.Group, globe: boolean, capacity: number, program?: Program) {
  const clock: Study = { seek() {} }
  const model = meadowStudy(clock, globe ? undefined : 0xffffff, true, program)
  const head = model.getObjectByName('Flower head')!
  const foliage = model.children.filter((o): o is T.Mesh<T.BufferGeometry, T.MeshLambertMaterial> => o instanceof T.Mesh)
  const vertices = capacity * foliage.reduce((sum, mesh) => sum + mesh.geometry.attributes.position.count, 0)
  const indices = capacity * foliage.reduce((sum, mesh) => sum + mesh.geometry.index!.count, 0)
  const surface = new T.BufferGeometry()
  const position = new T.BufferAttribute(new Float32Array(vertices * 3), 3)
  const colour = new T.BufferAttribute(new Float32Array(vertices * 3), 3)
  const faces = new T.BufferAttribute(new Uint32Array(indices), 1)
  surface.setAttribute('position', position)
  surface.setAttribute('color', colour)
  surface.setIndex(faces)
  surface.setDrawRange(0, 0)
  const material = new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true })
  const shoots = new T.Mesh(surface, material)
  shoots.name = globe ? 'Globe shoots' : 'Daisy shoots'
  group.add(shoots)
  const parts = head.children as T.Mesh<T.BufferGeometry, T.MeshLambertMaterial>[]
  const batches = new Map<T.BufferGeometry, T.InstancedMesh>()
  const plain = new T.MeshLambertMaterial({ side: T.DoubleSide })
  for (const part of parts) {
    if (batches.has(part.geometry)) continue
    const copies = part instanceof T.InstancedMesh ? part.count : parts.filter(p => p.geometry === part.geometry).length
    const batch = new T.InstancedMesh(part.geometry, plain, capacity * copies)
    batch.count = 0
    batch.name = part.name
    batch.setColorAt(0, new T.Color())
    batches.set(part.geometry, batch)
    group.add(batch)
  }
  const point = new T.Vector3(), tint = new T.Color(), matrix = new T.Matrix4()
  let vertex = 0, index = 0
  return {
    begin() {
      vertex = index = 0
      for (const batch of batches.values()) batch.count = 0
    },
    place(day: number, root: T.Vector3, angle: number, height: number, radius: number, pigment: T.Color, leafLight = 1) {
      clock.seek(day, 0)
      model.position.copy(root)
      model.rotation.y = angle
      model.scale.setScalar(height / (globe ? 2.85 : 2.23))
      head.scale.setScalar(radius / (globe ? 0.6 : 0.95) / model.scale.y)
      model.updateMatrixWorld(true)
      for (const mesh of foliage) {
        if (!mesh.visible) continue
        const geo = mesh.geometry
        const count = Math.min(geo.index!.count, geo.drawRange.count)
        for (let j = 0; j < count; j++) faces.setX(index++, vertex + geo.index!.getX(j))
        const { position: local, color } = geo.attributes
        for (let j = 0; j < local.count; j++) {
          point.fromBufferAttribute(local, j).applyMatrix4(mesh.matrixWorld)
          position.setXYZ(vertex, point.x, point.y, point.z)
          tint.copy(mesh.material.color)
          if (color) tint.multiplyScalar(color.getY(j) * leafLight)
          colour.setXYZ(vertex++, tint.r, tint.g, tint.b)
        }
      }
      if (!head.visible) return
      for (const part of parts) {
        const batch = batches.get(part.geometry)!
        if (part instanceof T.InstancedMesh) {
          for (let i = 0; i < part.count; i++) {
            part.getMatrixAt(i, matrix)
            if (matrix.elements[0] === 0 && matrix.elements[1] === 0 && matrix.elements[2] === 0) continue
            part.getColorAt(i, tint)
            if (!globe) tint.multiply(pigment)
            batch.setMatrixAt(batch.count, matrix.premultiply(part.matrixWorld))
            batch.setColorAt(batch.count++, tint)
          }
        } else {
          batch.setMatrixAt(batch.count, part.matrixWorld)
          batch.setColorAt(batch.count++, part.material.color)
        }
      }
    },
    finish() {
      // Clear unused tails so jumps and rewinds produce identical buffers.
      position.array.fill(0, vertex * 3)
      colour.array.fill(0, vertex * 3)
      faces.array.fill(0, index)
      surface.setDrawRange(0, index)
      surface.computeVertexNormals()
      surface.boundingSphere = null
      position.needsUpdate = colour.needsUpdate = faces.needsUpdate = true
      for (const batch of batches.values()) {
        batch.instanceMatrix.array.fill(0, batch.count * 16)
        batch.instanceColor!.array.fill(0, batch.count * 3)
        batch.instanceMatrix.needsUpdate = batch.instanceColor!.needsUpdate = true
        batch.boundingSphere = null
      }
    },
  }
}

export function meadow(clock?: MeadowStep[], sample?: 'Rosette', plot?: Planting, programs: Programs = {}) {
  const form = express('Rosette', programs.Rosette)
  // Keep successive blades between their neighbours even in a tight spiral.
  const turn = 2.4 + 0.34*form.spread
  const extraLeaves = randomSequence((plot?.meadowSeed ?? 2199) ^ 127)
  const rand = randomSequence(plot?.meadowSeed ?? 2199)
  const group = new T.Group()
  group.name = 'Meadow'
  const material = new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true })
  const item = new T.Object3D()
  const path = new T.CubicBezierCurve3(new T.Vector3(), new T.Vector3(0, 0.67, 0.26),
    new T.Vector3(0, 1.21, 0.61), new T.Vector3(0, 0.87, 1))
  const geometry = blade((t, x) => {
    const width = form.width * form.outline(t, sample ? 72 : 9) * 0.084 * sin(PI*t)**0.86
    const tangent = path.getTangent(t)
    // A raised rib and fine pleats follow the same fold as the blade.
    const rib = sample ? 0.108*Math.exp(-32*x*x) + 0.016*sin(23*x + t) : 0
    const fold = width * (Math.abs(x)*0.43 + x*0.4*sin(5*t) + rib)
    return path.getPoint(t).add(new T.Vector3(x*width, tangent.z*fold, -tangent.y*fold))
  }, sample ? 32 : 2, sample ? 72 : 9)
  const { uv } = geometry.attributes
  const colours = []
  for (let i = 0; i < uv.count; ++i) {
    const t = uv.getY(i)
    const side = Math.abs(uv.getX(i) - 0.5)
    const value = (0.24 + 0.76*t + 0.19*sin(t*PI)) * (side === 0 ? 1.35 : side === 0.5 ? 1.18 : 0.93)
    const vein = sample ? 0.08*Math.cos(55*side - 3*t) + 0.04*sin(101*side + 4*t) : 0
    colours.push(value + vein, value + vein, value + 0.5*vein)
  }
  geometry.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
  const { leaves: rosettes, unfold } = unfoldingInstances(geometry, path, material, (sample ? 1 : 75)*form.count)
  rosettes.name = 'Rosettes'
  rosettes.count = 0
  if (plot) rosettes.setColorAt(0, new T.Color())
  group.add(rosettes)
  function rosette(index: number, at: T.Vector3, angle: number, w: number, h: number, d: number, colour: T.Color, progress: number) {
    item.position.copy(at)
    item.rotation.set(0.35*(1-progress), angle, 0, 'YXZ')
    unfold(rosettes.count, form.open(progress))
    item.scale.set(w, h*form.length*(1+form.lift), d*form.length).multiplyScalar(form.size(index))
    item.updateMatrix()
    rosettes.setMatrixAt(rosettes.count, item.matrix)
    rosettes.setColorAt(rosettes.count++, colour)
  }
  const openings = [-1, 8.44, 1.8, 4.65, 6, 10.1, 2.4, 8.1]

  if (sample) {
    const centre = new T.Vector3()
    const blades = Array.from({ length: form.count }, () => ({
      length: 0.75 + rand()*0.72, spread: 0.54 + rand()*0.66,
      green: new T.Color(0x244d38).lerp(new T.Color(0x90ae42), rand()*0.84),
    }))
    clock?.push(age => {
      rosettes.count = 0
      blades.forEach(({ length, spread, green }, j) => {
        const progress = smoothstep(age, j*(0.65/(form.count-1)) - 0.13, j*(0.65/(form.count-1)) + 0.35)
        if (progress) rosette(j, centre, j*turn + 0.32, length*1.36, length, length*spread, green, progress)
      })
      rosettes.morphTexture!.needsUpdate = true
      rosettes.instanceMatrix.needsUpdate = true
      rosettes.instanceColor!.needsUpdate = true
      rosettes.instanceMatrix.array.fill(0, rosettes.count * 16)
      rosettes.instanceColor!.array.fill(0, rosettes.count * 3)
      rosettes.boundingSphere = null
    })

    return group
  }
  const globes = field(group, true, openings.length, programs['Purple globe'])
  const daisies = field(group, false, 196, programs.Daisies)
  const daisyHue = daisyShade(programs.Daisies)
  const steps: MeadowStep[] = []
  let globeIndex = 0, daisyIndex = 0
  function sprig(x: number, z: number, y: number, radius: number, tint: number, globe = false) {
    const foot = new T.Vector3(x + (rand()-0.5)*0.45, 0, z + (rand()-0.5)*0.18)
    if (plot && onStone(foot.x, foot.z)) foot.z -= 1.15
    foot.y = ground(foot.x, foot.z) - 0.025
    const height = Math.max(0.28, y - foot.y)
    const pigment = new T.Color(tint)
    if (plot) pigment.multiplyScalar(0.54 + 0.24*smoothstep(x, -5, -1))
    if (!globe && daisyHue) pigment.offsetHSL(daisyHue, 0, 0)
    // Keep the original seed sequence for the next site. The old meadow
    // drew three traits per leaf, then floret or petal traits between placements.
    const angle = rand() * 1.45 - 0.72
    for (let i = 1; i < 15; i++) rand()
    if (globe) {
      const index = globeIndex++
      for (let i = 0; i < 4 * Math.round(115 + radius*365); i++) rand()
      steps.push((day, ages) => {
        if (plot) {
          const age = (day - plot.globeBirths[index]) / 5
          if (age >= 0) globes.place(age, foot, angle, height, radius, pigment)
          return
        }
        const age = ages ? ages[index] : day - openings[index]
        globes.place(Math.max(0, age + 4), foot, angle, height, radius, pigment)
      })
    } else {
      const index = daisyIndex++
      for (let i = 0; i < 3; i++) rand()
      const petals = 9 + Math.floor(6*rand())
      for (let i = 0; i < petals * 3; i++) rand()
      // Two overlapping waves of seedlings fill the gaps left by spent flowers.
      const birth = plot ? rand() * 49 : 0
      const leafLight = plot ? 0.26 + 0.24*smoothstep(x, -5, -1) : 1
      steps.push(day => {
        if (plot && day < birth) return
        const age = plot ? ((day - birth) / (5 + index % 3)) % 10 : clock ? daisyAt(day, index).day : 5
        daisies.place(age, foot, angle, height, radius, pigment, leafLight)
      })
    }
  }

  for (const [x, y, z, r, c] of [
    [-1.23, 1.82, -1.02, 0.37, 0xb43083], [-0.42, 2.02, -1.43, 0.29, 0xad469c],
    [-1.57, 1.28, -0.77, 0.214, 0x97246c],
    // Leave room for the clematis above the late flowers in the wider bed.
    [plot ? 0.58 : 1.42, 1.93, plot ? -2.05 : -1.42, 0.248, 0xc2468f],
    [3.13, 1.5, -1.49, 0.36, 0x9e3788], [3.84, 1.12, -1.28, 0.29, 0xc04581],
    [-2.65, 1.04, -1.64, 0.21, 0x97378c], [-4.02, 1.55, -1.47, 0.28, 0x9d3789],
  ]) sprig(x, z, y, r, c, true)

  // Each drift shares one pigment. Leave the rock and mushrooms clear.
  const drifts = [
    [-1.36,-1.23,0.66,0.67,0.13,10,honey], [-0.53,-1.69,0.78,0.86,0.078,13,cream],
    [0.03,-1.46,0.48,0.62,0.1,12,cornflower], [1.52,-0.83,0.51,0.39,0.12,9,rose],
    [1.24,-0.14,0.17,0.54,0.079,8,cream], [-1.5,0.49,-0.17,0.5,0.085,7,cornflower],
    [-1.26,2.88,-1.29,0.8,0.118,10,cream], [-0.84,3.24,-1.62,0.6,0.098,8,honey],
    [1.31,2.98,-1.19,0.65,0.094,12,cornflower], [0.63,3.44,-1.84,0.66,0.11,7,rose],
    [-2.55,-0.22,0.48,0.76,0.15,13,rose], [2.94,-0.85,plot ? 0.22 : 0.59,0.61,0.13,14,honey],
    [3.04,0.17,0.26,0.91,0.125,14,cream],
    // The wider border redistributes the outer drifts while keeping the
    // site counts and random draws of the original clearing.
    ...(plot ? [
      [5.12,-0.61,0.49,1.08,0.11,12,rose], [-3.21,-0.92,0.07,0.91,0.11,10,cream],
      [-5.13,1.77,-0.18,0.77,0.11,12,cornflower], [3.89,2.38,-0.38,1.2,0.12,12,cream],
      [-2.64,1.98,-0.27,0.97,0.1,13,honey],
    ] : [
      [3.74,0.1,0.41,1.06,0.11,12,rose], [-3.52,-0.15,0.2,0.9,0.135,10,cream],
      [-3.98,0.84,0.19,0.9,0.13,12,honey], [2.55,1.29,-0.22,0.92,0.12,12,rose],
      [-2.42,1.07,-0.28,1.06,0.118,13,honey],
    ]),
  ]
  for (const [x, z, y, spread, radius, count, colour] of drifts) {
    for (let i = 0; i < count; i++) {
      const dx = (rand()-0.5)*spread, dz = (rand()-0.5)*0.43
      sprig(x+dx, z+dz, y + (rand()-0.43)*0.56, radius*(0.59+rand()*0.55), colour)
    }
  }
  // Low rosettes spill into the foreground and break up the bare earth.
  for (let i = 0; i < 75; i++) {
    const x = (rand()-0.5)*(plot ? borderWidth : 6.7), z = 2.54 + rand()*1.12
    const base = new T.Vector3(x, ground(x, z) - 0.04, z)
    // Consume the founder's eleven leaf samples at every site so an edit
    // cannot move the rest of the patch. Extra leaves have their own stream.
    for (let j = 0; j < Math.max(11, form.count); j++) {
      const sampleLeaf = j < 11 ? rand : extraLeaves
      const length = (0.13 + sampleLeaf()*0.38)*(Math.abs(x) < 0.52 ? 0.58 : 1)
      const green = new T.Color(0x244d38).lerp(new T.Color(0x90ae42), sampleLeaf()*0.84)
      const depth = length * (0.52 + sampleLeaf())
      if (j >= form.count) continue
      const place = (progress: number) => rosette(j, base, j*turn+x, length*(1.08+0.38*sin(x*12)), length, depth, green, progress)
      if (plot) {
        const birth = i % 13 + j * 1.4
        steps.push(day => {
          if (day > birth) place(smoothstep(day, birth, birth + 6))
        })
      } else place(1)
    }
  }
  function seek(day: number, ages?: number[]) {
    daisies.begin()
    globes.begin()
    if (plot) rosettes.count = 0
    for (const step of steps) step(day, ages)
    if (plot) {
      rosettes.morphTexture!.needsUpdate = true
      rosettes.instanceMatrix.needsUpdate = true
      if (rosettes.instanceColor) rosettes.instanceColor.needsUpdate = true
      rosettes.boundingSphere = null
    }
    daisies.finish()
    globes.finish()
  }
  if (clock) clock.push(seek)
  else seek(1, openings.map(() => 3))
  return group
}
