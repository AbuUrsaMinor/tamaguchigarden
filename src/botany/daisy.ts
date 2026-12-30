import { express, type Expression } from './program.ts'
import * as T from 'three'
import { blade, joinSeam, poses } from './surfaces.ts'

const { PI, cos, sin } = Math
const { smoothstep, lerp } = T.MathUtils
const V = T.Vector3
const turn = PI*(3 - Math.sqrt(5))

// Each disc floret has a short tube with five folded tips. All the tubes
// share two surfaces, but each has its own opening time on the spiral.
function tube(open: boolean) {
  const sides = 20
  const geo = blade((t, x) => {
    const a = PI*(1+x)
    const lobe = 0.5 + 0.5*cos(5*a)
    const lip = smoothstep(t, 0.52, 1)
    const r = 0.011 + 0.004*t + lip*(open ? 0.005 + 0.004*lobe : -0.014)
    const y = 0.051*t + lip*(open ? 0.008*lobe : 0)
    return new V(r*sin(a), y, r*cos(a))
  }, sides, 6)
  joinSeam(geo, sides)
  return geo
}

function disc(head: T.Group) {
  const count = 144
  const amber = new T.MeshStandardMaterial({ color: 0xd8870b, roughness: 0.94 })
  const cushion = new T.Mesh(new T.SphereGeometry(1, 48, 16, 0, 2*PI, 0, PI/2), amber)
  cushion.position.y = 0.037
  cushion.scale.set(0.273, 0.115, 0.273)
  head.add(cushion)
  const shape = poses(tube(false), tube(true))
  const gold = new T.MeshStandardMaterial({ roughness: 0.93, side: T.DoubleSide, emissive: 0x4c2100 })
  const florets = new T.InstancedMesh(shape, gold, count)
  florets.name = 'Disc florets'
  const pollen = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6),
    new T.MeshStandardMaterial({ color: 0xffc42c, emissive: 0x7d3904, roughness: 1 }), count)
  pollen.name = 'Pollen'
  head.add(florets, pollen)
  const sample = new T.Mesh(shape, gold)
  const closed = new T.Color(0xc16309), open = new T.Color(0xffd632), tint = new T.Color()
  const seats = Array.from({ length: count }, (_, i) => {
    const r = Math.sqrt((i+0.5)/count)
    const a = i*turn
    const height = cushion.scale.y*Math.sqrt(1-(0.26*r/cushion.scale.x)**2)
    const base = new V(0.26*r*sin(a), cushion.position.y + height - 0.012, 0.26*r*cos(a))
    sample.position.copy(base)
    sample.rotation.set(Math.atan(0.46*r), a, 0, 'YXZ')
    const axis = new V(0, 1, 0).applyQuaternion(sample.quaternion)
    sample.updateMatrix()
    florets.setMatrixAt(i, sample.matrix)
    return { base, axis, start: 0.26 + 0.59*(1-r) + 0.016*sin(3*i) }
  })
  return (age: number) => {
    seats.forEach(({ base, axis, start }, i) => {
      const spread = smoothstep(age, start, start+0.14)
      sample.morphTargetInfluences![0] = spread
      florets.setMorphAt(i, sample)
      florets.setColorAt(i, tint.copy(closed).lerp(open, spread).multiplyScalar(0.9 + 0.1*cos(4*i)))
      sample.position.copy(base).addScaledVector(axis, 0.036 + 0.022*spread)
      sample.scale.setScalar(0.008)
      sample.updateMatrix()
      pollen.setMatrixAt(i, sample.matrix)
    })
    florets.morphTexture!.needsUpdate = florets.instanceColor!.needsUpdate = true
    pollen.instanceMatrix.needsUpdate = true
    pollen.boundingSphere = null
  }
}

// Overlapping green bracts fold away from the head before the rays spread.
function involucre(head: T.Group) {
  const green = new T.MeshStandardMaterial({ color: 0x719841, roughness: 0.9, side: T.DoubleSide })
  const base = new T.Mesh(new T.SphereGeometry(1, 36, 20), green)
  base.scale.set(0.285, 0.115, 0.285)
  base.position.y = 0.004
  head.add(base)
  function bract(open: boolean) {
    return blade((t, x) => {
      const a = 0.245*x*(1-t**2)**0.7
      const r = 0.175 + 0.16*(1-(1-t)**3) + 0.009*(1-x*x) + (open ? 0.095*t*t : 0)
      const y = -0.082 + 0.354*t - (open ? 0.31*t**1.5 : 0) - 0.009*x*x
      return new V(r*sin(a), y, r*cos(a))
    }, 12, 16)
  }
  const geo = poses(bract(false), bract(true))
  const leaves = Array.from({ length: 17 }, (_, i) => {
    const leaf = new T.Mesh(geo, green)
    leaf.rotation.y = 2*PI*i/17
    leaf.scale.y = 0.93 + 0.06*sin(i*turn)
    head.add(leaf)
    return leaf
  })
  return (age: number) => leaves.forEach((leaf, i) => {
    leaf.morphTargetInfluences![0] = smoothstep(age, 0.03*(1+sin(i*turn)), 0.38 + 0.03*cos(i*turn))
  })
}

const rows = 36, columns = 24
// A folded ray follows a circular arc. Unbend equal lengths, keeping the
// base seated just outside the disc. The outer ring loosens first.
function ray(form: Expression, pigment: number, head: T.Group, material: T.Material, i: number) {
  const inner = i%2
  const phase = turn*i
  const geo = new T.PlaneGeometry(1, 1, columns, rows)
  const { position } = geo.attributes
  const colour = new T.BufferAttribute(new Float32Array(3*position.count), 3)
  geo.setAttribute('color', colour)
  const petal = new T.Mesh(geo, material)
  petal.name = 'Ray '+i
  petal.rotation.y = 2*PI*i/form.count + 0.12
  head.add(petal)
  const start = 0.07 + 0.079*inner + 0.028*(1+sin(phase))
  const radius = 0.312 - 0.026*inner
  const step = radius*2.07/rows
  const size = form.size(i)*form.length
  const cream = new T.Color(pigment), blush = new T.Color(0xe292a0)
  const throat = new T.Color(0xe6ba60), tint = new T.Color()
  let previous = -1
  return (age: number) => {
    const progress = T.MathUtils.clamp((age-start)/0.61, 0, 1)
    if (progress === previous) return
    previous = progress
    let r = radius*cos(0.5), y = 0.038 + 0.005*inner
    for (let j = 0; j <= rows; j++) {
      const t = j/rows
      const release = smoothstep(progress, 0.16*(1-t), 1-0.18*t)
      const fold = 0.5 - 2.07*(j-0.5)/rows
      const out = 1.31 + 0.43*form.spread - 0.46*form.lift + 0.19*t + 0.29*sin(PI*t) - 0.15*inner + 0.078*sin(phase) + 0.082*cos(phase)*t
      const angle = lerp(fold, out, release)
      if (j) {
        const span = step*lerp(1, size, release)
        r += span*sin(angle)
        y += span*cos(angle)
      }
      const width = 0.033 + (0.082 + 0.006*cos(phase))*sin(2.24*t**1.45)**0.74
      const arc = lerp(0.265, Math.min(0.265, form.width*form.outline(t, rows)*width/r), release)
      const pink = smoothstep(t, 0.49, 1)*(0.93 - 0.87*progress)
      for (let k = 0; k <= columns; k++) {
        const x = 2*k/columns - 1
        const n = (rows-j)*(columns+1) + k
        const a = arc*x + 0.031*release*t*sin(phase)
        const flute = cos(3*PI*x)
        const notch = release*t**8*(0.0045*(1-flute) + 0.059*x**4 + 0.011*x*x)
        const curl = t*release*(0.016*x*x + 0.017*x*sin(phase + 2*t) - 0.0016*flute)
        const distance = r - notch*sin(angle) - curl*cos(angle)
        position.setXYZ(n, distance*sin(a), y - notch*cos(angle) + curl*sin(angle), distance*cos(a))
        tint.copy(throat).lerp(cream, smoothstep(t, 0, 0.31)).lerp(blush, pink)
          .multiplyScalar(0.72 + 0.043*flute + 0.028*cos(27*x+t) + 0.04*sin(phase))
        colour.setXYZ(n, tint.r, tint.g, tint.b)
      }
    }
    position.needsUpdate = colour.needsUpdate = true
    geo.computeVertexNormals()
    geo.boundingSphere = null
  }
}

export function daisyFlower(form = express('Daisies'), pigment = 0xfff9fa) {
  const head = new T.Group()
  const cup = involucre(head)
  const centre = disc(head)
  const silk = new T.MeshStandardMaterial({ side: T.DoubleSide, vertexColors: true, roughness: 0.88, emissive: 0x28202a })
  const rays = Array.from({ length: form.count }, (_, i) => ray(form, pigment, head, silk, i))
  function seek(age: number) {
    cup(age)
    rays.forEach(update => update(form.open(age)))
    centre(age)
  }
  return { head, seek }
}
