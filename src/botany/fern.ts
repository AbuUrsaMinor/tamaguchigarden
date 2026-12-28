import * as T from 'three'
import { express, type Program, type Expression } from './program.ts'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { type Fern, randomSequence } from './genome.ts'
import { foldingFrond, type Attachment } from './unfurl.ts'
import { blade, stalk } from './surfaces.ts'
import { silverfrondAt, type FernAge, type Study } from './growth.ts'
import { individual, tissue } from '../rendering/tissue.ts'

const V = T.Vector3
const { sin, cos, PI, abs } = Math
const front = new V(0, 0, 1)
const tau = PI * 2

// One indexed surface per crown for the hundreds of small leaflets.
export class Leaflets {
  attachments: Attachment[] = []
  positions: number[] = []
  uv: number[] = []
  indices: number[] = []

  strip(origin: T.Vector3, tip: T.Vector3, width: number, bend: number, roll: number, teeth: number, rows: number, form?: Expression) {
    const axis = tip.clone().sub(origin).normalize()
    const side = new V().crossVectors(front, axis).normalize().applyAxisAngle(axis, roll)
    const normal = new V().crossVectors(axis, side)
    const point = new V()
    const start = this.positions.length / 3
    const columns = rows > 10 ? 5 : 3
    for (let j = 0; j <= rows; j++) {
      const t = j / rows
      const w = width * (form ? form.width * form.outline(t, rows) : 1) * (0.012 + sin(PI * (0.16 + 0.84 * t)) ** 0.76)
      const curve = bend * t * (1 - t)
      for (let i = 0; i < columns; i++) {
        const x = 2 * i / (columns - 1) - 1
        const tooth = j % 2 ? teeth : 0
        point.lerpVectors(origin, tip, t).addScaledVector(side, curve + w * x * (1 - tooth))
          .addScaledVector(normal, w * (0.24 * (1 - abs(x)) + 0.14 * sin(7 * t) * x) + curve * 0.4)
          .addScaledVector(axis, w * abs(x) * (0.32 - tooth))
        this.positions.push(point.x, point.y, point.z)
        this.uv.push((x + 1) / 2, t)
        if (j && i) {
          const k = start + columns * j + i
          this.indices.push(k - columns - 1, k - 1, k, k - columns - 1, k, k - columns)
        }
      }
    }
  }

  geometry() {
    const geo = new T.BufferGeometry()
    geo.setIndex(this.indices)
    geo.setAttribute('position', new T.Float32BufferAttribute(this.positions, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(this.uv, 2))
    geo.computeVertexNormals()
    return geo
  }
}

function centralPath() {
  const points = Array.from({ length: 49 }, (_, i) => {
    const t = i / 48
    return new V(0.06 - 0.37 * sin(PI * t * 0.7), -1.68 + 3.24 * t, 0.11 + 0.94 * t)
  })
  return new T.CatmullRomCurve3(points)
}

export function fern(g: Fern, veins: T.Texture, light: T.IUniform<number>, study?: Study, program?: Program) {
  const form = express('Silverfrond', program, g.pairs)
  const youngPairs = 19 + form.count - g.pairs
  g = { ...g, pairs: form.count,
    spread: T.MathUtils.clamp(g.spread + form.spread*100, 15, 95),
    arch: T.MathUtils.clamp(g.arch + form.lift*100, 5, 95) }
  const plant = new T.Group()
  const fanGroup = new T.Group()
  fanGroup.name = 'Outer fronds'
  plant.add(fanGroup)
  const rand = randomSequence(g.seed)
  const steps: ((age: FernAge) => void)[] = []
  const stems: T.BufferGeometry[] = []
  const leaves = new Leaflets()
  const leaf = tissue(g, 'leaf', veins, light)
  const green = tissue(g, 'stem', veins, light)
  // Two levels at most, with at most 1,600 terminal strips across the mature fronds.
  const secondary = Math.min(7, Math.floor(1600 / (g.fronds * g.pairs * 4)))

  function divide(leaves: Leaflets, path: T.Curve<T.Vector3>, depth: number, length: number, pairs: number,
    width: number, start: number, young = false, primary = true) {
    for (let j = 0; j < pairs; j++) {
      for (const sign of [-1, 1]) {
        const t = start + (1 - start) * (j + (sign > 0 ? 0.48 : 0.23)) / pairs
        const u = (t - start) / (1 - start)
        const envelope = (0.36 + 0.64 * sin(PI * (u ** 0.68))) * (1 - u ** 4)
        const first = leaves.positions.length / 3
        const size = form.size(j) * length * (0.065 + envelope) * (0.91 + 0.14 * rand())
        const base = path.getPoint(t)
        const tangent = path.getTangent(t)
        const lateral = new V().crossVectors(front, tangent).normalize().multiplyScalar(sign)
        const sweep = g.sweep * 0.012 + 0.44 * u ** 3
        const roll = sin(t * 7 + sign) * g.twist * 0.007
        lateral.applyAxisAngle(tangent, roll)
        const tip = base.clone().addScaledVector(lateral, cos(sweep) * size)
          .addScaledVector(tangent, sin(sweep) * size)
        const w = width * (0.27 + 0.73 * envelope)
        if (depth > 1) {
          leaves.strip(base, tip, 0.009, 0, roll, 0, 5)
          const count = young ? 3 : secondary
          divide(leaves, new T.LineCurve3(base, tip), depth - 1, w * 1.52, count, size * 0.47 / count, 0.055, false, false)
        } else {
          leaves.strip(base, tip, w, sign * size * 0.41, roll, g.teeth * 0.003, depth === g.division ? 18 : 6, form)
        }
        if (primary && (study || young)) {
          leaves.attachments.push({ first, count: leaves.positions.length / 3 - first, t, twist: roll })
        }
      }
    }
    if (primary) {
      // The final small blade follows the rib right into the core of the roll.
      const first = leaves.positions.length / 3
      leaves.strip(path.getPoint(0.94), path.getPoint(1), 0.032, 0.018, 0, g.teeth * 0.002, 18)
      if (study || young) {
        for (let j = 0; j <= 18; j++) {
          leaves.attachments.push({ first: first + j * 5, count: 5, t: 0.94 + 0.06 * j / 18 })
        }
      }
    }
  }

  function broadBlade(path: T.CatmullRomCurve3, size: number, phase: number, start: number) {
    return blade((t, x) => {
      const s = start + (1 - start) * t
      const axis = path.getTangent(s)
      const lateral = new V().crossVectors(front, axis).normalize()
        .applyAxisAngle(axis, g.twist * 0.009 * sin(5 * t + phase))
      const w = size * form.width * form.outline(t, 96) * (0.25 + 0.006 * g.breadth) * sin(PI * t ** 0.76) ** 0.76
      const lobes = 1 - g.teeth * 0.0037 * (0.5 + 0.5 * cos(g.pairs * tau * t + x)) ** 2
      return path.getPoint(s).addScaledVector(lateral, w * x * lobes)
        .addScaledVector(front, w * (0.19 * abs(x) + 0.1 * x * sin(t * 26) + 0.055 * cos(t * 56)))
    }, 12, 96)
  }

  function bindBlade(fold: ReturnType<typeof foldingFrond>, geo: T.BufferGeometry, strips: Leaflets, start: number, phase = 0) {
    if (geo instanceof T.PlaneGeometry) {
      // One attachment per transverse row on an undivided blade.
      const count = geo.parameters.widthSegments + 1
      fold.bind(geo, Array.from({ length: geo.parameters.heightSegments + 1 }, (_, j) => {
        const u = geo.attributes.uv.getY(j * count)
        return { first: j * count, count, t: start + (1 - start) * u, twist: g.twist * 0.009 * sin(5 * u + phase) }
      }))
    } else fold.bind(geo, strips.attachments)
  }

  for (let i = 0; i < g.fronds; i++) {
    const fan = 2 * i / (g.fronds - 1) - 1 + (rand() - 0.5) * 0.17
    const side = fan < 0 ? -1 : 1
    const extent = abs(fan)
    const spread = g.spread / 100
    const arch = g.arch / 100
    const length = (3.89 - extent * (1.38 + 0.36 * (1 - spread))) * (0.86 + 0.18 * rand())
    const slope = 0.038 + extent * (0.13 + spread * 0.62)
    const bend = 0.04 + extent * (0.56 + 1.55 * arch) * (0.84 + rand() * 0.34)
    const phase = rand() * tau
    const depth = (i % 2 ? -1 : 1) * (0.37 + 0.88 * rand())
    const points = Array.from({ length: 19 }, (_, j) => {
      const t = j / 18
      return new V(
        0.06 * fan + side * length * (cos(slope) - cos(slope + t * bend)) / bend + 0.12 * sin(6 * t + phase) * t,
        -1.71 + length * (sin(slope + t * bend) - sin(slope)) / bend,
        depth * t + g.twist * 0.0022 * sin(t * 5 + phase) * t,
      )
    })
    const path = new T.CatmullRomCurve3(points)
    const size = length * form.length * g.reach * 0.00175
    const shaft = stalk(path, 0.024, 0.36, [], 0.97, study ? 128 : 44)
    const strips = study ? new Leaflets() : leaves
    const broad = g.division === 0 ? broadBlade(path, size, phase, 0.18) : undefined
    if (!broad) divide(strips, path, g.division, size, g.pairs, length * (0.16 + g.breadth * 0.0048) / g.pairs, 0.17)
    if (!study) {
      stems.push(shaft)
      if (broad) plant.add(new T.Mesh(broad, leaf))
      continue
    }
    const surface = individual(leaf)
    const mature = broad ?? strips.geometry()
    const fold = foldingFrond(path, -side, 0)
    fold.shaft(shaft)
    bindBlade(fold, mature, strips, 0.18, phase)
    const part = articulated(fanGroup, [new T.Mesh(shaft, green), new T.Mesh(mature, surface)])
    steps.push(({ fronds }) => {
      const { size, open, dry, droop } = fronds[i]
      // Pay out the bare stalk first. The emerging bud keeps its own
      // diameter instead of scaling up with the entire frond.
      fold.open(0.15 * size + 0.85 * form.open(open))
      part(size > 0, -side * droop, 0.44 * (1 - size))
      surface.uniforms.decay.value = dry
    })
  }

  // The new growth emerges from a short overlapping crown of scales.
  for (let i = 0; i < 17; i++) {
    const a = i * 2.4
    const base = new V(0.035 * sin(a), -1.82, 0.035 * cos(a))
    const tip = new V(0.17 * sin(a), -1.5 + 0.19 * rand(), 0.17 * cos(a))
    leaves.strip(base, tip, 0.064, 0.03, a, 0.15, 8)
  }
  const fresh = tissue(g, 'stem', veins, light)
  fresh.uniforms.fernTone.value.z = 2
  const young = centralPath()
  const blades = new Leaflets()
  if (g.division) divide(blades, young, g.division, 0.315*form.length, youngPairs, 0.07, 0.29, true)
  const tipLeaves = g.division ? blades.geometry() : broadBlade(young, 0.315*form.length, 0, 0.29)
  tipLeaves.name = 'Fiddlehead blade'
  const rachis = stalk(young, 0.044, 0.29, [0.52], 0.974, 192)
  const fold = foldingFrond(young, 1, 0.11)
  fold.shaft(rachis)
  bindBlade(fold, tipLeaves, blades, 0.29)
  const centre = new T.Mesh(rachis, fresh)
  const contact = new T.Object3D()
  contact.name = 'Unrolling edge'
  centre.add(contact)
  const part = articulated(plant, [centre, new T.Mesh(tipLeaves, leaf)])
  const crown = new T.Mesh(leaves.geometry(), leaf)
  plant.add(crown)
  function unfurl(open: number) {
    young.getPointAt(fold.open(open), contact.position)
    fresh.uniforms.fernTone.value.z = 2 - open
  }
  if (study) {
    study.seek = (day, thirst) => {
      const age = silverfrondAt(g, day, thirst)
      steps.forEach(step => step(age))
      unfurl(form.open(age.opening))
      part(true, thirst * 0.37)
      crown.scale.setScalar(age.crown)
      crown.position.y = -1.72 * (1 - age.crown)
    }
  } else {
    plant.add(new T.Mesh(mergeGeometries(stems), green))
  }
  const bounds = new T.Box3().setFromObject(plant)
  const halfWidth = Math.max(bounds.max.x, -bounds.min.x)
  plant.scale.setScalar(Math.min(1, 1.81 / halfWidth, 2.02 / bounds.max.y))
  if (study) plant.position.y = -1.72 * (1 - plant.scale.y)
  else unfurl(g.unfold / 100)
  return plant
}

function articulated(plant: T.Group, meshes: T.Mesh[]) {
  const pivot = new T.Group()
  pivot.position.y = -1.72
  for (const mesh of meshes) {
    mesh.position.y = 1.72
    pivot.add(mesh)
  }
  plant.add(pivot)
  return (visible: boolean, tilt: number, buried = 0) => {
    pivot.position.y = -1.72 - buried
    pivot.visible = visible
    pivot.rotation.z = tilt
  }
}
