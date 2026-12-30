import { express, type Expression } from './program.ts'
import * as T from 'three'
import { blade, poses } from './surfaces.ts'

const V = T.Vector3
const { sin, cos, PI, sqrt } = Math
const { smoothstep, lerp } = T.MathUtils
const turn = PI*(3-Math.sqrt(5))
const disc = new V(0.221, 0.06, 0.221)
const ball = new V(0.12, 0.12, 0.12)
const centre = new V(0, 0.038, 0)

// One spiral index per floret, retained through fruiting. The outer rays
// open first and ultimately occupy the underside of the seed head.
const spiral = (form: Expression) => Array.from({ length: form.count }, (_, i) => {
  const q = (i+0.5)/form.count
  const r = sqrt(q)
  const a = i*turn
  const angle = Math.asin(0.94*r)
  const foot = new V(sin(angle)*sin(a), cos(angle), sin(angle)*cos(a)).multiply(disc).add(centre)
  return { r, a, foot, angle, polar: Math.acos(1-1.91*q), length: form.size(i)*form.length*(0.258 + 0.59*q + 0.042*cos(i*7)) }
})

function bracts(head: T.Group) {
  const green = new T.MeshStandardMaterial({ roughness: 0.95, side: T.DoubleSide, vertexColors: true })
  const leaf = new T.Color(0x53772d), edge = new T.Color(0xb7c967)
  function shape(outer: boolean, open: number, ripe: number) {
    const geo = blade((t, x) => {
      const curve = 1-(1-t)**4
      const length = outer ? 0.39 : 0.65
      const rolled = outer ? 0.37 : 0.63
      const folded = 0.145 + (outer ? 0.151 : 0.125)*curve - (outer ? 0.08 : 0.20)*t**3
      const spread = 0.145 + 0.092*curve + rolled*(outer ? 0.61 : 0.94)*t*(1-0.32*t*t)
      const hanging = 0.075 + 0.05*sin(t*PI) - 0.026*t
      const mid = folded*(1-open-ripe) + open*spread + ripe*hanging
      const y = (outer ? -0.084 : -0.054) + length*t*(1-open-ripe)
        + open*(0.072*curve - rolled*(outer ? 0.89 : 0.59)*t*t) - ripe*rolled*0.84*t
      const a = x*(outer ? 0.052 : 0.061)*(1-t**4)*(1-0.54*ripe)/mid
      const radius = mid + 0.012*(1-x*x)*sin(PI*t)
      return new V(radius*sin(a), y, radius*cos(a))
    }, 8, 24)
    const { uv } = geo.attributes
    const rgb = new T.BufferAttribute(new Float32Array(uv.count*3), 3)
    const tint = new T.Color()
    for (let i = 0; i < uv.count; i++) {
      const x = 2*uv.getX(i)-1, t = uv.getY(i)
      tint.copy(leaf).lerp(edge, 0.08 + 0.24*t + 0.24*x**6 + 0.13*cos(7*x))
      rgb.setXYZ(i, tint.r, tint.g, tint.b)
    }
    return geo.setAttribute('color', rgb)
  }
  const rings = [false, true].map(outer => {
    const geometry = poses(shape(outer, 0, 0), shape(outer, 1, 0), shape(outer, 0, 1))
    const n = outer ? 13 : 20
    return Array.from({ length: n }, (_, i) => {
      const mesh = new T.Mesh(geometry, green)
      mesh.name = outer ? 'Outer bract' : 'Inner bract'
      mesh.rotation.y = 2*PI*i/n
      mesh.scale.y = 0.95+0.105*cos(i*turn)
      head.add(mesh)
      return { mesh, outer, delay: 0.016*(1+sin(i*turn)) }
    })
  }).flat()
  return (age: number) => {
    green.color.setScalar(1 - 0.72*smoothstep(age, 0.72, 0.94))
    for (const { mesh, outer, delay } of rings) {
      const time = age-delay
      const spread = smoothstep(time, 0, outer ? 0.14 : 0.24)
      const close = outer ? 0 : smoothstep(time, 0.44, 0.595)
      const ripe = smoothstep(time, 0.76, 0.915)
      const weights = mesh.morphTargetInfluences!
      weights[0] = (outer ? 0.74+0.26*spread : spread-close+smoothstep(time, 0.679, 0.77))*(1-ripe)
      weights[1] = ripe
    }
  }
}

// A long grooved strap on a short tubular foot. Five teeth at the rim.
function strap(open: boolean, form: Expression) {
  return blade((t, x) => {
    const teeth = 0.029*(0.5 + 0.5*cos(5*PI*x))*t**16
    const width = (0.008 + 0.052*(1-(1-t)**2)*(1-0.09*t**8))*(open ? form.width*form.outline(t, 10) : 0.43)
    const curl = open ? 0.11*t*t - 0.104*t**5 : -0.048*t**3
    return new V(x*width, t-teeth-0.041*x*x*t**5, curl - 0.017*x*x*t + 0.003*cos(5*PI*x)*t)
  }, 10, 10)
}

function florets(head: T.Group, form: Expression, sites: ReturnType<typeof spiral>) {
  const count = sites.length
  const geometry = poses(strap(false, form), strap(true, form))
  const gold = new T.MeshStandardMaterial({ side: T.DoubleSide, roughness: 0.94, emissive: 0x793100 })
  const rays = new T.InstancedMesh(geometry, gold, count)
  rays.name = 'Dandelion rays'
  const sample = new T.Mesh(geometry, gold)
  const pollen = new T.MeshStandardMaterial({ color: 0xffd027, emissive: 0x733306, roughness: 0.92 })
  const style = new T.TubeGeometry(new T.CatmullRomCurve3([
    new V(0, 0, 0), new V(0, 0.17, 0), new V(0.008, 0.209, 0), new V(0.024, 0.196, 0),
  ]), 10, 4e-3, 5)
  const curls = new T.InstancedMesh(style, pollen, count)
  curls.name = 'Dandelion styles'
  head.add(rays, curls)
  const sun = new T.Color(0xffde23), amber = new T.Color(0xff9300)
  if (form.hue) for (const colour of [sun, amber, gold.emissive]) colour.offsetHSL(form.hue, 0, 0)
  const dry = new T.Color(0x905324), tint = new T.Color()
  return (age: number) => {
    rays.visible = age < 0.736
    curls.visible = age > 0.12 && age < 0.61
    if (!rays.visible) return
    const spent = smoothstep(age, 0.46, 0.64)
    const shed = smoothstep(age, 0.65, 0.736)
    gold.emissiveIntensity = 1-spent
    sites.forEach(({ a, r, length, foot }, i) => {
      const start = 0.062 + 0.182*(1-r) + 0.022*sin(7*i)
      const spread = smoothstep(age, start, start+0.17)
      const close = smoothstep(age, 0.446+0.032*r, 0.59+0.03*r)
      const open = spread*(1-close)
      const tilt = open*(0.085 + r*(0.4*form.spread - 0.45*form.lift) + 1.49*r**1.05 + 0.12*sin(2.83*i)) - (1-open)*r*(0.24 + 0.085*spent)
      const height = lerp(0.34+0.065*r, length, spread) - 0.18*close*r
      sample.position.copy(foot)
      sample.rotation.set(tilt, a, 0.075*sin(i*9)*open, 'YXZ')
      sample.rotateY(0.45*sin(4*i)*open)
      sample.scale.set((0.96+0.15*cos(i))*(1-shed), height*(1-shed), 1-shed)
      sample.updateMatrix()
      rays.setMatrixAt(i, sample.matrix)
      sample.morphTargetInfluences![0] = open
      rays.setMorphAt(i, sample)
      tint.copy(amber).lerp(sun, 0.22+0.72*r).lerp(dry, spent).multiplyScalar(0.89+0.11*cos(5*i))
      rays.setColorAt(i, tint)
      if (curls.visible) {
        sample.rotation.set(tilt*0.68, a, 0.09*sin(3*i), 'YXZ')
        sample.scale.setScalar((1.16+0.24*sin(i*turn))*open)
        sample.updateMatrix()
        curls.setMatrixAt(i, sample.matrix)
      }
    })
    rays.morphTexture!.needsUpdate = rays.instanceMatrix.needsUpdate = rays.instanceColor!.needsUpdate = true
    curls.instanceMatrix.needsUpdate = true
    rays.boundingSphere = curls.boundingSphere = null
  }
}

// The slender beak ends at a crown of fine, individually curved hairs.
// Their tips spread as each seed turns out of the bundle.
function parachutes(head: T.Group, small: boolean, count: number) {
  const hairs = small ? 28 : 60
  const segments = 3
  const geometry = new T.BufferGeometry()
  const vertices = new T.BufferAttribute(new Float32Array(count*hairs*segments*6), 3)
  geometry.setAttribute('position', vertices)
  const silk = new T.LineBasicMaterial({ color: 0xfff9eb, transparent: true, depthWrite: false })
  const fluff = new T.LineSegments(geometry, silk)
  fluff.name = 'Dandelion pappus'
  head.add(fluff)
  const fibres = Array.from({ length: hairs }, (_, i) => {
    const a = i*turn
    const radial = 0.081 + 0.131*sqrt((i+0.5)/hairs) + 0.021*sin(i*9)
    return { x: radial*cos(a), z: radial*sin(a), rise: 0.089+0.068*sin(i*6.9) + 0.034*sin(24*i) }
  })
  const p = new V(), q = new V()
  function fill(index: number, frame: T.Object3D, open: number) {
    let k = index*hairs*segments*2
    for (const { x, z, rise } of fibres) {
      p.copy(frame.position)
      for (let j = 1; j <= segments; j++) {
        const t = j/segments
        const reach = t*open*(1+0.085*sin(index*3.4))
        q.set(x*reach, t*(rise + 0.054*(1-open) + 0.035*(1-t)), z*reach)
          .applyQuaternion(frame.quaternion).add(frame.position)
        vertices.setXYZ(k++, p.x, p.y, p.z)
        vertices.setXYZ(k++, q.x, q.y, q.z)
        p.copy(q)
      }
    }
  }
  return { fluff, fill }
}

function fruits(head: T.Group, core: T.Mesh, small: boolean, sites: ReturnType<typeof spiral>) {
  const count = sites.length
  const seeds = new T.InstancedMesh(new T.SphereGeometry(1, 8, 6),
    new T.MeshStandardMaterial({ color: 0x996541, roughness: 1 }), count)
  seeds.name = 'Dandelion fruits'
  const beaks = new T.InstancedMesh(new T.CylinderGeometry(0.0017, 0.0026, 1, 5).translate(0, 0.5, 0),
    new T.MeshBasicMaterial({ color: 0xe0d5be, transparent: true, opacity: 0.54, depthWrite: false }), count)
  beaks.name = 'Dandelion beaks'
  const { fluff, fill } = parachutes(head, small, count)
  head.add(seeds, beaks)
  const frame = new T.Object3D(), axis = new V()
  return (age: number) => {
    const grow = smoothstep(age, 0.674, 0.862)
    fluff.material.opacity = (small ? 0.27 : 0.177)*smoothstep(age, 0.695, 0.921)
    seeds.visible = beaks.visible = fluff.visible = grow > 0
    if (!seeds.visible) return
    sites.forEach(({ a, angle, polar, r }, i) => {
      const time = age - 0.012*sin(i*7) - 0.026*(1-r)
      const spread = smoothstep(time, 0.731, 0.958)
      const yaw = a+0.047*sin(i*4.8)*spread
      const tilt = polar+0.05*cos(1.7*i)
      frame.rotation.set(tilt*spread, yaw, 0, 'YXZ')
      frame.rotateY(i*turn)
      axis.set(0, 1, 0).applyQuaternion(frame.quaternion)
      // Travel over the rounding receptacle, keeping the foot just
      // beneath its skin even when adjacent fruits turn at different times.
      const seat = lerp(angle, tilt, spread)
      frame.position.set(sin(seat)*sin(yaw), cos(seat), sin(seat)*cos(yaw))
        .multiply(core.scale).add(core.position).addScaledVector(axis, 0.055)
      frame.scale.set(0.016, 0.066, 0.016)
      frame.updateMatrix()
      seeds.setMatrixAt(i, frame.matrix)
      const length = (0.641+0.045*sin(4*i)+0.033*cos(i*9.1))*grow
      frame.position.addScaledVector(axis, 0.059)
      frame.scale.set(1, length, 1)
      frame.updateMatrix()
      beaks.setMatrixAt(i, frame.matrix)
      frame.position.addScaledVector(axis, length)
      fill(i, frame, 0.065 + 0.935*smoothstep(time, 0.72, 0.945))
    })
    beaks.instanceMatrix.needsUpdate = seeds.instanceMatrix.needsUpdate = true
    fluff.geometry.attributes.position.needsUpdate = true
    seeds.boundingSphere = beaks.boundingSphere = fluff.geometry.boundingSphere = null
  }
}

export function dandelionFlower(small = false, form = express('Dandelion')) {
  const head = new T.Group()
  const base = new T.Mesh(new T.SphereGeometry(1, 40, 20), new T.MeshStandardMaterial({ color: 0x829346 }))
  const core = new T.Mesh(new T.SphereGeometry(1, 32, 16), new T.MeshStandardMaterial({ color: 0xe6ca8c }))
  base.name = 'Dandelion cup'
  core.name = 'Dandelion receptacle'
  head.add(base, core)
  const sites = spiral(form)
  const wrap = bracts(head), flower = florets(head, form, sites), seed = fruits(head, core, small, sites)
  function seek(age: number) {
    const ripe = smoothstep(age, 0.692, 0.89)
    // Keep the bract bases seated until the last tips have turned down.
    const width = 0.195-0.088*smoothstep(age, 0.825, 0.958)
    base.scale.set(width, 0.115, width)
    base.position.y = -0.021
    core.position.y = centre.y+0.092*ripe
    core.scale.lerpVectors(disc, ball, ripe)
    wrap(age)
    flower(age < 0.4 ? 0.4*form.open(age/0.4) : age)
    seed(age)
  }
  return { head, seek }
}
