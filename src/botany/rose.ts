import { express } from './program.ts'
import * as T from 'three'

const { PI, cos, sin } = Math
const { clamp, lerp, smoothstep } = T.MathUtils
const turn = PI*(3 - Math.sqrt(5))
const rose = { sepals: 5, heart: 0xdf667c, cheek: 0xf77e9c, rim: 0xffcedf }

type Fold = {
  radius: number
  height: number
  azimuth: number
  spread: number
  cupRadius: number
  inclination: number
  pigment: T.Color
}

// Measure each strip in the radial plane. Unbend those sections from the
// rim down, independently of the twist around the axis of the flower.
function foldedBlade(head: T.Group, name: string, material: T.Material, start: number, end: number, depth: number, onCane: boolean,
  sample: (t: number, x: number) => Fold) {
  const rows = onCane ? 16 : 32, columns = onCane ? 12 : 36
  const geo = new T.PlaneGeometry(1, 1, columns, rows)
  const { position } = geo.attributes
  const colour = new T.BufferAttribute(new Float32Array(3*position.count), 3)
  geo.setAttribute('color', colour)
  const mesh = new T.Mesh(geo, material)
  mesh.name = name
  head.add(mesh)
  const strips = Array.from({ length: columns+1 }, (_, j) => {
    const x = 2*j/columns-1
    const base = sample(0, x)
    let last = base
    const sections = Array.from({ length: rows+1 }, (_, i) => {
      const t = i/rows
      const part = i ? sample(t, x) : base
      const dr = part.radius - last.radius, dy = part.height - last.height
      const index = (rows-i)*(columns+1)+j
      const { r, g, b } = part.pigment
      colour.setXYZ(index, r, g, b)
      const closed = Math.atan2(dr, dy)
      const cup = Math.atan2(part.cupRadius - last.cupRadius, dy)
      const length = Math.hypot(dr, dy)
      last = part
      return { t, index, length, closed, cup, open: part.inclination, azimuth: part.azimuth,
        twist: (part.spread - part.azimuth)*smoothstep(t, 0, 0.38) }
    })
    return { base, sections }
  })
  let lastProgress = -1, lastLoosen = -1
  return (age: number) => {
    const progress = clamp((age-start)/(end-start), 0, 1)
    const loosen = smoothstep(age, 0.195 + 0.06*depth, 0.445 + 0.06*depth)
    if (progress === lastProgress && loosen === lastLoosen) return
    lastProgress = progress
    lastLoosen = loosen
    for (const { base, sections } of strips) {
      let r = base.radius, y = base.height
      for (const { t, index, length, closed, open, azimuth, twist, cup } of sections) {
        const released = smoothstep(progress, 0.21*(1-t), 1-0.16*t)
        const bend = lerp(lerp(closed, cup, loosen), open, released)
        r += length*sin(bend)
        y += length*cos(bend)
        const a = azimuth + twist*released
        position.setXYZ(index, r*sin(a), y, r*cos(a))
      }
    }
    position.needsUpdate = true
    geo.computeVertexNormals()
    geo.boundingSphere = null
  }
}

// The seams loosen first. Each pointed sepal then uncups from the shoulder,
// stands clear of the pink bud and finally bends back underneath the flower.
function sepal(head: T.Group, material: T.Material, i: number, onCane: boolean) {
  const rows = onCane ? 22 : 44, columns = onCane ? 10 : 22
  const geo = new T.PlaneGeometry(1, 1, columns, rows)
  const { position } = geo.attributes
  const colour = new T.BufferAttribute(new Float32Array(3*position.count), 3)
  geo.setAttribute('color', colour)
  const leaf = new T.Mesh(geo, material)
  leaf.name = 'Sepal '+i
  leaf.rotation.y = 2*PI*i/rose.sepals - 0.23
  head.add(leaf)
  const green = new T.Color(0x50752a), gold = new T.Color(0xb8c968)
  const edge = new T.Color(0xd5d99a), point = new T.Color(0xad6032)
  const tint = new T.Color()
  const delay = 0.031*(1-cos(i*turn))
  const length = 0.852 + 0.011*sin(i*turn)
  const foot = 0.163
  let previousRadius = foot
  const ribs = Array.from({ length: rows+1 }, (_, j) => {
    const t = j/rows
    const radius = (foot + 0.169*(1-Math.exp(-11*t)) - 0.267*smoothstep(t, 0.23, 0.99))*(1-t**12)
    const dr = radius-previousRadius, dy = j ? length/rows : 0
    previousRadius = radius
    for (let k = 0; k <= columns; k++) {
      const x = 2*k/columns-1
      tint.copy(green).lerp(gold, 0.08 + 0.45*t + 0.26*Math.exp(-144*x*x))
        .lerp(edge, 0.62*x**12).lerp(point, smoothstep(t, 0.87, 1))
        .multiplyScalar(0.88 + 0.09*x + 0.042*sin(34*x + 5*t))
      colour.setXYZ((rows-j)*(columns+1)+k, tint.r, tint.g, tint.b)
    }
    return { t, radius, span: Math.hypot(dr, dy), closed: Math.atan2(dr, dy) }
  })
  let previous = -1
  return (age: number) => {
    const time = Math.min(0.58+delay, age)
    if (time === previous) return
    previous = time
    const part = smoothstep(time, 0.035+delay*0.4, 0.27+delay*0.4)
    const stand = smoothstep(time, 0.15+delay, 0.38+delay)
    const turnDown = smoothstep(time, 0.213+delay, 0.58+delay)
    let r = foot, y = -0.049
    ribs.forEach(({ t, radius, span, closed }, j) => {
      const lift = stand*(0.47 + 0.32*t)
      const reflex = 1.23 + 2.63*smoothstep(t, 0.14, 0.83) - 0.88*t**4 + 0.13*sin(i*turn)
      const hinge = smoothstep(turnDown, 0.24*t, 0.75+0.25*t)
      const angle = lerp(closed + lift, reflex, hinge) + 0.52*(1-t)*sin(PI*turnDown)
      // Shorten the projected reach as the sepal rolls to one side.
      const along = span*(1-0.18*stand)
      r += along*sin(angle)
      y += along*cos(angle)
      const width = radius*(0.735 - 0.32*part*smoothstep(t, 0, 0.48) - 0.10*stand*t)
      for (let k = 0; k <= columns; k++) {
        const x = 2*k/columns-1
        const a = (0.1 + 0.04*sin(i*turn) + 0.41*turnDown)*t + x*width/Math.max(r, 0.0001)
        const ridge = (0.008*Math.exp(-110*x*x) + 0.008*x - 0.008*x*x)*sin(PI*t)
        const distance = r + ridge*cos(angle)
        position.setXYZ((rows-j)*(columns+1)+k, distance*sin(a), y-ridge*sin(angle), distance*cos(a))
      }
    })
    position.needsUpdate = true
    geo.computeVertexNormals()
    geo.boundingSphere = null
  }
}

function calyx(head: T.Group, onCane: boolean) {
  const green = new T.MeshStandardMaterial({ color: 0x658237, roughness: 0.93 })
  const profile = new T.SplineCurve([[0.043,onCane ? -0.32 : -0.70], [0.048,-0.27], [0.105,-0.18],
    [0.155,-0.11], [0.168,-0.046], [0.145,0.02], [0,0.06]].map(([r,y]) => new T.Vector2(r,y)))
  head.add(new T.Mesh(new T.LatheGeometry(profile.getPoints(onCane ? 18 : 48), onCane ? 16 : 40), green))
  const leaf = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.91, side: T.DoubleSide })
  return Array.from({ length: rose.sepals }, (_, i) => sepal(head, leaf, i, onCane))
}

// Keep every petal at plant scale, with a coarser mesh and a short socket
// where the curved flower stalk enters the green cup.
export function roseFlower(view: 'study' | 'cane' = 'study', form = express('Rose')) {
  const onCane = view === 'cane'
  const head = new T.Group()
  const sepals = calyx(head, onCane)
  const silk = new T.MeshStandardMaterial({ emissive: 0x783c50, roughness: 0.87, side: T.DoubleSide, vertexColors: true })
  const heart = new T.Color(rose.heart), cheek = new T.Color(rose.cheek), rim = new T.Color(rose.rim)
  if (form.ivory) {
    heart.setHex(0xc49456)
    cheek.setHex(0xe0cfae)
    rim.setHex(0xfaf5eb)
    silk.emissive.setHex(0x362b1a)
  } else if (form.hue) {
    for (const colour of [heart, cheek, rim, silk.emissive]) colour.offsetHSL(form.hue, 0, 0)
  }
  const centre = new T.Mesh(new T.SphereGeometry(1, 16, 10),
    new T.MeshStandardMaterial({ color: heart, roughness: 0.95 }))
  centre.scale.set(0.103, 0.081, 0.103)
  centre.position.y = 0.085
  head.add(centre)
  const petals = Array.from({ length: form.count }, (_, i) => {
    const depth = i/(form.count-1)
    const size = form.size(i)*form.length
    const phase = 0.42 + i*turn
    const start = 0.30 + 0.404*depth + 0.013*sin(phase)
    const end = 0.688 + 0.312*depth
    return foldedBlade(head, 'Rose petal '+i, silk, start, end, depth, onCane, (t, x) => {
      // The short sides tuck inside the next blade. Leave the innermost
      // lips wound round the axis even when the outer ones curl below it.
      const u = t*(1 - 0.124*x*x - 0.205*x**6 + 0.05*x + 0.014*sin(7*x+phase)*t**4)
      const radius = (0.102 + 0.158*(1-Math.exp(-12*u)) - 0.17*smoothstep(u, 0.28, 1) - 0.013*u**10)*(1-0.94*depth)
      const height = 0.016 + (0.598 + 0.025*sin(PI*depth) - 0.102*depth**3 + 0.02*cos(phase))*u
      const azimuth = phase + 0.74*u + x*(1.21 + 0.68*depth)
      const flare = (1-depth)**1.62 * (1 + form.spread*0.42 - form.lift*0.41)
      // One edge of a cupped petal winds into the heart while the other
      // laps over its neighbour. The innermost petals stay tightly rolled.
      const lap = 0.034 + 0.102*smoothstep(depth, 0.08, 0.62)
      const cupRadius = (0.102 + 0.228*(1-Math.exp(-12*u)) - 0.095*smoothstep(u, 0.4, 1)
        + 0.035*u**7 - lap*x*u + 0.018*sin(phase)*u)*(1-0.93*depth)
      const lift = 0.078*x - 0.18*x*x + 0.054*sin(phase+4*x)
      const roll = 1.16 + 0.23*cos(phase) + 0.27*sin(6*x+phase) - 0.63*x*x
      const inclination = 0.009 + flare*(1.24 - 0.23*(1-t)**3) + lift*(1-depth) - 0.18*x*depth*(1-depth**3)
        + roll*smoothstep(t, 0.69, 1)*(1-depth**2) + 0.032*sin(12*x+phase+5*t)*t*(1-depth) + (size-1)*t
      const width = Math.sqrt(form.width) * form.outline(t, onCane ? 16 : 32)
      const spread = phase + 0.65*t + x*width*(1.04 + 1.47*depth**1.6)*(0.89+0.11*sin(PI*t))
      const pigment = heart.clone().lerp(cheek, (1-0.54*depth)*smoothstep(t, 0.15, 0.88))
        .lerp(rim, (0.96 - 0.41*depth)*smoothstep(t, 0.69, 1))
        .multiplyScalar(0.89 + 0.065*sin(phase) + 0.051*sin(34*x+3*t+phase) + 0.025*cos(72*x+3*t))
      return { radius, height, azimuth, inclination, cupRadius, spread, pigment }
    })
  })
  function seek(age: number) {
    for (const update of sepals) update(age)
    for (const update of petals) update(form.open(age))
  }
  return { head, seek }
}
