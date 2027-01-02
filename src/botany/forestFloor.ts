import * as T from 'three'
import { express, type Expression, type Program } from './program.ts'
import { createNoise3D } from 'simplex-noise'
import { boulders, onStone } from './border.ts'
import { randomSequence } from './genome.ts'

const noise = createNoise3D(randomSequence(1901))
const { sin, cos, abs, max, pow } = Math
const { smoothstep } = T.MathUtils
const V = T.Vector3
const up = new V(0, 1, 0)
export const mossForms = ['Carpet', 'Cushions', 'Tufts'] as const
export type MossForm = typeof mossForms[number]
export const defaultMoss: MossForm = 'Tufts'

export function ground(x: number, z: number) {
  return -1.11 - z * 0.075 + 0.16 * noise(x * 0.54, z * 0.61, 1)
    + 0.08 * noise(x * 1.6, z * 1.5, 6) + 0.027 * noise(x * 5, z * 5, 7)
    + 0.27 * Math.exp(-4.3 * ((x - 0.74) ** 2 + (z - 1.29) ** 2))
    + 0.19 * Math.exp(-6 * ((x + 1.48) ** 2 + (z - 1.31) ** 2))
    + 0.3 * smoothstep(abs(x), 1.18, 3.2) - 0.85 * max(0, z - 2.3) - 0.71 * max(0, -z - 2.8)
}

const earth = new T.Color(0x362a21), granite = new T.Color(0x62615c)
const bark = new T.Color(0x604735), shade = new T.Color(0x122417), sun = new T.Color(0x679035)
const grain = (p: T.Vector3, f: number) => noise(p.x * f, p.y * f, p.z * f)

// Use object coordinates to keep grain locked to uneven surfaces on inspection.
function substrate(wood: boolean, farBank = false) {
  const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  mat.customProgramCacheKey = () => wood ? 'bark' : farBank ? 'bank' : 'mineral'
  // From above, blend the rear lip of the soil into the distant meadow.
  if (farBank) mat.transparent = mat.forceSinglePass = true
  mat.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 location3; varying vec2 grainUV;\n' + shader.vertexShader
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nlocation3=position;grainUV=uv;')
    shader.fragmentShader = `
      varying vec3 location3;
      varying vec2 grainUV;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx)*.1031);
        q += dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float grain(vec2 p) {
        vec2 i=floor(p), s=fract(p);
        s=s*s*(3.-2.*s);
        return mix(mix(hash(i),hash(i+vec2(1,0)),s.x),
          mix(hash(i+vec2(0,1)),hash(i+1.),s.x),s.y);
      }
    ` + shader.fragmentShader.replace('#include <color_fragment>', `
        #include <color_fragment>
        vec2 uv0=vec2(location3.x+location3.z*.4,location3.y-location3.z*.79);
        float dust=grain(uv0*157.);
        float grit=grain(uv0*66.+dust*.9);
        float coarse=grain(uv0*18.+grit*1.1);
        float flecks=smoothstep(.74,.97,dust*.64+grit*.36);
        float v=.21+.61*grit+.4*coarse+.35*dust;
        ${wood ? `
          vec2 b=vec2(grainUV.x*14.,grainUV.y*63.);
          b.y+=1.67*grain(b*.26)+.5*coarse;
          float split=grain(b*vec2(.73,1.8))*.52+grain(b*vec2(1.7,4.2))*.48;
          v*=.18+1.23*smoothstep(.22,.74,split);
        ` : `
          v*=.48+.85*grain(uv0*33.+coarse*2.);
        `}
        ${farBank ? 'diffuseColor.a *= smoothstep(-3.2, -2.05, location3.z + .16*(coarse-.5));' : ''}
        diffuseColor.rgb *= max(.04,v*v);
        diffuseColor.rgb += flecks*vec3(.027,.024,.016)*smoothstep(.0,.08,diffuseColor.g);
      `)
  }
  return mat
}

export function stone(x: number, y: number, z: number, w: number, h: number, d: number, detail: number) {
  const geo = new T.SphereGeometry(1, detail, detail / 2)
  const { position } = geo.attributes
  const p = new V()
  for (let i = 0; i < position.count; i++) {
    p.fromBufferAttribute(position, i)
    const r = 1 + 0.14 * noise(p.x * 1.1 + x, p.y, p.z + z)
      + 0.045 * grain(p, 3) + 0.015 * grain(p, 9)
    const top = Math.sign(p.y) * pow(abs(p.y), 0.76)
    position.setXYZ(i, x + w * p.x * r, y + h * (top * r - p.x * 0.16), z + d * p.z * r)
  }
  return geo
}

export function root(points: number[][], width: number) {
  const path = new T.CatmullRomCurve3(points.map(([x, y, z]) => new V(x, y, z)))
  const geo = new T.TubeGeometry(path, 168, width, 52)
  const { position, normal, uv } = geo.attributes
  const p = new V(), n = new V()
  const colour = []
  for (let i = 0; i < position.count; i++) {
    const t = uv.getX(i), a = uv.getY(i) * 2 * Math.PI
    const twist = a + t * 1.4 + 0.06 * sin(21 * t + 3 * a)
    const rib = sin(9 * twist + sin(3 * a)) + 0.44 * sin(21 * twist + 4 * t)
    const r = pow(1 - t, 0.72) * (1 + 0.086 * rib + 0.16 * sin(13 * t) + 0.09 * sin(a * 3 + t * 7))
    p.fromBufferAttribute(position, i).addScaledVector(n.fromBufferAttribute(normal, i), width * (r - 1))
    position.setXYZ(i, p.x, p.y, p.z)
    const c = bark.clone().multiplyScalar(0.7 + 0.25 * rib + 0.22 * grain(p, 9))
    colour.push(c.r, c.g, c.b)
  }
  geo.setAttribute('color', new T.Float32BufferAttribute(colour, 3))
  return geo
}

// Small clusters have dark, overlapping bases and lighter pointed tips.
function shoots(form: Expression, close: boolean) {
  const rand = randomSequence(504)
  const positions = [], colours = []
  for (let i = 0; i < form.count; i++) {
    const a = i * (2.4 + form.spread), r = 0.28 + 0.56 * rand()
    const h = (1.48 - r + 0.36 * rand()) * form.size(i) * form.length * (1 + form.lift)
    const width = 0.16 * form.width * form.outline(i/form.count, form.count)
    const offset = 0.21 * rand()
    if (close) {
      // The laboratory exposes the keel and folded sides of each tiny
      // shoot. Keep the two-triangle silhouette for distant carpets.
      function point(t: number, x: number) {
        const w = width * sin(Math.PI*t)**0.78
        const reach = offset*(1-t) + r*t**1.25 + 0.41*w*Math.abs(x)
        const side = w*x
        const tint = (0.27 + t)*(x === 0 ? 1.16 : 0.88)
        positions.push(reach*cos(a) - side*sin(a), -0.28 + (h+0.28)*t, reach*sin(a) + side*cos(a))
        colours.push(tint, tint, tint*0.9)
      }
      for (const x of [-1, 1]) {
        point(0, 0)
        point(0.39, x)
        point(0.39, 0)
        point(0.39, 0)
        point(0.39, x)
        point(0.72, x)
        point(0.39, 0)
        point(0.72, x)
        point(0.72, 0)
        point(0.72, 0)
        point(0.72, x)
        point(1, 0)
      }
      continue
    }
    for (const [radius, y, side, tint] of [[offset, -0.28, 0, 0.27], [r * 0.64, h * 0.68, -width, 0.82],
      [r, h, 0, 1.3], [offset, -0.28, 0, 0.27], [r, h, 0, 1.3], [r * 0.64, h * 0.68, width, 0.75]]) {
      positions.push(radius * cos(a) - side * sin(a), y, radius * sin(a) + side * cos(a))
      colours.push(tint, tint, tint * 0.9)
    }
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geo.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
  geo.computeVertexNormals()
  return geo
}

// Spread out from several pockets in the rock. The green film reaches a
// spot before the upright tufts, whose feet stay on the same stone.
function mossGrowth(rock: T.BufferGeometry, bare: T.BufferAttribute, carpet: T.InstancedMesh,
  first: number, count: number, form: Expression, centre: T.Vector3) {
  const { position, color } = rock.attributes
  const covered = color.clone()
  const mature = carpet.instanceMatrix.array.slice(first*16, (first+count)*16)
  const matrix = new T.Matrix4(), scale = new V(), point = new V()
  function arrival(x: number, y: number, z: number) {
    x -= centre.x
    y -= centre.y
    z -= centre.z
    const distance = Math.min(Math.hypot(x+0.93, y+0.64, z-1.08),
      Math.hypot(x+0.32, y+0.49, z-0.76), Math.hypot(x-0.21, y+0.83, z-1.24))
    return Math.min(0.73, distance*1.18 + grain(point.set(x,y,z), 7)*0.14 - 0.14)
  }
  const film = Array.from({ length: position.count }, (_, i) =>
    arrival(position.getX(i), position.getY(i), position.getZ(i)))
  const shoots = Array.from({ length: count }, (_, i) =>
    arrival(mature[i*16+12], mature[i*16+13], mature[i*16+14]) + 0.07 + (i%7)*0.008)
  let last = -1
  return (age: number) => {
    if (age === last) return
    last = age
    film.forEach((start, i) => {
      const t = smoothstep(age, start, start+0.15)
      for (let k = 3*i; k < 3*i+3; k++) color.array[k] = T.MathUtils.lerp(bare.array[k], covered.array[k], t)
    })
    shoots.forEach((start, i) => {
      const t = form.open(smoothstep(age, start, start+0.15))
      matrix.fromArray(mature, i*16)
      const width = t * (1.45-0.45*t)
      carpet.setMatrixAt(first+i, matrix.scale(scale.set(width, t, width)))
    })
    carpet.instanceMatrix.needsUpdate = color.needsUpdate = true
    carpet.boundingSphere = null
  }
}

export type Surface = 'soil' | 'rock' | 'root'
export type Terrain = {
  foreground?: (x: number, z: number) => number
  build: (patch: (geo: T.BufferGeometry, kind: Surface, density: number) => void) => void
  tint: (point: T.Vector3, colour: T.Color) => void
}

// Moss follows the displaced stone, wood and soil. Keep the samples and
// their neighbours fixed when comparing different habits in the laboratory.
export function forestFloor(rockOnly = false, program?: Program, border: boolean | Terrain = false) {
  const terrain = typeof border === 'object' ? border : undefined
  const group = new T.Group()
  const material = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })
  const wood = substrate(true), mineral = substrate(false)
  const patches: ((form: MossForm) => void)[] = []
  const moss = express('Velvetmoss', program)
  const carpet = new T.InstancedMesh(shoots(moss, rockOnly), material, terrain ? 3200 : border ? 14000 : 7800)
  carpet.name = 'Velvetmoss'
  const tuft = new T.Object3D()
  let used = 0
  const prepareGrowth: (() => (age: number) => void)[] = []
  // Beyond the clearing the light falls off with depth, not screen position.
  const distanceFromLight = (p: T.Vector3) => {
    // At pond ends the ground continues alongside the water into the foreground.
    const z = terrain?.foreground && p.z>2.25 ? p.z-(p.z-2.25)*.63*terrain.foreground(p.x,p.z) : p.z
    return Math.hypot(border ? 0 : p.x * .72,z-.66)
  }
  function patch(geo: T.BufferGeometry, kind: Surface, density: number, growthOrigin?: T.Vector3) {
    const { position } = geo.attributes
    geo.computeVertexNormals()
    const normals = geo.attributes.normal.clone()
    const p = new V(), n = new V()
    const base = position.clone()
    const colour = new T.Float32BufferAttribute(new Float32Array(position.count * 3), 3)
    const habitat = new Float32Array(position.count)
    const clusters = new Float32Array(position.count)
    const barkColour = geo.attributes.color
    for (let i = 0; i < position.count; i++) {
      p.fromBufferAttribute(base, i)
      n.fromBufferAttribute(normals, i)
      const fine = grain(p, 29), mottling = grain(p, 6)
      const c = kind === 'root' ? new T.Color().fromBufferAttribute(barkColour, i)
        : (kind === 'soil' ? earth : granite).clone()
      if (kind === 'soil') terrain?.tint(p, c)
      const light = 0.66 + 0.26 * mottling + 0.21 * fine + 0.21 * grain(p, 2.6)
      if (kind === 'rock') {
        c.lerp(new T.Color(0x969980), smoothstep(mottling + 0.58 * fine, 0.31, 1))
        const seam = abs(sin(10 * p.y + p.x * 3 + grain(p, 2.8) * 1.3))
        c.multiplyScalar(0.57 + 0.43 * smoothstep(seam, 0, 0.17))
      }
      const distance = distanceFromLight(p)
      const falloff = (1 - 0.95 * smoothstep(distance, 1.47, 3.64)) * (1 - 0.89 * smoothstep(p.y, 0, 3))
      c.multiplyScalar(max(0.09, light) * falloff * (0.54 + 0.46 * max(0, n.y)))
      colour.setXYZ(i, c.r, c.g, c.b)
      const damp = 0.49 * grain(p, 1.73) + 0.18 * mottling + 0.09 * fine
      habitat[i] = damp + n.y * 0.48 + (kind === 'soil' ? -0.46 : kind === 'root' ? -0.31 : -0.03)
        - 0.72 * smoothstep(distance, 1.5, 3.5) - 0.8 * smoothstep(p.y, -0.2, 1.5)
      clusters[i] = grain(p, 3.6) * 0.69 + grain(p, 12) * 0.25 + 0.1 * fine
    }
    geo.setAttribute('color', colour.clone())
    const surface = kind === 'root' ? wood : border && kind === 'soil' ? substrate(false, true) : mineral
    const mesh = new T.Mesh(geo, surface)
    mesh.name = kind
    group.add(mesh)
    const seed = patches.length * 671 + 115
    patches.push(form => {
      const first = used
      const rand = randomSequence(seed)
      const rgb = geo.attributes.color
      const c = new T.Color(), green = new T.Color()
      for (let i = 0; i < position.count; i++) {
        const cluster = clusters[i]
        const cover = form === 'Carpet' ? smoothstep(habitat[i], -0.08, 0.19)
          : form === 'Cushions' ? smoothstep(habitat[i] + cluster * 0.58, 0.035, 0.65)
          : smoothstep(habitat[i] + cluster * 0.88, 0.45, 0.88)
        const height = cover * (form === 'Cushions' ? 0.093 : form === 'Tufts' ? 0.037 : 0.016)
          * (kind === 'rock' ? 1 : 0.39)
        n.fromBufferAttribute(normals, i)
        // Adjacent soil meshes calculate their normals independently.
        // Keep their shared vertices fixed even where moss grows over them.
        p.fromBufferAttribute(base, i)
        const rim = terrain && kind === 'soil' && (geo.attributes.uv.getX(i) === 0 || geo.attributes.uv.getX(i) === 1)
        if (!rim) p.addScaledVector(n, height)
        position.setXYZ(i, p.x, p.y, p.z)
        const distance = distanceFromLight(p)
        const value = (0.69 + 0.23 * cluster + 0.33 * rand()) * (1 - 0.92 * smoothstep(distance, 1.74, 4))
        green.copy(shade).lerp(sun, 0.12 + 0.35 * cover + 0.18 * cluster).multiplyScalar(value)
        c.fromBufferAttribute(colour, i).lerp(green, smoothstep(cover, 0, 0.82))
        rgb.setXYZ(i, c.r, c.g, c.b)
        const chance = rand(), turn = rand(), length = rand()
        if (chance > density * cover || distance > 2.65 || used >= carpet.instanceMatrix.count) continue
        const size = (0.028 + length * 0.033) * (form === 'Carpet' ? 0.72 : form === 'Tufts' ? 1.43 : 1)
        tuft.position.copy(p)
        tuft.quaternion.setFromUnitVectors(up, n)
        tuft.rotateY(turn * 6.28)
        tuft.scale.setScalar(size)
        tuft.updateMatrix()
        carpet.setMatrixAt(used, tuft.matrix)
        carpet.setColorAt(used++, green.multiplyScalar(1.5 + length * 0.78))
      }
      if (growthOrigin) {
        const tuftCount = used - first
        prepareGrowth.push(() => mossGrowth(geo, colour, carpet, first, tuftCount, moss, growthOrigin))
      }
      position.needsUpdate = rgb.needsUpdate = true
      geo.computeVertexNormals()
      geo.boundingSphere = null
    })
  }
  const anchor = boulders[0]
  if (terrain) terrain.build(patch)
  else patch(stone(anchor.x, -1.04, anchor.z, anchor.w, anchor.h, anchor.d, 128), 'rock', 0.78, new V())
  if (border && !terrain) {
    for (const { x, z, w, h, d } of boulders.slice(1)) {
      const y = ground(x, z) - 0.05
      patch(stone(x, y, z, w, h, d, w > 0.8 ? 84 : 56), 'rock', x < 0 ? 0.72 : 0.37,
        new V(x - anchor.x, y + 1.04, z - anchor.z))
    }
    // A flared trunk at the shady end, with exposed roots crossing the bank.
    patch(root([[-5.67, 5.3, -1.96], [-5.37, 1.35, -1.17], [-5.16, -0.29, -0.42],
      [-4.94, -0.65, 0.66], [-4.35, -0.83, 1.93], [-3.35, -1.09, 2.48],
      [-2.66, -1.96, 3.02]], 0.66), 'root', 0.43)
    patch(root([[-5.19, -0.3, -0.47], [-4.42, -0.61, -0.71], [-3.29, -0.8, -0.4],
      [-2.76, -0.92, 0.42]], 0.29), 'root', 0.42)
    patch(root([[-2.08, -1.41, 0.88], [-1.76, -0.91, 1.51], [-0.86, -1.1, 1.97],
      [0.19, -1.16, 1.98], [0.87, -1.44, 2.72]], 0.24), 'root', 0.31)
  } else if (!rockOnly && !terrain) {
    patch(root([[2.32, 6, -2.1], [2.4, 2.5, -1.51], [2.02, 0.27, -0.8], [1.52, -0.85, 0.86],
      [1.06, -1.1, 1.77], [0.19, -1.15, 1.98], [-1.46, -1.17, 2.48], [-2.21, -2.29, 3.13]], 0.58), 'root', 0.55)
    patch(root([[1.58, -0.81, 0.62], [1.38, -1.01, 1.69], [1.26, -1.14, 2.38],
      [0.44, -1.61, 2.58]], 0.21), 'root', 0.34)
    patch(root([[-5.4, 5.2, -2.3], [-3.88, 1.33, -1.9], [-2.2, -0.53, -0.2], [-1.6, -0.94, 1.04],
      [-1.1, -1.12, 1.77], [0.2, -1.19, 2.35]], 0.49), 'root', 0.4)
  }
  if (!rockOnly && !terrain) {
    const rand = randomSequence(971)
    for (let i = 0; i < (border ? 76 : 23); i++) {
      const x = (rand() - 0.5) * (border ? 12 : 7), z = (rand() - 0.5) * 5.2
      const r = border ? 0.046 + 0.26 * rand() ** 3 : 0.09 + 0.35 * rand() ** 2
      if (border && onStone(x, z)) continue
      if (Math.hypot(x - 0.74, z - 1.29) > r + 0.43)
        patch(stone(x, ground(x, z) - 0.03, z, r, r * 0.71, r * 0.91, 16), 'rock', 0.25)
    }
    const bed = new T.PlaneGeometry(18, 11, 176, 120)
    bed.rotateX(-Math.PI / 2)
    const { position } = bed.attributes
    for (let i = 0; i < position.count; i++) position.setY(i, ground(position.getX(i), position.getZ(i)))
    patch(bed, 'soil', 0.86)
  }
  group.add(carpet)
  function setMoss(form: MossForm) {
    used = 0
    prepareGrowth.length = 0
    patches.forEach(update => update(form))
    carpet.count = used
    carpet.instanceMatrix.needsUpdate = true
    if (carpet.instanceColor) carpet.instanceColor.needsUpdate = true
    carpet.boundingSphere = null
  }
  setMoss(defaultMoss)
  function growMoss() {
    const surfaces = prepareGrowth.map(prepare => prepare())
    return (age: number) => surfaces.forEach(grow => grow(age))
  }
  return { group, setMoss, growMoss }
}
