import * as T from 'three'
import { tintStalk, tissue } from '../rendering/tissue.ts'
import { bladeStudy } from './bladeStudy.ts'
import { Leaflets } from './fern.ts'
import { moonveil, silverfrond } from './genome.ts'
import type { Study } from './growth.ts'
import type { LeafRecipe } from './leafRecipe.ts'
import { stalk } from './surfaces.ts'
import { foldingFrond } from './unfurl.ts'

const V = T.Vector3
const { smoothstep } = T.MathUtils
const { PI, sin, cos } = Math

function outlineMaterial(material: T.ShaderMaterial, silhouette: T.IUniform<boolean>) {
  material.defines.STUDY_OUTLINE = 1
  material.uniforms.silhouette = silhouette
  return material
}

// One leaflet recipe repeated at explicit joints. One pair plus a terminal
// leaflet can all share the same joint. Further pairs occupy a longer axis.
export function compoundLeaf(g: LeafRecipe, veins: T.Texture, light: T.IUniform<number>, clock: Study, rows?: number) {
  const group = new T.Group()
  group.position.y = -2.35
  const { pairs, angle, axis } = g.division!
  const silhouette = { value: false }
  const path = new T.CubicBezierCurve3(new V(-0.15, 0, 0), new V(0.17, axis*0.4, -0.07),
    new V(-0.13, axis*0.65, 0.1), new V(0, axis, 0))
  const petiole = tintStalk(tissue(moonveil, 'stem', veins, light), g.surface)
  const stem = new T.Mesh(stalk(path, 0.041, 0.22, [], 1, clock.border ? 12 : 44), outlineMaterial(petiole, silhouette))
  group.add(stem)
  const parts = Array.from({ length: 2*pairs + 1 }, (_, index) => {
    const rank = Math.floor(index / 2)
    const side = rank === pairs ? 0 : index % 2 ? 1 : -1
    // Reserve half a step for the terminal blade, regardless of pair count.
    const station = pairs === 1 || !side ? 1 : 0.18 + rank*0.82/(pairs - 0.5)
    const joint = path.getPoint(station)
    const study: Study = { border: clock.border, seek() {} }
    const leaflet = bladeStudy(g, veins, light, study, index, rows)
    const size = pairs === 1 ? 1 : 0.89 + 0.1*sin(PI*rank/pairs)
    leaflet.scale.setScalar(size)
    group.add(leaflet)
    return { joint, leaflet, study, side, station, rank }
  })
  clock.shapeLeaf = (next, outline) => {
    silhouette.value = outline
    for (const { study } of parts) study.shapeLeaf!(next, outline)
  }
  clock.seek = age => {
    stem.scale.y = 0.16 + 0.84*smoothstep(age, 0, 0.57)
    for (const { joint, leaflet, study, side, station, rank } of parts) {
      const start = pairs === 1 ? 0.05 + side*0.045 : 0.30*station + side*0.022
      const local = smoothstep(age, start, 0.89 + 0.11*station)
      const open = smoothstep(age, start, start + 0.57)
      leaflet.position.copy(joint).multiply(stem.scale)
      const spread = angle + (pairs === 1 ? 0 : 0.15 - 0.28*rank/pairs)
      leaflet.rotation.set(0.14*sin(rank+side) + 0.28*(1-open), side*0.15, -side*spread*(0.14+0.86*open), 'ZXY')
      study.seek(local, 0)
    }
  }
  return group
}

// A fern pinna is a continuous strip with deep cuts on either side of
// the rib. Each vein passes through the middle of one rounded lobe.
function pinna(strips: Leaflets, anatomy: number[], g: LeafRecipe, foot: T.Vector3,
  along: T.Vector3, reach: number, station: number, side: number, halfWidth = 0.186) {
  const across = new V(-along.y, along.x, 0).normalize()
  const normal = new V().crossVectors(along, across)
  const lobes = Math.max(4, Math.round(9*reach))
  const rows = lobes*10
  const point = new V()
  const first = strips.positions.length/3
  for (let i = 0; i <= rows; i++) {
    const s = i/rows
    const width = Math.min(halfWidth, reach*0.36) * (0.79 + 0.21*sin(PI*s)) * (1 - s**2.5)**0.78
    for (let j = -2; j <= 2; j++) {
      const u = j/2
      const phase = s*lobes + 0.22*u + 0.088*sin(17*s + station*11)
      const cut = Math.abs(sin(PI*phase))**4 * (1 - smoothstep(s, 0.72, 1))
      const x = width*(g.outline?.(s, rows) ?? 1)*u*(1 - g.lobes*cut) * (1 + 0.06*sin(31*s + side*u))
      const sweep = Math.abs(x)*(0.35 + 0.53*s)
      point.copy(foot).addScaledVector(along, s*reach + sweep)
        .addScaledVector(across, x + side*0.072*sin(PI*s)*reach)
        .addScaledVector(normal, x*(g.twist*sin(4*s + 17*station) + g.cup*u) + 0.008*cos(2*PI*phase)*u*u)
      strips.positions.push(point.x, point.y, point.z)
      strips.uv.push((u + 1)/2, s)
      anatomy.push(phase, Math.abs(x), station)
      if (i && j > -2) {
        const k = strips.positions.length/3 - 1
        strips.indices.push(k-6, k-1, k, k-6, k, k-5)
      }
    }
  }
  strips.attachments.push({ first, count: strips.positions.length/3-first, t: station })
}

type CrownFrond = { path: T.CatmullRomCurve3, curl: number, pairs: number }

// The leaf close-up and each member of a crown use the same Silverfrond coil.
export function dividedFrond(g: LeafRecipe, veins: T.Texture, light: T.IUniform<number>, clock: Study, crown?: CrownFrond) {
  const group = new T.Group()
  const path = crown?.path ?? new T.CatmullRomCurve3(new T.CubicBezierCurve3(new V(-0.14,-2.35,0), new V(0.23,-1,0.2),
    new V(-0.33,1.51,-0.16), new V(0.12,g.length - 2.35,0.26)).getPoints(96))
  const strips = new Leaflets()
  const anatomy: number[] = []
  const count = crown?.pairs ?? 12
  const start = crown ? 0.26 : 0.147
  const halfWidth = crown ? 0.32*g.length/count : undefined
  for (let i = 0; i < count; i++) {
    for (const side of [-1, 1]) {
      const t = start + (i + 0.18*side) * (0.953-start)/count
      const foot = path.getPoint(t)
      const sweep = g.rake + 0.61*t**4 + 0.066*sin(17*t + side)
      const along = new V(side*cos(sweep), sin(sweep), 0.18*sin(t*8 + side)).normalize()
      // On an arch the leaflets fan across the local rib, even past horizontal.
      if (crown) {
        const tangent = path.getTangent(t)
        along.applyAxisAngle(new V(0, 0, 1), -Math.atan2(tangent.x, tangent.y))
      }
      const taper = crown ? 1 - t**3 : (0.68 + 0.32*sin(PI*t*1.52)) * (1 - t**4)
      const reach = 0.5*g.breadth * taper * (1 + 0.066*sin(32*t + side))
      pinna(strips, anatomy, g, foot, along, reach, t, side, halfWidth)
    }
  }
  pinna(strips, anatomy, g, path.getPoint(0.924), path.getTangent(0.924), g.length*0.076, 0.924, 0, halfWidth)
  const shaft = stalk(path, crown ? 0.011*g.length : 0.027, 0.27, [], 0.97, 164)
  const silhouette = { value: false }
  const green = outlineMaterial(tintStalk(tissue(silverfrond, 'stem', veins, light), g.surface), silhouette)
  const leaf = outlineMaterial(tissue(silverfrond, 'leaf', veins, light), silhouette)
  leaf.defines.STUDY_BLADE = 1
  leaf.defines.STUDY_PINNAE = 1
  leaf.defines.STUDY_SURFACE = 1
  leaf.uniforms.surface = { value: g.surface }
  leaf.uniforms.leaflet = { value: 0 }
  const geo = strips.geometry()
  geo.setAttribute('anatomy', new T.Float32BufferAttribute(anatomy, 3))
  group.add(new T.Mesh(shaft, green), new T.Mesh(geo, leaf))
  // Rebind from the resting vertices only on edits. Width acts on the
  // side branches, leaving the central stalk and its coil unchanged.
  function bind(width: number) {
    const fold = foldingFrond(path, crown?.curl ?? 1, crown ? 0 : 0.086)
    shaft.attributes.position.array.set(rest)
    fold.shaft(shaft)
    for (const { t, first, count } of strips.attachments) {
      const joint = path.getPoint(t)
      for (let k = first; k < first + count; k++) {
        const x = joint.x + (strips.positions[k*3] - joint.x)*width/g.breadth
        geo.attributes.position.setXYZ(k, x, strips.positions[k*3+1], strips.positions[k*3+2])
      }
    }
    fold.bind(geo, strips.attachments)
    return fold
  }
  const rest = shaft.attributes.position.array.slice()
  let breadth = g.breadth
  let fold = bind(breadth)
  clock.shapeLeaf = (next, outline) => {
    leaf.uniforms.surface.value = next.surface
    if (breadth !== next.breadth) {
      breadth = next.breadth
      fold = bind(breadth)
    }
    silhouette.value = outline
  }
  clock.seek = age => fold.open(age)
  return group
}
