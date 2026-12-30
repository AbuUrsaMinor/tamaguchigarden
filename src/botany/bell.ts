import { express, type Expression } from './program.ts'
import * as T from 'three'
import { blade, joinSeam } from './surfaces.ts'

const { PI, sin, cos } = Math
const { smoothstep, lerp } = T.MathUtils
const V = T.Vector3

const delicate = {
  lobes: 5, length: 0.91, flare: 0.52, curl: 1.18, cleft: 0.196,
  throat: 0xb6b8fa, cheek: 0x665acb, rim: 0xb5abff,
}

type BellRecipe = typeof delicate

// The calyx and the foot of the bell share the same curve as it opens.
const shoulder = (t: number) => 0.087*(1-t) + 0.185*sin(PI*t)**0.86

function calyx({ lobes, length }: BellRecipe) {
  const group = new T.Group()
  const green = new T.MeshStandardMaterial({ color: 0x719348, roughness: 0.86, side: T.DoubleSide })
  const foot = new T.Mesh(new T.SphereGeometry(1, 24, 16), green)
  foot.scale.set(0.118, 0.08, 0.118)
  foot.position.y = 0.017
  group.add(foot)
  for (let i = 0; i < lobes; i++) {
    const leaf = blade((t, x) => {
      const along = (0.35 + 0.045*sin(i*2.4))*t
      const a = x*0.79*(1-t)**1.75 + 0.16*t
      const r = shoulder(along) + 0.01 + 0.035*t**3 + 0.018*(1-Math.abs(x))*(1-t)
      return new V(sin(a)*r, length*along, cos(a)*r)
    }, 12, 24)
    const sepal = new T.Mesh(leaf, green)
    sepal.rotation.y = (i+0.5)*2*PI/lobes
    group.add(sepal)
  }
  return group
}

function bellCentre({ lobes }: BellRecipe) {
  const group = new T.Group()
  const cream = new T.MeshStandardMaterial({ color: 0xffe6af, roughness: 0.9 })
  const gold = new T.MeshStandardMaterial({ color: 0xffb54f, roughness: 0.95 })
  const oval = new T.SphereGeometry(1, 12, 10)
  const throat = new T.Mesh(oval, new T.MeshStandardMaterial({ color: 0xb6b8fa, roughness: 0.88 }))
  throat.position.y = 0.098
  throat.scale.set(0.114, 0.043, 0.114)
  group.add(throat)
  const style = new T.Mesh(new T.CylinderGeometry(0.015, 0.026, 0.7, 12), cream)
  style.position.y = 0.35
  group.add(style)
  for (let i = 0; i < 3; i++) {
    const a = i*2*PI/3
    const branch = new T.QuadraticBezierCurve3(new V(0, 0.68, 0), new V(0, 0.8, 0),
      new V(0.071*sin(a), 0.79, 0.071*cos(a)))
    group.add(new T.Mesh(new T.TubeGeometry(branch, 14, 0.012, 8), cream))
    const tip = new T.Mesh(oval, cream)
    tip.scale.setScalar(0.013)
    tip.position.copy(branch.v2)
    group.add(tip)
  }
  for (let i = 0; i < lobes; i++) {
    const a = 2*PI*i/lobes
    const end = new V(0.135*sin(a), 0.44 + 0.025*sin(4*a), 0.135*cos(a))
    const filament = new T.QuadraticBezierCurve3(new V(), new V(end.x, 0.12, end.z), end)
    const anther = new T.Mesh(oval, gold)
    anther.position.copy(end)
    anther.scale.set(0.019, 0.058, 0.017)
    anther.rotation.set(-0.2, a, 0, 'YXZ')
    group.add(new T.Mesh(new T.TubeGeometry(filament, 14, 0.009, 6), cream), anther)
  }
  return group
}

// A single pleated tube. Measure a rib of the closed bud, then change the
// direction of each section from the lip back towards the fixed shoulder.
function bell(form: Expression, recipe: BellRecipe) {
  const { lobes, length, flare, curl, cleft } = recipe
  const head = new T.Group()
  const rows = 60, sides = 36*lobes
  const geo = new T.PlaneGeometry(1, 1, sides, rows)
  const { position } = geo.attributes
  const colour = new T.BufferAttribute(new Float32Array(3*position.count), 3)
  geo.setAttribute('color', colour)
  const material = new T.MeshStandardMaterial({ side: T.DoubleSide, vertexColors: true,
    roughness: 0.83, emissive: 0x302459 })
  const tube = new T.Mesh(geo, material)
  tube.name = 'Bell corolla'
  head.add(calyx(recipe), bellCentre(recipe), tube)
  const base = new T.Color(recipe.throat), cheek = new T.Color(recipe.cheek), rim = new T.Color(recipe.rim)
  const tint = new T.Color(), bud = new T.Color(0x7062a8)
  if (form.hue) for (const colour of [base, cheek, rim, bud]) colour.offsetHSL(form.hue, 0, 0)
  const ribs = Array.from({ length: rows }, (_, i) => {
    const t = (i+1)/rows
    const dr = shoulder(t) - shoulder(i/rows)
    return { span: Math.hypot(dr, length/rows), folded: Math.atan2(dr, length/rows),
      open: 0.24 + flare*smoothstep(t, 0.57, 0.88) + curl*smoothstep(t, 0.83, 1) }
  })
  const radii = new Float64Array(rows+1), heights = new Float64Array(rows+1)
  let previous = -1
  function seek(age: number) {
    age = form.open(age)
    if (previous === age) return
    previous = age
    const pigment = smoothstep(age, 0, 0.68)
    material.emissiveIntensity = 0.3 + 0.52*pigment
    for (let j = 0; j <= sides; j++) {
      const azimuth = 2*PI*(j%sides)/sides
      const fold = cos(lobes*azimuth)
      const lobe = 1 - ((1-fold)/2)**0.53
      const progress = T.MathUtils.clamp((age - 0.025*(1+sin(2*azimuth)))/0.95, 0, 1)
      let r = shoulder(0), y = 0
      for (let i = 0; i <= rows; i++) {
        const t = i/rows
        const release = smoothstep(progress, 0.42*(1-t), 1) * smoothstep(t, 0.34, 0.6)
        if (i) {
          const { folded, open, span } = ribs[i-1]
          const bend = lerp(folded, open + 0.045*sin(3*azimuth), release)
          r += span*sin(bend)
          y += span*cos(bend)
        }
        radii[i] = r
        heights[i] = y
      }
      // The valleys stop earlier on the same curve as the tips, so they
      // cannot fold back through the bell when the tips curl out.
      const notch = cleft*(1-lobe)*smoothstep(progress, 0.29, 0.91)
      const margin = form.outline(j/sides, sides)
      for (let i = 0; i <= rows; i++) {
        const u = i/rows
        const t = u - notch*smoothstep(u, 0.51, 1)
        const row = t*rows, lo = Math.min(rows-1, Math.floor(row))
        const width = lerp(1, Math.sqrt(form.width)*margin, progress*smoothstep(t, 0.28, 1))
        const radius = width*lerp(radii[lo], radii[lo+1], row-lo)*(1 + 0.055*fold*smoothstep(t, 0.12, 0.7))
        const height = lerp(heights[lo], heights[lo+1], row-lo)
        const a = azimuth + (0.54 - 0.35*progress)*t*t + 0.038*sin(lobes*azimuth)*t
        const k = (rows-i)*(sides+1)+j
        position.setXYZ(k, radius*sin(a), height, radius*cos(a))
        tint.copy(base).lerp(cheek, smoothstep(t, 0.05, 0.57)).lerp(rim, smoothstep(t, 0.75, 1))
        tint.lerp(bud, 0.69*(1-pigment)).lerp(rim, 0.23*lobe**6 + 0.46*u**24)
        tint.multiplyScalar(0.91 + 0.11*fold + 0.06*cos(4*lobes*azimuth + 2*t) + 0.05*sin(10*lobes*azimuth + 4*t))
        colour.setXYZ(k, tint.r, tint.g, tint.b)
      }
    }
    colour.needsUpdate = position.needsUpdate = true
    geo.computeVertexNormals()
    joinSeam(geo, sides)
    geo.boundingSphere = null
  }
  return { head, seek }
}

export function delicateFlower(form = express('Delicate')) {
  return bell(form, { ...delicate, lobes: form.count, length: delicate.length*form.length,
    flare: delicate.flare + 0.42*form.spread - 0.28*form.lift })
}
