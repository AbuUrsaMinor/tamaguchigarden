import { express, type Expression } from './program.ts'
import * as T from 'three'
import { blade } from './surfaces.ts'

const V = T.Vector3
const { clamp, smoothstep, lerp } = T.MathUtils
const { PI, sin, cos } = Math

// The single flowers on Tulip and Delicate open in the final fifth of stem growth.
export const openingAge = (age: number) => clamp((age-0.8)/0.2, 0, 1)

function budRadius(t: number) {
  const width = Math.max(0.005, sin((0.07 + 0.93*t)*PI))**0.83
  return (0.052 + 0.235*width)*(1 - 0.78*t**12)
}

type PetalRing = {
  offset: number
  scale: number
  start: number
  end: number
  inclination: number
  flare: number
}

type FlowerRecipe = {
  rings: PetalRing[]
  outline: 'rounded' | 'fan'
  breadth: number
  fold: number
  notch: number
  bud: number
  glow: number
  throat: number
  cheek: number
  rim: number
  guide?: number
  roundness?: number
}

const tulip: FlowerRecipe = {
  rings: [
    { offset: 0.48, scale: 1, start: 0, end: 0.83, inclination: 0.12, flare: 0.78 },
    { offset: 0.48, scale: 0.9, start: 0.29, end: 1, inclination: 0.12, flare: 0.52 },
  ],
  outline: 'rounded', breadth: 0.375, fold: 0.026, notch: 0,
  bud: 0xbd6452, glow: 0x6a1913, throat: 0xffb640, cheek: 0xdf3834, rim: 0xff9982,
}

const posy: FlowerRecipe = {
  rings: [
    { offset: 0.18, scale: 1, start: 0, end: 0.93, inclination: 1.49, flare: 0.19 },
  ],
  outline: 'fan', breadth: 0.54, fold: 0.038, notch: 0.092,
  bud: 0xf1ba4a, glow: 0x542a02, throat: 0xc74709, cheek: 0xffc138, rim: 0xffe6a1,
}

const forgetMeNot: FlowerRecipe = {
  rings: [
    { offset: 0.43, scale: 1, start: 0, end: 0.95, inclination: 1.46, flare: 0.08 },
  ],
  outline: 'fan', breadth: 0.635, fold: 0.019, notch: 0, roundness: 0.81,
  bud: 0xe681a0, glow: 0x102451, throat: 0x484ec5, cheek: 0x3989e6, rim: 0x96caff, guide: 0xfff9e1,
}

const rows = 56
// Sample more densely around the rounded lip.
const station = (i: number) => sin(PI/2*i/rows)
const seam = (t: number) => budRadius(t)*(1 - 0.96*t**40)

// Measure the folded petal once. Each section keeps its length when the
// blade bends outwards, including the last few millimetres tucked into the bud.
const sections = Array.from({ length: rows }, (_, i) => {
  const dr = seam(station(i+1)) - seam(station(i))
  const dy = 0.75*(station(i+1) - station(i))
  return { length: Math.hypot(dr, dy), angle: Math.atan2(dr, dy) }
})

function petalBlade(form: Expression, index: number, recipe: FlowerRecipe, ring: PetalRing, phase: number, stride: 1 | 2 | 4) {
  const columns = 48/stride
  const geo = new T.PlaneGeometry(1, 1, columns, rows/stride)
  const { position } = geo.attributes
  const colour = new T.BufferAttribute(new Float32Array(position.count*3), 3)
  geo.setAttribute('color', colour)
  const green = new T.Color(0x9aa65a), blush = new T.Color(recipe.bud)
  const throat = new T.Color(recipe.throat), cheek = new T.Color(recipe.cheek), edge = new T.Color(recipe.rim)
  const guide = recipe.guide === undefined ? undefined : new T.Color(recipe.guide)
  const tint = new T.Color(), closed = new T.Color(), opened = new T.Color()
  // A fan-shaped lip keeps its width near the tip. Opposite edges of each
  // blade tuck over and under their neighbours in a single whorl.
  const fan = recipe.outline === 'fan'
  // Keep the folded seams overlapping even when there are fewer petals.
  const seam = Math.max(0.67, 1.05*PI/form.count)
  const size = form.size(index)*form.length
  if (form.hue) for (const colour of [blush, cheek, edge]) colour.offsetHSL(form.hue, 0, 0)
  const start = ring.start + 0.023*(1+sin(phase))
  let previous = -1
  function seek(age: number) {
    const progress = clamp((age-start)/(ring.end-start), 0, 1)
    if (previous === age) return
    previous = age
    const pigment = smoothstep(age, 0, 0.62)
    // Trim the fan along its changing direction. The notch faces up when
    // the flower is half open and outwards when the petals lie flat.
    const trim = fan ? smoothstep(progress, 0.1, 0.79) : 0
    const direction = PI/2*smoothstep(progress, 0.22, 0.74)
    const radial = trim*sin(direction), axial = trim*cos(direction)
    let r = budRadius(0), y = 0
    for (let i = 0; i <= rows; i++) {
      const t = station(i)
      // The seam parts at the lip first. The foot stays seated on the stem.
      const release = smoothstep(progress, 0.25*(1-t), 1-0.18*t)
      if (i) {
        const part = sections[i-1]
        const angle = ring.inclination + (1.09-ring.inclination)*(1-t)**3 + ring.flare*t**3 + 0.022*sin(phase + 5*t)
        const bend = lerp(part.angle, angle + 0.42*form.spread - 0.46*form.lift, release)
        const span = part.length*lerp(1, size, release)
        y += span*cos(bend)
        r += span*sin(bend)
      }
      // Small flowers use every other row, but integrate every bend so
      // their profile and opening motion match the full-size study.
      if (i%stride) continue
      const width = recipe.breadth * Math.max(0.00001, sin(PI*t**1.25))**0.49
      const arc = fan ? lerp(seam, recipe.breadth, smoothstep(t, 0.48, 1)) : Math.min(0.86, width/r)
      const spread = lerp(seam, arc * Math.sqrt(form.width) * form.outline(t, rows/stride), release*smoothstep(t, 0, 0.22))
      closed.copy(green).lerp(blush, smoothstep(t, 0.24, 0.77))
      opened.copy(throat).lerp(cheek, smoothstep(t, 0.06, 0.48)).lerp(edge, smoothstep(t, 0.76, 1))
      for (let j = 0; j <= columns; j++) {
        const x = 2*j/columns - 1
        const k = (rows-i)/stride*(columns+1) + j
        const a = spread*x + release*t*(fan ? 0.026 : 0.095)*sin(phase)
        const ripple = 0.007*sin(11*t+3*x+phase)*x*x + 0.0016*cos(18*x+1.6*t)
        let radius = r + release*sin(PI*t)*(ripple - recipe.fold*x*x)
        let height = y + x*x*sin(PI*t)*lerp(0.008, -0.033, release)
        if (fan) {
          const lip = recipe.notch*Math.exp(-19*x*x)*t**4 + 0.335*lerp(x**4, x*x, recipe.roundness ?? 0)*t**1.7
          radius -= lip*radial
          height -= lip*axial
          radius += 0.026*x*sin(PI*t)*(1-release)
          height += release*t*(0.046*x + 0.052*x*x + 0.018*cos(8*x+phase+t))
        }
        position.setXYZ(k, sin(a)*radius, height, cos(a)*radius)
        tint.copy(closed).lerp(opened, pigment)
        if (fan) tint.lerp(throat, pigment*(1-smoothstep(t, 0.07, 0.28 + 0.07*cos(PI*x))))
        if (guide) {
          const ray = t + 0.55*x*x
          tint.lerp(guide, pigment*(1-smoothstep(ray, 0.16, 0.29)))
        }
        tint.lerp(edge, 0.59*release*x**8).multiplyScalar(0.92 + 0.085*cos(PI*x)
          + 0.046*sin(35*x + t + sin(5*t+x)) + 0.032*sin(67*x + phase + 1.7*t) + 0.035*sin(phase))
        colour.setXYZ(k, tint.r, tint.g, tint.b)
      }
    }
    colour.needsUpdate = position.needsUpdate = true
    geo.computeVertexNormals()
    geo.boundingSphere = null
  }
  return { geo, seek }
}

// The centre is already inside the bud when the first petals part.
function tulipCentre() {
  const centre = new T.Group()
  const ball = new T.SphereGeometry(1, 16, 10)
  const gold = new T.MeshStandardMaterial({ color: 0xf4bc4e, roughness: 0.9 })
  const lime = new T.MeshStandardMaterial({ color: 0xc3bb5a, roughness: 0.87 })
  const pollen = new T.MeshStandardMaterial({ color: 0x603731, roughness: 0.93 })
  const foot = new T.Mesh(ball, new T.MeshStandardMaterial({ color: 0x879746, roughness: 0.88 }))
  foot.scale.set(0.117, 0.083, 0.117)
  foot.position.y = 0.012
  centre.add(foot)
  const pistil = new T.Mesh(ball, lime)
  pistil.position.y = 0.21
  pistil.scale.set(0.065, 0.23, 0.065)
  centre.add(pistil)
  for (let i = 0; i < 3; i++) {
    const a = i*2*PI/3
    const lobe = new T.Mesh(ball, gold)
    lobe.position.set(0.033*sin(a), 0.44, 0.033*cos(a))
    lobe.scale.set(0.035, 0.025, 0.044)
    lobe.rotation.y = a
    centre.add(lobe)
  }
  for (let i = 0; i < 6; i++) {
    const a = i*PI/3
    const end = new V(0.13*sin(a), 0.31 + 0.034*(i%2), 0.13*cos(a))
    const path = new T.QuadraticBezierCurve3(new V(), new V(end.x, 0.08, end.z), end)
    const anther = new T.Mesh(ball, pollen)
    anther.position.copy(end)
    anther.scale.set(0.024, 0.076, 0.021)
    anther.rotation.set(0.24, a, 0, 'YXZ')
    centre.add(new T.Mesh(new T.TubeGeometry(path, 12, 0.012, 6), gold), anther)
  }
  return centre
}

function openingFlower(form: Expression, recipe: FlowerRecipe, centre: T.Group, stride: 1 | 2 | 4 = 1) {
  const head = new T.Group()
  head.add(centre)
  const material = new T.MeshStandardMaterial({ vertexColors: true, emissive: recipe.glow, roughness: 0.82, side: T.DoubleSide })
  // Share extra petals between whorls, giving the outer whorl the odd one.
  const rings = recipe.rings.map((ring, i) => ({
    ...ring, count: Math.ceil((form.count - i)/recipe.rings.length),
  }))
  const petals = rings.flatMap((ring, rank) =>
    Array.from({ length: ring.count }, (_, i) => {
      const offset = rank ? rings[0].offset + PI/rings[0].count : ring.offset
      const angle = offset + i*2*PI/ring.count
      const blade = petalBlade(form, i+rank, recipe, ring, angle, stride)
      const petal = new T.Mesh(blade.geo, material)
      petal.name = 'Petal '+rank+'.'+i
      petal.rotation.y = angle
      petal.scale.set(ring.scale, 1, ring.scale)
      head.add(petal)
      return blade
    }))
  function seek(age: number) {
    material.emissiveIntensity = smoothstep(age, 0, 0.66)
    petals.forEach(p => p.seek(form.open(age)))
  }
  return { head, seek }
}

export function tulipFlower(form = express('Tulip'), stride: 1 | 2 = 1) {
  return openingFlower(form, tulip, tulipCentre(), stride)
}

// The little green cup stays attached as the petals spread above it.
export function posyFlower(form = express('Posy'), stride: 1 | 2 | 4 = 1) {
  const centre = new T.Group()
  const ball = new T.SphereGeometry(1, 16, 10)
  const green = new T.MeshStandardMaterial({ color: 0x75963f, roughness: 0.87, side: T.DoubleSide })
  const amber = new T.MeshStandardMaterial({ color: 0xb64c0a, roughness: 0.85 })
  const pollen = new T.MeshStandardMaterial({ color: 0xffde62, roughness: 0.94 })
  const cup = new T.Mesh(ball, green)
  cup.scale.set(0.147, 0.075, 0.147)
  cup.position.y = 0.006
  const eye = new T.Mesh(ball, amber)
  eye.scale.set(0.15, 0.064, 0.15)
  eye.position.y = 0.046
  const stigma = new T.Mesh(ball, new T.MeshStandardMaterial({ color: 0xadba44, roughness: 0.8 }))
  stigma.scale.set(0.039, 0.062, 0.039)
  stigma.position.y = 0.144
  centre.add(cup, eye, stigma)
  const sepal = blade((t, x) => {
    const radius = 0.067 + 0.226*t - 0.033*x*x*(1-t)
    return new V(0.094*x*(1-t)**0.67, -0.044 + 0.081*t + 0.012*x*x*(1-t), radius)
  }, 8, 12)
  const { count } = form
  const { offset } = posy.rings[0]
  for (let i = 0; i < count; i++) {
    const a = offset + (i+0.5)*2*PI/count
    const leaf = new T.Mesh(sepal, green)
    leaf.rotation.y = a
    const filament = new T.Mesh(ball, pollen)
    filament.position.set(0.09*sin(a), 0.139, 0.09*cos(a))
    filament.rotation.set(0.3, a, 0, 'YXZ')
    filament.scale.set(0.01, 0.082, 0.01)
    const anther = new T.Mesh(ball, pollen)
    anther.position.set(0.11*sin(a), 0.213 + 0.014*sin(3*a), 0.11*cos(a))
    anther.scale.set(0.043, 0.022, 0.026)
    anther.rotation.set(0.22, a, 0.24*sin(5+i), 'YXZ')
    centre.add(leaf, filament, anther)
  }
  return openingFlower(form, posy, centre, stride)
}

// Five raised golden scales surround the dark opening of the throat.
export function forgetMeNotFlower(size: 'study' | 'spray' | 'border' = 'study', form = express('Forget-me-not')) {
  const centre = new T.Group()
  const stride = size === 'border' ? 4 : size === 'spray' ? 2 : 1
  const ball = new T.SphereGeometry(1, 20/stride, 12/stride)
  const green = new T.MeshStandardMaterial({ color: 0x6a8c44, roughness: 0.88, side: T.DoubleSide })
  const gold = new T.MeshStandardMaterial({ color: 0xffbf20, emissive: 0x7d3704, roughness: 0.88 })
  const foot = new T.Mesh(ball, green)
  foot.scale.set(0.119, 0.06, 0.119)
  foot.position.y = -0.018
  const throat = new T.Mesh(ball, new T.MeshStandardMaterial({ color: 0x422a43, roughness: 0.92 }))
  throat.scale.set(0.074, 0.044, 0.074)
  throat.position.y = 0.063
  const collar = new T.Mesh(ball, gold)
  collar.scale.set(0.135, 0.055, 0.135)
  collar.position.y = 0.049
  centre.add(foot, collar, throat)
  const sepal = blade((t, x) => new V(0.06*x*(1-t)**0.8, -0.08 + 0.124*t, 0.066 + 0.225*t), 8, 10)
  const { count } = form
  const { offset } = forgetMeNot.rings[0]
  for (let i = 0; i < count; i++) {
    const a = offset + i*2*PI/count
    const leaf = new T.Mesh(sepal, green)
    leaf.rotation.y = a+PI/count
    const scale = new T.Mesh(ball, gold)
    scale.scale.set(0.086, 0.046, 0.061)
    scale.rotation.set(0.37, a, 0, 'YXZ')
    scale.position.set(0.105*sin(a), 0.121, 0.105*cos(a))
    centre.add(leaf, scale)
  }
  return openingFlower(form, forgetMeNot, centre, stride)
}
