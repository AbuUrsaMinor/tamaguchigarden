import * as T from 'three'
import { express, type Program } from './program.ts'
import { randomSequence } from './genome.ts'
import { borderWidth, onStone } from './border.ts'
import { ground } from './forestFloor.ts'
import { poses } from './surfaces.ts'
import type { Morning } from './mornings.ts'

const V = T.Vector3
const { sin, cos, pow, PI } = Math
const tau = PI * 2
const { smoothstep, clamp, lerp } = T.MathUtils

// One indexed mesh per clump. The centre vein and both edges follow the same
// bending blade, with the old outer blades carrying more weight.
export function whispergrass(single = false, program?: Program, border = false) {
  const form = express('Whispergrass', program)
  const rows = single ? 48 : 9
  const rand = randomSequence(430)
  const extraBlades = randomSequence(431)
  const grass = new T.Group()
  const steps: ((age: number) => void)[] = []
  grass.name = 'Whispergrass'
  const material = new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true })
  const spring = new T.Color(0x91a849), shadow = new T.Color(0x102619)
  const straw = new T.Color(0xb59048)
  function clump(x: number, z: number, height: number, blades: number) {
    if (border && onStone(x, z)) return
    const initial = blades
    blades = Math.round(blades * form.count / 57)
    const positions: number[] = [], colours = [], indices = []
    const offset = rand() * tau
    const lightLevel = 1 - 0.85 * T.MathUtils.smoothstep(Math.hypot(border ? 0 : x * 0.71, z - 0.45), 1.2, 3)
    // Only the original blades draw from the stream shared with site placement.
    for (let i = 0; i < Math.max(initial, blades); i++) {
      const sample = i < initial ? rand : extraBlades
      const a = i * 2.4 + sample() * 0.3
      const r = Math.sqrt(sample()), sweep = r * (0.92 + form.spread) + 0.12
      const length = height * form.size(i) * form.length * (0.53 + sample() * 0.61)
      const width = (single ? 1.28 : 1) * (0.008 + 0.016 * sample()) * (1.34 - r * 0.6)
      const twist = (sample() - 0.5) * 2.07
      const tone = (r > 0.82 && sample() < 0.29 ? straw : spring).clone().multiplyScalar(lightLevel * (0.32 + sample() * 0.46))
      if (i >= blades) continue
      for (let j = 0; j <= rows; j++) {
        const t = j / rows
        const reach = 0.11 * r + length * sweep * pow(t, 1.65)
        const y = length * t * (1 - 0.76 * sweep * t * t)
        const w = width * form.width * form.outline(t, rows) * (1.04 - t ** 1.72)
        const c = shadow.clone().lerp(tone, t ** 0.86)
        for (const k of [-1, 0, 1]) {
          const b = a + t * twist
          positions.push(cos(a) * reach - sin(b) * w * k + t * t * height * 0.12,
            y + Math.abs(k) * w * 0.48, sin(a) * reach + cos(b) * w * k)
          const light = k === 0 ? 1.27 : k === -1 ? 0.7 : 0.91
          colours.push(c.r * light, c.g * light, c.b * light)
          const q = positions.length / 3 - 1
          if (j && k !== -1) indices.push(q - 4, q - 1, q, q - 4, q, q - 3)
        }
      }
    }
    const geo = new T.BufferGeometry()
    geo.setIndex(indices)
    geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    geo.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
    geo.computeVertexNormals()
    const bunch = new T.Mesh(geo, material)
    bunch.position.set(x, ground(x, z) - 0.06, z)
    bunch.userData.phase = offset
    grass.add(bunch)
    const pos = geo.attributes.position
    const spine = new V(), point = new V()
    let last = -1
    steps.push(age => {
      const time = clamp(age - (single ? 0 : offset*0.026), 0, 0.86)
      if (time === last) return
      last = time
      bunch.visible = time > 0
      // Extend each blade along its own curve. The new tip stays narrow
      // until the folded edges part behind it. The rooted row never moves.
      for (let i = 0; i < blades; ++i) {
        const birth = (i*0.618034 % 1)*0.39
        const reach = rows*smoothstep(time, birth, birth+0.38)
        const unfurl = reach + (rows/9)*2*smoothstep(time, birth+0.38, birth+0.46)
        for (let row = 1; row <= rows; ++row) {
          const t = Math.min(row, reach)
          const ring = Math.floor(t)
          const from = (i*(rows+1) + ring)*3 + 1
          const to = (i*(rows+1) + row)*3 + 1
          spine.fromArray(positions, from*3)
          if (t > ring) spine.lerp(point.fromArray(positions, (from+3)*3), t-ring)
          const release = form.open(smoothstep(unfurl-row, 0, 1.5*(rows/9)))
          for (const side of [-1, 0, 1]) {
            point.fromArray(positions, (to+side)*3).lerp(spine, 1-release)
            pos.setXYZ(to+side, point.x, point.y, point.z)
          }
        }
      }
      pos.needsUpdate = true
      geo.computeVertexNormals()
      geo.boundingSphere = null
    })
  }
  clump(1.28, 0.43, 1.54, 57)
  if (!single) {
    clump(0.88, 0.57, 0.69, 32)
    clump(-1.36, 0.78, 0.86, 34)
    clump(0.07, 0.53, 0.72, 23)
    clump(-1.31, 1.82, 0.65, 24)
    clump(1.53, 2.14, 0.8, 41)
    for (let i = 0; i < 53; i++) {
      const x = (rand() - 0.5) * 9, z = (rand() - 0.5) * 5.2
      if (Math.abs(x) < 1.65 && z > -1.3 && z < 2.22) continue
      clump(x, z, (z > 2.1 ? 0.25 : 0.44) + rand() * (z > 2.1 ? 0.42 : 1.14), 19)
    }
  }
  // Fine seed stalks arch clear of the blades, each carrying a loose spray.
  const strawMaterial = new T.MeshLambertMaterial({ color: 0x929354 })
  const husk = new T.MeshLambertMaterial({ color: 0xd8b16b })
  function ear(x: number, z: number, height: number, bend: number) {
    height *= 1 + form.lift*0.65
    const bunch = new T.Group()
    bunch.position.set(x, ground(x, z) - 0.05, z)
    bunch.userData.phase = rand() * tau
    const spine = new T.CubicBezierCurve3(new V(), new V(-bend * 0.2, height * 0.55, 0.08),
      new V(bend * 0.35, height * 1.02, 0.16), new V(bend, height, 0.15))
    const tube = new T.TubeGeometry(spine, 36, 0.0045, 5)
    bunch.add(new T.Mesh(tube, strawMaterial))
    const heads = new T.InstancedMesh(new T.SphereGeometry(1, 6, 4), husk, 26)
    const seed = new T.Object3D()
    const grains: { node: T.Vector3, dir: T.Vector3, l: number }[] = []
    const axis = new V(0, 1, 0)
    for (let i = 0; i < heads.count; i++) {
      const t = 0.77 + 0.23 * i / (heads.count - 1)
      const a = i * 2.4
      const dir = spine.getTangentAt(t).add(new V(cos(a), 0.22, sin(a)).multiplyScalar(0.65)).normalize()
      const l = 0.021 * (0.62 + rand() * 0.51)
      const node = spine.getPointAt(t)
      grains.push({ node, dir, l })
    }
    const born = bend < 0 ? 0.54 : 0.45
    let last = -1
    function develop(age: number) {
      const time = clamp((age-born)/(1-born), 0, 1)
      if (time === last) return
      last = time
      bunch.visible = time > 0
      const rings = Math.floor(36*smoothstep(time, 0, 0.78))
      tube.setDrawRange(0, rings*5*6)
      grains.forEach(({ node, dir, l }, i) => {
        const start = 0.64 + 0.16*i/(grains.length-1)
        const open = smoothstep(time, start, start+0.2)
        seed.position.copy(node).addScaledVector(dir, l*open)
        seed.quaternion.setFromUnitVectors(axis, dir)
        seed.scale.set(0.006*open, l*open, 0.006*open)
        seed.updateMatrix()
        heads.setMatrixAt(i, seed.matrix)
      })
      heads.instanceMatrix.needsUpdate = true
      heads.boundingSphere = null
    }
    develop(1)
    steps.push(develop)
    bunch.add(heads)
    grass.add(bunch)
  }
  ear(1.34, 0.47, 1.46, 0.35)
  ear(1.25, 0.53, 1.16, -0.29)
  if (!single) ear(border ? -1.57 : -1.38, 0.89, 1.1, -0.44)
  if (!single) for (let i = 0; i < 25; i++) clump(rand() * 8 - 4, -2.54 + rand() * 0.45, 0.31 + rand() * 0.67, 13)
  if (border) {
    // Tall grasses behind the stones, low tufts along the near bank.
    const sites = randomSequence(413)
    for (let i = 0; i < 80; i++) {
      const x = (sites()-0.5)*borderWidth
      if (Math.abs(x) < 1.8) continue
      const z = i < 37 ? -2.35 + sites()*1.7 : 1.17 + sites()*1.64
      const height = i < 37 ? 0.83 + sites()*1.18 : 0.26 + sites()*0.43
      clump(x, z, height, 19)
    }
    for (const [x, z, height, lean] of [
      [-3.05, 0.67, 1.18, -0.3], [2.28, 0.53, 1.5, 0.38],
      [4.25, 0.36, 1.8, -0.33], [5.47, 1.46, 1.19, 0.38],
    ]) {
      clump(x, z, height, 43)
      ear(x, z, height*1.14, lean)
      ear(x+0.07, z, height*0.91, -lean*0.72)
    }
  }
  function breeze(time: number) {
    for (const bunch of grass.children) {
      const a = bunch.userData.phase
      bunch.rotation.z = 0.04 * sin(time * 1.55 + a) + 0.026 * sin(time * 0.74 - bunch.position.x)
    }
  }
  return { grass, breeze, seek: (age: number) => steps.forEach(step => step(age)) }
}

export function dewcaps(steps?: ((cap: Morning['caps'][number]) => void)[], single = false, program?: Program) {
  const form = express('Dewcap', program)
  const cluster = new T.Group()
  cluster.name = 'Dewcap'
  const rand = randomSequence(850)
  const ivory = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.94 })
  const skin = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, side: T.DoubleSide })
  const rim = new T.Color(0xffdeaa)
  function cap(x: number, z: number, height: number, radius: number, dome: number, lean: number) {
    radius *= Math.sqrt(form.width)
    dome *= form.length
    height *= 1 + form.lift*0.68
    lean *= 1 + form.spread*2
    const origin = new V(x, single ? 0 : ground(x, z) - 0.065, z)
    const neck = new V(x + lean, origin.y + height, z + rand() * 0.094)
    const stem = new T.CubicBezierCurve3(origin, origin.clone().add(new V(lean, height * 0.46, 0)),
      neck.clone().add(new V(-0.06, -height * 0.32, 0)), neck)
    const stalk = new T.TubeGeometry(stem, 24, radius * 0.102, 12)
    const { position, normal, uv } = stalk.attributes
    const fibres = []
    for (let j = 0; j < position.count; j++) {
      const t = uv.getX(j)
      const thick = 0.78 * (1 - t) ** 4 + 0.44 * t ** 6 + 0.047 * sin(uv.getY(j) * 65)
      const p = new V().fromBufferAttribute(position, j).addScaledVector(
        new V().fromBufferAttribute(normal, j), thick * radius * 0.13)
      position.setXYZ(j, p.x, p.y, p.z)
      const v = (0.36 + 0.45 * sin(t * PI) + 0.09 * cos(uv.getY(j) * 31 + 1.5 * t))
      fibres.push(v * 0.59, v * 0.245, v * 0.152)
    }
    stalk.setAttribute('color', new T.Float32BufferAttribute(fibres, 3))
    const stalkMesh = new T.Mesh(stalk, ivory)
    cluster.add(stalkMesh)
    const hood = new T.Group()
    hood.position.copy(neck)
    hood.rotation.set(-0.38 - rand() * 0.19, rand() * 0.48, -lean * 1.5)
    cluster.add(hood)
    const pitch = hood.rotation.x
    const phase = rand() * tau
    const capColour = new T.Color(0x733738).lerp(new T.Color(0xd57036), rand() * 0.77)
    const gills = form.count
    // The top folds under at the rim. Alternate high and low radial ridges
    // beneath it so the gills cast fine shadows right up to the stem.
    const segments = gills * 4
    // Sample the original cap skin by angle, independent of the gill count.
    const specks = Array.from({ length: 18 * 145 }, rand)
    const geo = new T.PlaneGeometry(1, 1, segments, 28)
    const coords = geo.attributes.position
    const button = geo.clone(), spent = geo.clone()
    const colours = []
    for (let row = 0; row <= 28; row++) {
      const under = row > 17
      const t = under ? (row - 17) / 11 : row / 17
      const theta = t * PI * 0.53
      for (let k = 0; k <= segments; k++) {
        const a = k / segments * tau
        const wave = 0.064 * sin(a * 3 + phase) + 0.025 * cos(7 * a + phase) + 0.012 * sin(13 * a)
        const ridge = (0.5 + 0.5 * cos(gills * a)) ** 2 * form.size(Math.round(k/4) % gills)
        const scallop = 1 + (form.outline(k/segments, segments)-1)*0.51
        const r = (under ? sin(PI * 0.53) * (1 - 0.89 * t) : sin(theta)) * (1 + wave * 0.54) * scallop
        const y = under ? -0.094 * dome + t * 0.28 - (0.048 + ridge * 0.14) * sin(t * PI)
          : dome * (cos(theta) - 0.28 * sin(theta) ** 2 * cos(theta))
        const index = row * (segments + 1) + k
        const x = cos(a) * radius * r, z = sin(a) * radius * r
        coords.setXYZ(index, x, radius * (y + r*r*wave), z)
        // The rim starts curled in against the stem. The gills travel
        // with it as the bell flares, then the thin margin turns up.
        const edge = under ? 1-t : t
        const narrow = under ? lerp(0.24, 0.11, t)/(1-0.89*t)
          : lerp(0.69, 0.24, smoothstep(edge, 0.42, 1))
        button.attributes.position.setXYZ(index, x*narrow, radius*(y - 0.76*edge**2), z*narrow)
        spent.attributes.position.setXYZ(index, x, radius*(y*0.52 + edge**3*(0.39+wave*3)), z)
        const c = under ? new T.Color(0xffd49f).multiplyScalar((0.89 + ridge * 1.23) * (1 - 0.84 * t))
          : capColour.clone().lerp(rim, t ** 8).multiplyScalar(0.54 + 0.39 * ridge * t + 0.24 * specks[row*145 + Math.round(144*k/segments)] + 0.059 * sin(13 * a))
        colours.push(c.r, c.g, c.b)
      }
    }
    geo.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
    geo.computeVertexNormals()
    button.computeVertexNormals()
    spent.computeVertexNormals()
    const bell = new T.Mesh(poses(geo, button, spent), skin)
    hood.add(bell)
    steps?.push(({ height, width, fade }) => {
      stalkMesh.visible = hood.visible = height > 0
      const spread = form.open(smoothstep(width, 0.49, 1))
      const girth = Math.sqrt(height)
      stalkMesh.scale.set(girth, height, girth)
      stalkMesh.position.copy(origin).multiply(stalkMesh.scale).negate().add(origin)
      hood.position.copy(neck).multiply(stalkMesh.scale).add(stalkMesh.position)
      hood.scale.setScalar(Math.sqrt(width) * (1 - 0.21*fade))
      hood.rotation.x = pitch*spread + fade*0.66
      bell.morphTargetInfluences![0] = (1-spread) * (1-fade)
      bell.morphTargetInfluences![1] = fade
    })
  }
  cap(0.68, 1.15, 0.83, 0.217, 1.08, -0.018)
  cap(0.94, 1.29, 0.61, 0.173, 1.16, 0.058)
  cap(0.64, 1.47, 0.51, 0.132, 0.91, -0.14)
  cap(0.83, 1.53, 0.29, 0.101, 1.21, 0.005)
  if (!single) cap(-1.39, 1.38, 0.47, 0.137, 0.98, -0.03)
  if (!single) cap(-1.61, 1.22, 0.28, 0.093, 1.05, 0.025)
  return cluster
}
