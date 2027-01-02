import * as T from 'three'
import { tintStalk, tissue } from '../rendering/tissue.ts'
import { moonveil } from './genome.ts'
import type { Study } from './growth.ts'
import { bladeSection, veinPhase, type LeafRecipe } from './leafRecipe.ts'
import { fanPose } from './fanBlade.ts'
import { grassPose } from './grassBlade.ts'
import { leafWindows, splitMargin } from './leafWindows.ts'
import { stalk } from './surfaces.ts'

const { smoothstep } = T.MathUtils
const { sin, cos, PI } = Math


// Keep the two skins and the entire rim welded, including at the ends.
// The same grid is reused when the user edits a trait or reverses time.
function bladeGrid(rows: number, half: number, windows?: ReturnType<typeof leafWindows>) {
  const stride = 2*half + 1, face = (rows + 1)*stride
  const mesh = new T.BufferGeometry()
  const indices: number[] = []
  function quad(a: number, b: number, c: number, d: number) {
    indices.push(a, b, c, a, c, d)
  }
  function rim(a: number, b: number) {
    quad(b, a, a + face, b + face)
  }
  const uv = new T.BufferAttribute(new Float32Array(face * 4), 2)
  for (let i = 0; i <= rows; i++) {
    for (let j = 0; j < stride; j++) {
      const k = i * stride + j
      for (const index of [k, k + face]) uv.setXY(index, j / (2 * half), i / rows)
      if (j && i && !windows?.cut(i-1, j-1)) {
        quad(k - stride - 1, k - stride, k, k - 1)
        quad(face + k - 1, face + k, face + k - stride, face + k - stride - 1)
        if (windows) {
          if (windows.cut(i-1, j)) rim(k - stride, k)
          if (windows.cut(i-1, j-2)) rim(k - 1, k - stride - 1)
          if (windows.cut(i, j-1)) rim(k, k - 1)
          if (windows.cut(i-2, j-1)) rim(k - stride - 1, k - stride)
        }
      }
      if (i && j === 0) rim(k, k - stride)
      if (i && j === stride - 1) rim(k - stride, k)
      if (j && i === 0) rim(k - 1, k)
      if (j && i === rows) rim(k, k - 1)
    }
  }
  mesh.setIndex(indices)
  mesh.setAttribute('uv', uv)
  for (const key of ['position', 'anatomy']) {
    mesh.setAttribute(key, new T.BufferAttribute(new Float32Array(face * 6), 3).setUsage(T.DynamicDrawUsage))
  }
  return mesh
}

function sections(recipe: LeafRecipe, rows: number) {
  return Array.from({ length: rows + 1 }, (_, i) => {
    const t = i / rows
    return { t, origin: veinPhase(recipe, t), left: bladeSection(recipe, t, -1), right: bladeSection(recipe, t, 1) }
  })
}

export function bladeStudy(recipe: LeafRecipe, veins: T.Texture, light: T.IUniform<number>, clock: Study, leaflet = 0,
  rows = recipe.fan ? 30 : recipe.division ? 100 : recipe.windows ? 342 : 228) {
  const group = new T.Group()
  if (clock.border) rows = recipe.division ? 16 : recipe.spines ? 48 : 24
  const half = clock.border ? 4 : recipe.fan ? 128 : recipe.division ? 7 : recipe.windows ? 26 : recipe.wax ? 20 : 12
  const stride = 2*half + 1, face = (rows + 1)*stride
  const windows = recipe.windows ? leafWindows(recipe, rows, half) : undefined
  const blade = bladeGrid(rows, half, windows)
  let pose = recipe.fan ? fanPose(blade, rows, half, recipe)
    : recipe.basal ? grassPose(blade, rows, half) : undefined
  const skin = tissue(moonveil, 'leaf', veins, light)
  const green = tintStalk(tissue(moonveil, 'stem', veins, light), recipe.surface)
  const silhouette = { value: false }
  skin.side = T.FrontSide
  skin.defines.STUDY_BLADE = 1
  if (recipe.fan) skin.defines.STUDY_FAN = 1
  if (recipe.fan?.forks) skin.defines.STUDY_FORKS = 1
  if (recipe.basal) skin.defines.STUDY_PARALLEL = 1
  if (recipe.surface) {
    skin.defines.STUDY_SURFACE = 1
    if (recipe.surface.network) {
      skin.defines.STUDY_NETWORK = 1
      skin.uniforms.bladeLength = { value: recipe.length }
    }
    skin.uniforms.surface = { value: recipe.surface }
    skin.uniforms.leaflet = { value: leaflet }
  }
  if (recipe.wax) skin.defines.STUDY_WAX = 1
  if (windows) skin.defines.STUDY_WINDOWS = 1
  for (const mat of [green, skin]) {
    mat.defines.STUDY_OUTLINE = 1
    mat.uniforms.silhouette = silhouette
  }
  const paired = recipe.division && recipe.division.pairs > 1
  const petiole = new T.CubicBezierCurve3(new T.Vector3(recipe.division ? 0 : -0.15, 0, 0),
    new T.Vector3(paired ? -0.008 : -0.04, 0.26, 0.05),
    new T.Vector3(0, 0.58, 0), new T.Vector3(0, 0.92, 0))
  const support = new T.Mesh(stalk(petiole, recipe.division ? 0.021 : 0.049, 0.36, [], 0.95, clock.border ? 9 : 44), green)
  support.position.y = recipe.division ? 0 : -2.35
  group.add(support, new T.Mesh(blade, skin))
  support.visible = !recipe.basal && !recipe.wax
  const { position, anatomy } = blade.attributes
  let layout = pose ? [] : sections(recipe, rows)
  clock.shapeLeaf = (next, outline) => {
    if (recipe !== next) {
      if (next.surface) skin.uniforms.surface.value = next.surface
      if (!pose) layout = sections(next, rows)
      if (next.fan) pose = fanPose(blade, rows, half, next)
    }
    recipe = next
    silhouette.value = outline
  }
  clock.seek = age => {
    const stalkLength = recipe.fan?.forks ? 1.96 : recipe.fan ? 1.48 : recipe.division ? 0.13 : recipe.petiole ?? 1
    support.scale.y = stalkLength * (0.32 + 0.68 * smoothstep(age, 0, 0.39))
    const joint = support.position.y + (support.visible ? 0.86*support.scale.y : 0)
    if (pose) pose(recipe, age, joint)
    else unfold(recipe, age, joint)
    anatomy.needsUpdate = position.needsUpdate = true
    blade.computeVertexNormals()
    blade.boundingSphere = null
  }
  return group

  function unfold(g: LeafRecipe, age: number, joint: number) {
    let y = joint, z = 0
    for (let i = 0; i <= rows; i++) {
      const { t, origin, left, right } = layout[i]
      // Pay out the rib a segment at a time. The furled tip straightens last.
      const extension = smoothstep(age, 0.44 * t, 0.44 * t + 0.29)
      const reach = 0.265 + 0.735 * extension
      const curl = (1 - smoothstep(age, 0.38 + 0.26*t, 0.78 + 0.22*t)) * (1.29*t**4 - 0.21)
      const bend = curl + 0.19 * cos(4.6*t) + 0.29*t**8
      const length = i ? reach * g.length / rows : 0
      const dy = cos(bend), dz = sin(bend)
      y += length * dy
      z += length * dz
      const lean = (1 - smoothstep(age, 0, 0.65)) * (0.19*t + 0.19*sin(PI*t))
      const centre = 0.11 * sin(5.3*t) * t * reach + lean * (g.division ? 0.32 : 1)
      const twist = g.twist * sin(5*t - 1.1) * reach
      // Both skins taper into the tip. Retain a very thin rim so the last
      // row still has an outward normal when inspected edge-on.
      const taper = 0.035 + 0.965 * Math.min(1, Math.sqrt(18*t), Math.sqrt(7*(1 - t)))
      for (let side = -1; side <= 1; side += 2) {
        const { radius, phase, bay, edge } = side < 0 ? left : right
        const start = 0.145 + 0.46*t + side*0.027
        const open = smoothstep(age, start, start + 0.345)
        const fold = 1.14 * (1 - open) + (g.fold ?? 0)*open + side*twist
        const spread = cos(fold), lift = sin(fold)
        const width = 0.34 + 0.37*extension + 0.29*open
        // Future lobes fill out along their own ribs while the bays lag.
        const lobe = 1 - g.lobes * (bay + (1 - bay) * (1 - open) * 0.46)
        const span = Math.max(0.002, radius * (windows ? 1 : lobe))
        const split = windows && splitMargin(g, phase, t, side, open)
        for (let j = side < 0 ? 1 : 0; j <= half; j++) {
          const k = i * stride + half + side*j
          const u = windows?.across(i, j, side, age) ?? j / half
          // The teeth only move the rim. They cannot pull on an interior vein.
          let x = u * span, v = t
          if (split) {
            const radial = u - split.slit*Math.max(0, (u - 0.285)/0.715)
            const rounding = smoothstep(radial, 0.53, 0.95)
            x = radial * (span + rounding*(split.rimWidth - span))
            v += split.turn*rounding
          }
          if (j === half) x += edge
          const sweep = windows ? (v - 0.117)*(0.23 + 1.58*x/g.breadth)*(1 - 0.24*smoothstep(v, 0.48, 0.88))
            : (1 - t*t)*(1 - 0.72*x/g.breadth)
          const rake = g.rake * x * sweep * (0.54 + 0.46*open) + g.length*(v-t)
          const shoulder = g.shoulder * (1 - Math.exp(windows ? -5.2*x : -3.8*x*x)) * Math.exp(-9*v)
          // Ease out from the shared junction towards each side's own lobe.
          const branch = origin + (phase - origin) * smoothstep(u, g.division ? 0.08 : 0, 1)
          const vein = cos(2*PI*branch)
          const relief = (g.spines ? 0.18*cos(PI*phase)*u*u : 0) + g.cup * u*u + (g.surface?.relief ?? 1) * (0.028*vein + 0.021*sin(28*t + side*3*u))
          const distance = x * width
          const across = side * distance * spread
          const depth = distance * (lift + open*relief)
          const notch = g.notch ? g.notch * t**6 * Math.exp(-7*x) : 0
          const rise = (rake - shoulder - notch + (g.wax ? 0.128*t**56 : 0)) * reach
          const rib = 0.022 * (g.surface?.relief ?? 1) * (1 - t) * Math.exp(-44*x)
          const layer = g.wax
            ? 0.5*g.thickness*width*(0.012 + Math.sqrt((1-u*u)*sin(PI*t)))
            : (0.5*g.thickness*taper*(1 - 0.49*u*u) + rib) * (0.45 + 0.55*width)
          for (let sign = -1; sign <= 1; sign += 2) {
            const index = sign === 1 ? k : k + face
            const h = depth + sign*layer
            position.setXYZ(index, centre + across, y + rise*dy - h*dz, z + rise*dz + h*dy)
            anatomy.setXYZ(index, branch, x, sign)
          }
        }
      }
    }
  }
}
