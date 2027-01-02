import type { Expression } from './program.ts'
import { inheritedLeaf } from './inheritedLeaf.ts'
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { compoundLeaf } from './compoundLeaf.ts'
import { gardenStake, grippingTendril, radialAngle, searchingPoint, type Stake } from './climber.ts'
import { bladeStudy } from './bladeStudy.ts'
import { idleClock, type Study } from './growth.ts'
import type { LeafRecipe } from './leafRecipe.ts'
import { extension, leafAngle, stemPlan, type Shoot, type StemRecipe } from './stemRecipe.ts'
import { joinSeam, poses } from './surfaces.ts'

const V = T.Vector3
const { clamp, smoothstep, lerp } = T.MathUtils
const { sin, cos, exp, max, min, sqrt, ceil, round, PI } = Math
const ages = [0, 0.2, 0.35, 0.5, 0.65, 0.8, 1]

type Part = T.Mesh<T.BufferGeometry, T.ShaderMaterial>

// Sample one opening leaf and share it between every node. Each leaf only
// needs its own blend of these poses, with its petiole base at the origin.
function leafPoses(recipe: LeafRecipe, veins: T.Texture, light: T.IUniform<number>, border?: boolean) {
  const clock = idleClock(border)
  // Teeth need more rows than a smooth or lobed edge. Fans have their own grid.
  const rows = recipe.fan ? undefined : recipe.margin.count ? 176 : 96
  const study = recipe.division ? compoundLeaf(recipe, veins, light, clock, 52) : bladeStudy(recipe, veins, light, clock, 0, rows)
  const blades: Part[] = [], stalks: Part[] = []
  study.traverse(part => {
    if (part instanceof T.Mesh) {
      const parts = part.material.defines.STUDY_BLADE ? blades : stalks
      parts.push(part)
    }
  })
  // Bake the leaflet hinges and their stalks together. Even a divided leaf
  // needs just two draws per node, with the same weights on both materials.
  study.position.set(0.15, recipe.division ? 0 : -stalks[0].position.y, 0)
  function sample(parts: Part[]) {
    const surfaces = parts.map(part => part.geometry.clone().applyMatrix4(part.matrixWorld))
    return surfaces.length === 1 ? surfaces[0] : mergeGeometries(surfaces)!
  }
  const samples = ages.map(age => {
    clock.seek(age, 0)
    study.updateMatrixWorld(true)
    return { blade: sample(blades), support: sample(stalks) }
  })
  function template(key: 'blade' | 'support', material: T.ShaderMaterial) {
    const geometry = samples[samples.length-1][key]
    poses(geometry, ...samples.slice(0, -1).map(sample => sample[key]))
    geometry.computeBoundingSphere()
    return { geometry, material }
  }
  return { blade: template('blade', blades[0].material), support: template('support', stalks[0].material) }
}

// Fine pale hairs, scattered around the stem and leaning towards its tip.
function hairs(tube: T.TubeGeometry, count: number) {
  const geo = new T.BufferGeometry()
  const position = new T.BufferAttribute(new Float32Array(count*9), 3)
  geo.setAttribute('position', position)
  const mesh = new T.Mesh(geo, new T.MeshBasicMaterial({
    color: 0xd6e8bd, side: T.DoubleSide, transparent: true, opacity: 0.6, depthWrite: false,
  }))
  const out = new V(), base = new V(), tip = new V()
  function seek(reach: number, girth: (u: number) => number, point: (u: number) => T.Vector3) {
    const segments = tube.parameters.tubularSegments
    for (let i = 0; i < count; i++) {
      const u = min((i + 0.5)/count, reach)
      const ring = round(u*segments)
      const a = i*2.39996
      // Hairs ahead of the growing tip stay folded away inside it.
      const length = (i + 0.5)/count > reach ? 0 : 0.026 + 0.022*((i*0.618)%1)
      out.copy(tube.normals[ring]).multiplyScalar(cos(a)).addScaledVector(tube.binormals[ring], sin(a))
      base.copy(point(u)).addScaledVector(out, length ? girth(u) : 0)
      tip.copy(base).addScaledVector(out, length).addScaledVector(tube.tangents[ring], length*0.5)
      position.setXYZ(i*3, base.x, base.y, base.z)
      base.addScaledVector(tube.tangents[ring], length*0.2)
      position.setXYZ(i*3 + 1, base.x, base.y, base.z)
      position.setXYZ(i*3 + 2, tip.x, tip.y, tip.z)
    }
    position.needsUpdate = true
    geo.boundingSphere = null
  }
  return { mesh, seek }
}

// A broad foot narrows into a backward hook. Its local Y points out of the
// cane and Z points down the shoot, even after the cane turns over.
function prickles(tube: T.TubeGeometry, count: number, radius: number) {
  const hook = new T.CylinderGeometry(0, 1, 1, 10, 9, true)
  const { position } = hook.attributes
  const colour = new T.BufferAttribute(new Float32Array(position.count*3), 3)
  const base = new T.Color(0x995031), tip = new T.Color(0xffc991), tint = new T.Color()
  for (let i = 0; i < position.count; i++) {
    const t = position.getY(i) + 0.5
    const taper = 0.32 + 0.68*(1-t)**3
    position.setXYZ(i, position.getX(i)*0.27*taper, t*(1.55 - 0.55*t) - 0.08,
      position.getZ(i)*0.52*taper + 0.69*t*t - 0.14*t)
    tint.copy(base).lerp(tip, t**2)
    colour.setXYZ(i, tint.r, tint.g, tint.b)
  }
  hook.setAttribute('color', colour)
  hook.computeVertexNormals()
  joinSeam(hook, 10)
  const mesh = new T.InstancedMesh(hook, new T.MeshLambertMaterial({ vertexColors: true }), count)
  mesh.name = 'Prickles'
  const { path, tubularSegments, radialSegments } = tube.parameters
  // Use fixed vertices of the actual stem surface so even the rough bark
  // and swellings beneath a leaf move the foot outwards as the shoot ages.
  const sites = Array.from({ length: count }, (_, i) => {
    const ring = round((i + 0.66 + 0.18*sin(7.5*i))*tubularSegments/(count + 0.7))
    const u = ring/tubularSegments
    const vertex = ring*(radialSegments+1) + round(((0.2+i*0.382)%1)*radialSegments)
    const up = new V().fromBufferAttribute(tube.attributes.normal, vertex)
    const back = tube.tangents[ring].clone().negate()
    const frame = new T.Matrix4().makeBasis(new V().crossVectors(up, back), up, back)
    const length = radius*(1.84 + 0.42*sin(i*3.78))*(1 - 0.33*u)
    return { vertex, frame, u, length }
  })
  const foot = new V(), matrix = new T.Matrix4(), size = new V()
  function seek(reach: number) {
    mesh.count = 0
    for (const { vertex, frame, u, length } of sites) {
      if (u >= reach) break
      foot.fromBufferAttribute(tube.attributes.position, vertex)
      size.setScalar(length*smoothstep((reach-u)*path.getLength(), 0, 0.32))
      mesh.setMatrixAt(mesh.count++, matrix.copy(frame).scale(size).setPosition(foot))
    }
    mesh.instanceMatrix.needsUpdate = true
    mesh.boundingSphere = null
  }
  return { mesh, seek }
}

// The centre line is fixed on the finished stem. Growth reveals more of it,
// while older wood thickens around the same joints.
export function shootTube(g: StemRecipe, shoot: Shoot, radius: number, material: T.Material, border = false) {
  const sides = border ? 8 : 16
  const segments = (shoot.depth ? 40 : 160) / (border ? 2 : 1)
  const geo = new T.TubeGeometry(shoot.path, segments, 1, sides)
  const { position, normal } = geo.attributes
  const out = normal.array.slice()
  const colour = new T.BufferAttribute(new Float32Array(position.count*3), 3)
  geo.setAttribute('color', colour)
  const green = new T.Color(g.fuzz ? 0x7d9c55 : 0x6f9142), wood = new T.Color(0x584638), tint = new T.Color()
  const mesh = new T.Mesh(geo, material)
  const fuzz = g.fuzz ? hairs(geo, shoot.depth ? 120 : 520) : undefined
  if (fuzz) mesh.add(fuzz.mesh)
  const hooks = g.prickles ? prickles(geo, round(g.prickles*shoot.path.getLength()/g.length), radius) : undefined
  if (hooks) mesh.add(hooks.mesh)
  const blush = new T.Color(0xa84639)
  function girth(u: number, age: number, reach: number) {
    const node = round(u*shoot.nodes)
    const swell = node ? 0.2*exp(-(((u*shoot.nodes - node)/0.11)**2)) : 0
    const since = age - shoot.start - shoot.duration*u
    return radius * (1 - 0.74*g.taper*u) * (0.52 + 0.48*smoothstep(since, 0, 0.45))
      * (1 + swell) * (0.35 + 0.65*sqrt(clamp((reach - u)/0.07, 0, 1)))
  }
  function seek(age: number) {
    mesh.visible = age > shoot.start
    if (!mesh.visible) return
    const reach = extension(shoot, age)
    const point = (u: number) => g.stake ? searchingPoint(shoot, u, reach) : shoot.path.getPointAt(u)
    for (let i = 0; i <= segments; i++) {
      const u = min(i/segments, reach)
      const centre = point(u)
      const ring = round(u*segments)
      const thick = i/segments > reach ? 0 : girth(u, age, reach)
      const since = age - shoot.start - shoot.duration*u
      const bark = g.bark*smoothstep(since, 0, 0.45)
      for (let k = 0; k <= sides; k++) {
        const a = 2*PI*(k % sides)/sides
        const furrow = sin(5*a + 3*sin(17*u))
        const size = thick * (1 + bark*(0.065*furrow + 0.035*sin(83*u + 3*a)))
        const from = (ring*(sides + 1) + k)*3, j = i*(sides + 1) + k
        position.setXYZ(j, centre.x + out[from]*size, centre.y + out[from+1]*size, centre.z + out[from+2]*size)
        tint.copy(green).lerp(wood, g.bark*smoothstep(since, 0.02, 0.34))
          .multiplyScalar(1 - bark*0.24*max(0, -furrow) + 0.07*sin(31*u + a))
        if (hooks) tint.lerp(blush, 1 - smoothstep(since, 0, 0.22))
        colour.setXYZ(j, tint.r, tint.g, tint.b)
      }
    }
    position.needsUpdate = colour.needsUpdate = true
    geo.computeVertexNormals()
    joinSeam(geo, sides)
    geo.boundingSphere = null
    fuzz?.seek(reach, u => girth(u, age, reach), point)
    hooks?.seek(reach)
  }
  return { mesh, seek, girth }
}

// A free tendril coils in the air beyond its branch.
function freeTendril(base: T.Vector3, yaw: number) {
  const out = new V(cos(yaw), 0, sin(yaw)), side = new V(-sin(yaw), 0, cos(yaw)), up = new V(0, 1, 0)
  const at = (reach: number, rise: number, across = 0) => base.clone()
    .addScaledVector(out, reach).addScaledVector(up, rise).addScaledVector(side, across)
  const points = Array.from({ length: 7 }, (_, i) => at(0.46*i/6, 0.22*sin(i/6*PI/2), 0.04*sin(i/6*PI)))
  for (let i = 1; i <= 32; i++) {
    const s = i/32, a = s*2*PI*2.6, r = 0.1*(1 - 0.72*s)
    points.push(at(0.46 + r*sin(a) + 0.16*s, 0.12 + r*cos(a), 0.09*s))
  }
  return new T.CatmullRomCurve3(points)
}

function tendril(shoot: Shoot, node: number, yaw: number, material: T.Material, stake?: Stake) {
  const base = shoot.path.getPointAt(node/shoot.nodes)
  const segments = 128, faces = 8, thickness = 0.015
  const grip = stake && grippingTendril(base, stake, thickness)
  const path = grip ?? freeTendril(base, stake ? radialAngle(base, stake) + PI/2 : yaw)
  const mesh = new T.Mesh(new T.TubeGeometry(path, segments, thickness, faces), material)
  mesh.name = grip ? 'Gripping tendril' : 'Tendril'
  const passed = shoot.start + shoot.duration*node/shoot.nodes
  function seek(age: number) {
    const progress = clamp((age - passed - 0.035)/0.28, 0, 1)
    mesh.visible = progress > 0
    mesh.geometry.setDrawRange(0, ceil(progress*segments)*faces*6)
  }
  return { mesh, seek }
}

export function stemStudy(g: StemRecipe, recipe: LeafRecipe, veins: T.Texture, light: T.IUniform<number>, clock: Study,
  shoots = stemPlan(g), form?: Expression) {
  const group = new T.Group()
  // Stand the lowest joint on the laboratory soil and leave headroom
  // below the controls for the tallest crown.
  group.scale.setScalar(0.91)
  group.position.y = -1.72 + 2.29*0.91
  const stake = g.petioleGrip ?? g.stake
  if (stake) group.add(gardenStake(stake))
  const bark = new T.MeshLambertMaterial({ vertexColors: true })
  const thread = new T.MeshLambertMaterial({ color: 0xb5ca64, emissive: 0x1c2209 })
  const posesFor = (leaf: LeafRecipe) => leafPoses(form ? inheritedLeaf(leaf, form) : leaf, veins, light, clock.border)
  let template = posesFor(recipe)
  let current = recipe

  const radii: number[] = []
  const organs: { seek: (age: number) => void }[] = []
  const nodes: {
    shoot: Shoot, node: number, yaw: number, born: number, falls: number, open: number, droop: number,
    grip?: T.Mesh<T.TubeGeometry>, spread: number, size: number, leaf: T.Group, blade: Part, support: Part,
  }[] = []
  for (const [index, shoot] of shoots.entries()) {
    const parent = shoots[shoot.parent]
    radii[index] = parent ? radii[shoot.parent]*(1 - 0.74*g.taper*shoot.joint/parent.nodes)*0.66
      : g.thickness*(shoot.rank ? 0.78 - 0.065*shoot.rank : 1)
    // Turning off a branch must not change where the others grow.
    if (shoot.depth && shoot.rank > g.branches) continue
    const tube = shootTube(g, shoot, radii[index], bark, clock.border)
    tube.mesh.name = 'Shoot ' + index
    organs.push(tube)
    group.add(tube.mesh)
    for (let node = 1; node <= shoot.nodes; node++) {
      const tip = node === shoot.nodes
      if (g.tendrils && !tip && node % 2) {
        const coil = tendril(shoot, node, leafAngle(g, shoot, node) + PI, thread, shoot.depth ? undefined : g.stake)
        organs.push(coil)
        group.add(coil.mesh)
      }
      // A young leaf rides the growing tip from the previous joint onwards.
      const born = shoot.start + shoot.duration*(node - 1)/shoot.nodes
      const passed = shoot.start + shoot.duration*node/shoot.nodes
      const sheds = g.shed && (shoot.depth ? node === 1 : node <= shoot.nodes - 3)
      // The first leaves of the main stem stay small, as do those on a hook.
      const nods = g.hook && tip && !shoot.depth
      const nearHook = g.hook && !shoot.depth && node >= shoot.nodes - 2 && !tip
      const young = nearHook ? 0.4 + 0.2*(shoot.nodes-node) : !shoot.depth && node < 3 ? 0.36 + 0.24*node : 1
      const count = g.opposite ? 2 : tip ? g.tuft + (nods ? 1 : 0) : 1
      for (let pair = 0; pair < count; pair++) {
        const leaf = new T.Group()
        const blade: Part = new T.Mesh(template.blade.geometry, template.blade.material)
        const support: Part = new T.Mesh(template.support.geometry, template.support.material)
        leaf.name = `Leaf ${index}.${node}.${pair}`
        leaf.add(support, blade)
        group.add(leaf)
        // The small folded leaf rides the end of its own winding petiole.
        const coil = g.petioleGrip && !tip && node%2 === 0 && pair === 1
          ? grippingTendril(shoot.path.getPointAt(node/shoot.nodes), g.petioleGrip, 0.014, 1.05) : undefined
        const grip = coil && new T.Mesh(new T.TubeGeometry(coil, 96, 0.014, 8), thread)
        if (grip) {
          grip.name = 'Gripping petiole '+node
          group.add(grip)
        }
        nodes.push({
          shoot, node, born: grip ? passed : born, leaf, blade, support, grip,
          yaw: leafAngle(g, shoot, node) + pair*2*PI/(g.opposite ? 2 : g.tuft),
          falls: sheds ? passed + 0.3 : Infinity,
          // A hooked tip carries a drooping cluster of folded leaves.
          open: nods ? 0.44 : nearHook ? young + 0.05 : 1,
          droop: nods ? 0.75 + 0.3*pair : 0,
          spread: g.opposite ? 1.18 : nods ? 0.75 : tip ? 1.05 - 0.36*pair : 1.08,
          size: g.leaf * (form?.size(node-1) ?? 1) * [0.25, 0.22, 0.2][shoot.depth] * young * (nods ? 0.65 : 1) * (g.opposite ? 1 : 1 - 0.18*pair),
        })
      }
    }
  }

  const out = new V(), along = new V(), face = new V(), upper = new V(), across = new V()
  const basis = new T.Matrix4()
  const vertical = new V(0, 1, 0), tilt = new T.Quaternion(), radial = new V()
  function placeLeaf({ shoot, node, yaw, born, falls, open, droop, grip, spread, size, leaf, blade, support }: typeof nodes[number], age: number) {
    const shed = clamp((age - falls)/0.1, 0, 1)
    leaf.visible = age > max(born, shoot.start) && shed < 1
    if (grip) grip.visible = leaf.visible
    if (!leaf.visible) return
    const progress = clamp((age - born)/min(recipe.division || g.stake ? 0.265 : 0.36, 1 - born), 0, 1)
    const phase = form ? form.open(progress) : progress
    const unfolded = grip ? smoothstep(phase, 0.48, 1) : min(phase, open)
    if (form) {
      spread += 0.35*form.spread - 0.44*form.lift - 0.4*form.foliage.rise
      yaw += 0.32*node*form.foliage.turn
    }
    const reach = extension(shoot, age)
    const u = min(node/shoot.nodes, reach)
    leaf.position.copy(g.stake ? searchingPoint(shoot, u, reach) : shoot.path.getPointAt(u))
    const tangent = shoot.path.getTangentAt(u)
    if (grip && g.petioleGrip) {
      const { path, tubularSegments, radialSegments } = grip.geometry.parameters
      const length = smoothstep(progress, 0, 0.69)
      grip.geometry.setDrawRange(0, ceil(length*tubularSegments)*radialSegments*6)
      path.getPointAt(length, leaf.position)
      yaw = radialAngle(leaf.position, g.petioleGrip)
    }
    // Follow the outside of the stake as the leaf rides the growing tip.
    const climbing = !shoot.depth && node < shoot.nodes ? g.stake : undefined
    if (climbing) {
      const around = radialAngle(leaf.position, climbing)
      radial.set(cos(around), 0, sin(around))
      yaw = leafAngle(g, shoot, node, leaf.position)
    }
    out.set(cos(yaw), 0, sin(yaw))
    // Transport the leaf around a bent tip without flipping at the horizontal.
    if (g.arch) out.applyQuaternion(tilt.setFromUnitVectors(vertical, tangent))
    else out.addScaledVector(tangent, -out.dot(tangent)).normalize()
    const lean = lerp(grip ? 0.96 : climbing ? 0.41 : 0.25, spread, smoothstep(unfolded, 0.15, 0.85))
    along.copy(tangent).multiplyScalar(cos(lean)).addScaledVector(out, sin(lean))
    along.y -= ((1 - g.stiffness)*0.25 + droop)*progress + shed
    // Keep a broad blade clear when the shoot turns back towards the wood.
    if (climbing) along.addScaledVector(radial, max(0, 0.44 - along.dot(radial)))
    along.normalize()
    // The upper side follows the growing tip, turned a little to the viewer.
    upper.copy(tangent).addScaledVector(along, -tangent.dot(along))
    const facing = g.opposite ? 0.88 : g.stake ? 0.75 : 0.6
    face.copy(upper).add(across.set(0, 0, facing).addScaledVector(along, -facing*along.z))
    if (face.lengthSq() < 1e-4) face.copy(upper)
    face.normalize()
    across.crossVectors(along, face)
    leaf.quaternion.setFromRotationMatrix(basis.makeBasis(across, along, face))
    leaf.scale.setScalar(size * (0.28 + 0.72*smoothstep(grip ? unfolded : progress, 0, 0.8)) * (1 - shed))

    const next = max(1, ages.findIndex(at => at >= unfolded))
    const mix = (unfolded - ages[next - 1])/(ages[next] - ages[next - 1])
    const weights = blade.morphTargetInfluences!
    weights.fill(0)
    // The mature pose is the base geometry and takes the remaining weight.
    if (next - 1 < weights.length) weights[next - 1] = 1 - mix
    if (next < weights.length) weights[next] = mix
    support.morphTargetInfluences = weights
  }

  let time = 0
  clock.seek = age => {
    time = age
    for (const organ of organs) organ.seek(age)
    for (const node of nodes) placeLeaf(node, age)
  }
  clock.shapeLeaf = next => {
    if (next === current) return
    const old = template
    template = posesFor(next)
    current = next
    for (const { blade, support } of nodes) {
      blade.geometry = template.blade.geometry
      blade.material = template.blade.material
      blade.updateMorphTargets()
      support.geometry = template.support.geometry
      support.material = template.support.material
    }
    for (const part of [old.blade, old.support]) {
      part.geometry.dispose()
      part.material.dispose()
    }
    clock.seek(time, 0)
  }
  return group
}
