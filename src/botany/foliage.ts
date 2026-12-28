import * as T from 'three'
import { randomSequence, type Flower } from './genome.ts'
import { bractNodes, moonveilNodes, type FlowerAge } from './growth.ts'
import { individual } from '../rendering/tissue.ts'
import type { MoonveilPlan, Expression } from './program.ts'
import { seedling } from './seedling.ts'
import { unfolding } from './unfoldLeaf.ts'
import { poses, stalk } from './surfaces.ts'

const V = T.Vector3
const { sin, cos, PI, abs } = Math
const tau = PI * 2
export function leafBlade(g: Flower, path: T.Curve<T.Vector3>, width: number, phase: number, start: number, seedLeaf: boolean, faceUp = false, form?: Expression) {
  // Tilt both sides of a pair toward the light around their own midribs.
  const roll = faceUp ? -Math.sign(path.getPoint(1).x - path.getPoint(0).x) * 0.56 : 0.17
  const geo = new T.PlaneGeometry(2, 1, 24, 108)
  const { position, uv } = geo.attributes
  const point = new V(), across = new V(), up = new V()
  for (let row = 0; row <= 108; row++) {
    const t = uv.getY(row * 25)
    const along = start + t * (1 - start)
    const center = path.getPoint(along)
    const axis = path.getTangent(along)
    across.set(-axis.y, axis.x, 0).normalize()
    across.applyAxisAngle(axis, g.twist * 0.013 * sin(phase + 3.4 * t) + roll)
    up.crossVectors(axis, across)
    const profile = seedLeaf ? Math.sqrt(Math.max(0, sin(PI * t ** 1.24))) : Math.max(0, sin(PI * (t ** 0.82))) ** (0.72 + g.lobes * 0.004)
    const w = width * profile * (form ? form.outline(t, 108) : 1) + 0.002
    for (let i = row * 25; i < row * 25 + 25; i++) {
      const x = uv.getX(i) * 2 - 1
      const ax = abs(x)
      const side = Math.sign(x)
      const tooth = (row + (side + 1) + Math.floor(phase)) % 6
      const teeth = g.teeth * 0.002 * (tooth === 0 ? 1 : (tooth - 1) * 0.12)
      const lobes = g.lobes * 0.0076 * (0.5 + 0.5 * cos(t * 11 * PI + 0.4 * side)) ** 1.6
      const outline = seedLeaf ? 1 : 1 + ax ** 2 * (teeth - lobes + 0.04 * sin(t * 41 + phase))
      const rib = 0.081 * Math.exp(-ax * 20) * (1 - 0.74 * t)
      const folds = 0.031 * cos(PI * 19 * (t - 0.13 * ax - 0.04 * x * x)) * sin(PI * ax)
      const relief = rib + folds - 0.35 * ax + 0.28 * x * x + 0.08 * x * x * sin(t * 23 + phase)
      point.copy(center).addScaledVector(across, x * w * outline)
        .addScaledVector(up, w * relief)
        .addScaledVector(axis, w * ax ** 3 * (seedLeaf ? 0 : teeth - lobes) * 0.36)
      position.setXYZ(i, point.x, point.y, point.z)
    }
  }
  geo.computeVertexNormals()
  return geo
}

// Bend only the flower stalk forward to clear the front-facing blades.
// Keep the original arc-length coordinates for all leaf attachments.
function forwardStalk(stem: T.CatmullRomCurve3, crown: number) {
  return new class extends T.Curve<T.Vector3> {
    constructor() { super() }
    getPoint(t: number, target = new V()) {
      stem.getPointAt(t, target)
      target.z += 0.76 * T.MathUtils.smoothstep(t, crown, 1)
      return target
    }
    getUtoTmapping(u: number) { return u }
  }()
}

export function shoots(plan: MoonveilPlan, plant: T.Group, green: T.ShaderMaterial, leaf: T.ShaderMaterial,
  reach: number, steps?: ((age: FlowerAge) => void)[]) {
  const { flower: g, form, delays, daughters } = plan
  // Each pair shares one axis. Fix that axis at birth so older leaves
  // stay put as the next pair opens at its inherited angle.
  const pairAngle = (pair: number) => -PI / 5 + (plan.turn === 90
    ? pair % 2 ? 0 : PI / 2
    : (pair-1)*plan.turn*PI/180)
  const rand = randomSequence(g.seed ^ 23769)
  const many = g.blooms > 1
  const top = new V(-0.15, many ? 1.39 : 1.04, 0)
  const root = new V(0, -1.72, 0)
  // A deeper stem arch gives the full blades clearance behind the petals.
  const stemPath = new T.CatmullRomCurve3([
    root, new V(0.034, -1.42, -0.02), new V(g.bend * 0.0026, -0.96, -0.43),
    new V(-g.bend * 0.002, -0.08, -0.82), new V(-0.33, top.y - 0.27, -0.49), top,
  ])
  const nodes = moonveilNodes(g)
  const rough = g.ridges * 0.01
  // Keep the entire rotating petal envelope above the mature leaf canopy.
  const scaleFor = (base: T.Vector3, size: number) => Math.min(size, (base.y + 0.42) / reach)
  const heads = [{ base: top.clone(), size: scaleFor(top, many ? 0.61 : 0.94), yaw: 0.33 }]
  const forks = delays ? [0.39, 0.412].slice(0, delays.length-1)
    : Array.from({ length: g.blooms - 1 }, (_, i) => 0.59 - i * 0.065)
  const bracts = bractNodes(g)
  const trunk = forwardStalk(stemPath, bracts[bracts.length - 1])
  heads[0].base.copy(trunk.getPointAt(1))
  const axis = stalk(trunk, 0.058, rough, [...nodes.map(n => n.node), ...bracts, ...forks])
  const stem = new T.Mesh(axis, green)
  plant.add(stem)
  const sprout = steps ? seedling(root, trunk.getPointAt(nodes[0].node), green) : undefined
  let turn = 0
  if (sprout) plant.add(sprout.hook)
  if (steps) {
    // The uppermost visible pair travels with the stem tip. Once a pair
    // reaches its node it stays there while the next pair rises between it.
    const { tubularSegments, radialSegments } = axis.parameters
    const thin = axis.clone()
    const { position } = thin.attributes
    const point = new V()
    for (let j = 0; j <= tubularSegments; j++) {
      const centre = trunk.getPointAt(j / tubularSegments)
      for (let k = 0; k <= radialSegments; k++) {
        const index = j * (radialSegments + 1) + k
        point.fromBufferAttribute(position, index).lerp(centre, 0.58)
        position.setXYZ(index, point.x, point.y, point.z)
      }
    }
    poses(axis, thin)
    stem.updateMorphTargets()
    steps.push(({ height, stemDry, age }) => {
      if (sprout) {
        sprout.hook.visible = age < 4
        stem.visible = !sprout.hook.visible
        turn = sprout.hook.visible ? sprout.seek(age) : 0
      }
      const rings = Math.ceil(height * tubularSegments)
      axis.setDrawRange(0, rings * radialSegments * 6)
      stem.morphTargetInfluences![0] = 1 - T.MathUtils.smoothstep(height, 0.06, 0.67)
      heads[0].base.copy(trunk.getPointAt(height))
      green.uniforms.decay.value = stemDry
    })
  } else {
    const lower = new T.CatmullRomCurve3([new V(-0.19, -4.7, -0.5), new V(-0.09, -2.35, -0.05), root])
    plant.add(new T.Mesh(stalk(lower, 0.12, rough), green))
  }
  if (delays && many) {
    // A branch grows along a fixed curve from an existing joint. A daughter
    // starts once the parent's growing tip has passed that joint.
    const deep = daughters > 0
    heads[0].size = scaleFor(top, deep ? 0.43 : 0.55)
    function branch(parent: T.Curve<T.Vector3>, node: number, index: number, side: number, level: number) {
      const fork = form.forks[level] ?? { ratio: 0.6, angle: 0.8 }
      const origin = parent.getPointAt(node)
      const outer = daughters === 1 || index % 2 === 1
      const end = level === 0
        ? new V(side*(0.78 + 0.49*fork.ratio + 0.27*form.spread), 0.67 + 0.32*(fork.angle-0.8) - (side > 0 ? 0.09 : 0), 0.29)
        : new V(side*(outer ? 1.18 + 0.5*fork.ratio : 0.46), outer ? 0.03 : 0.15, outer ? 0.16 : 0.97)
      const dir = level && !outer ? -side : side
      const stem = new T.CubicBezierCurve3(origin,
        origin.clone().add(new V(dir * (level ? 0.18 : 0.48), level ? 0.08 : 0.32, 0.07)),
        end.clone().add(new V(-dir*0.09, level ? -0.17 : -0.31, -0.18)), end)
      const wood = stalk(stem, level ? 0.021 : 0.036, rough, [], 0.93, 48)
      const shoot = new T.Mesh(wood, green)
      shoot.name = level ? 'Daughter shoot' : 'Side shoot'
      plant.add(shoot)
      const base = end.clone()
      const size = level ? 0.216 : deep ? 0.304 : 0.423
      heads[index] = { base, size: scaleFor(end, size), yaw: side * (outer || !level ? 0.37 : 0.12) }
      const birth = level ? 27.3 : 21.8
      const finish = level ? 34 : 30.5
      const { tubularSegments, radialSegments } = wood.parameters
      steps?.push(({ age, height }) => {
        const extent = height < node && !level ? 0 : T.MathUtils.smoothstep(age, birth, finish)
        const rings = Math.floor(tubularSegments*extent)
        shoot.visible = rings > 0
        wood.setDrawRange(0, rings*radialSegments*6)
        stem.getPointAt(rings/tubularSegments, base)
      })
      // A folded blade accompanies each primary shoot as it leaves the stem.
      if (!level) {
        const path = new T.CubicBezierCurve3(new V(), new V(side*0.19, 0.13, 0),
          new V(side*0.46, 0.18, 0.11), new V(side*0.72, -0.04, 0.18))
        const geometry = leafBlade(g, path, g.bladeWidth*0.0016, index, 0, false, true, form)
        const blade = new T.Mesh(geometry, individual(leaf))
        blade.name = 'Shoot leaf'
        stem.getPointAt(0.26, blade.position)
        plant.add(blade)
        const open = steps && unfolding(geometry, path, 0, undefined, true)
        steps?.push(({ age, stemDry }) => {
          const t = T.MathUtils.smoothstep(age, 24.9, 31)
          blade.visible = t > 0
          if (t) open?.(t, T.MathUtils.smoothstep(t, 0, 0.17))
          blade.material.uniforms.decay.value = stemDry
        })
        for (let j = 0; j < daughters; j++) {
          const child = 3 + (index-1)*daughters + j
          branch(stem, j ? 0.62 : 0.46, child, side, 1)
        }
      }
    }
    forks.forEach((node, i) => branch(trunk, node, i+1, i ? -1 : 1, 0))
  }
  for (let i = 1; !delays && i < g.blooms; i++) {
    const side = i % 2 ? 1 : -1
    const node = forks[i - 1]
    const origin = trunk.getPointAt(node)
    const base = new V(side * (i === 3 ? 0.43 : 1.04), 0.85 - 0.21 * i, i === 3 ? 0.83 : 0.08)
    const shoot = new T.CubicBezierCurve3(origin, origin.clone().add(new V(side * 0.44, 0.36, 0)),
      base.clone().add(new V(-side * 0.09, -0.25, -0.24)), base)
    const branch = new T.Mesh(stalk(shoot, 0.038, rough), green)
    plant.add(branch)
    if (steps) {
      branch.geometry.translate(-origin.x, -origin.y, -origin.z)
      branch.position.copy(origin)
      const offset = base.clone().sub(origin)
      steps.push(({ blooms, height }) => {
        const size = blooms[i].branch * T.MathUtils.smoothstep(height, node, node + 0.14)
        branch.scale.setScalar(size)
        branch.visible = size > 0
        base.copy(offset).multiplyScalar(size).add(origin)
      })
    }
    heads.push({ base, size: scaleFor(base, 0.51 - i * 0.046), yaw: side * (0.23 + rand() * 0.35) })
  }
  for (let i = 0; i < g.leaves + 2; i++) {
    const { pair, node, length: span, stalk: start } = nodes[Math.floor(i / 2)]
    const seedLeaf = pair === 0
    const length = seedLeaf ? span : span * plan.span
    const origin = trunk.getPointAt(node)
    const dir = i % 2 ? 1 : -1
    rand() // Preserve seeded angles from the original variable spans.
    const rise = (seedLeaf ? 0.27 : g.rise * 0.009 + (pair === 1 ? -0.16 : pair % 2 ? 0.01 : -0.24)) + rand() * 0.13
    const yaw = [0.2, -0.58, 0.19, -0.82, 0.87, -0.17][pair] + rand() * 0.09
    const azimuth = yaw * 0.41
    const reachX = dir * length * cos(azimuth) * (1 - abs(rise) * 0.21)
    const depth = dir * length * sin(azimuth)
    const phase = rand() * tau
    if (seedLeaf && !steps) continue
    const path = new T.CubicBezierCurve3(origin,
      origin.clone().add(new V(reachX * 0.25, length * (0.18 + rise * 0.28), depth * 0.24)),
      origin.clone().add(new V(reachX * 0.69, length * (0.29 + rise), depth * 0.92)),
      origin.clone().add(new V(reachX, rise * length, depth)))
    const petiole = new T.CatmullRomCurve3(Array.from({ length: 10 }, (_, j) => path.getPoint(j * (start + 0.1) / 9)))
    const surface = steps ? individual(leaf) : leaf
    const organ = new T.Group()
    organ.name = 'Leaf'
    const support = stalk(petiole, seedLeaf ? 0.016 : 0.027, rough * 0.5, [], 0.59)
    const width = length * (seedLeaf ? 0.23 : g.bladeWidth * 0.0022)
    const blade = leafBlade(g, path, width, phase, start, seedLeaf, !seedLeaf, seedLeaf ? undefined : form)
    const stalkMesh = new T.Mesh(support, green)
    organ.add(stalkMesh)
    if (steps) {
      // The soft end bends before the leaf stalk. The first third stays
      // fixed along the petiole so the midrib remains attached.
      const wilt = blade.clone()
      const { position, uv } = wilt.attributes
      for (let j = 0; j < position.count; j++) {
        const t = uv.getY(j), x = uv.getX(j) * 2 - 1
        const sag = Math.max(0, t - 0.2) ** 2
        position.setXYZ(j, position.getX(j) - dir * length * sag * 0.42,
          position.getY(j) - length * sag * 0.37, position.getZ(j) + width * x * x * sin(t * PI) * 0.58)
      }
      wilt.computeVertexNormals()
      poses(blade, wilt)
    }
    const lamina = new T.Mesh(blade, surface)
    organ.add(lamina)
    plant.add(organ)
    for (const mesh of organ.children) mesh.position.copy(origin).negate()
    organ.position.copy(origin)
    if (!seedLeaf) {
      // Cancel the blade's inherited heading without changing its surface.
      organ.rotation.y = pairAngle(pair) + Math.atan2(dir * depth, dir * reachX)
    }
    if (steps) {
      const unfold = unfolding(blade, path, start, stalkMesh, true)
      steps.push(({ leaves, height, age }) => {
        const { size, progress, dry, droop } = leaves[i]
        organ.visible = size > 0
        if (organ.visible) unfold(progress, T.MathUtils.smoothstep(progress, 0, 0.17))
        // The mature wilt target would pull an opening leaf out of its fold.
        const wilt = T.MathUtils.smoothstep(progress, 0.8, 1)
        lamina.morphTargetInfluences![0] = droop * 0.82 * wilt
        organ.rotation.z = -dir * droop * (0.12 + node * 1.85)
        if (sprout) {
          if (seedLeaf && sprout.hook.visible) organ.position.copy(sprout.tip)
          else trunk.getPointAt(Math.min(node, height), organ.position)
          // Both halves leave the crown upright, even on a drooping adult.
          const folded = 1 - T.MathUtils.smoothstep(progress, 0.25, 0.74)
          const upright = seedLeaf ? 0.54 : 0.24
          organ.rotation.z += dir * folded * upright
          if (seedLeaf && age < 4) organ.rotation.z += turn
          if (seedLeaf) {
            // The spent pair comes away one leaf at a time and settles on the soil.
            const fall = T.MathUtils.smoothstep(age, 18 + i * 1.5, 20 + i * 1.5)
            organ.position.x += dir * 0.19 * fall
            organ.position.y = T.MathUtils.lerp(organ.position.y, root.y + 0.033, fall)
            organ.position.z += 0.14 * fall
            organ.rotation.z += dir * 0.14 * fall
            organ.rotation.x = 1.2 * fall
          }
        }
        surface.uniforms.decay.value = dry
      })
    }
  }
  // The upper blades clasp the shoot and part as the bud clears them.
  bracts.forEach((node, i) => {
    const base = trunk.getPointAt(node)
    // Long grafted leaves still fit the portrait. Reduce the increment
    // between pairs so the upper blades remain longer than the lower ones.
    const first = 1.05 * plan.span
    const length = first + i * Math.min(0.135 * plan.span, (1.72 - first) / 3)
    for (const sign of [-1, 1]) {
      const rise = 0.19
      const path = new T.CubicBezierCurve3(new V(), new V(sign * 0.16 * length, 0.16, 0),
        new V(sign * 0.6 * length, rise, 0), new V(sign * length, rise - 0.12 * length, 0))
      const surface = steps ? individual(leaf) : leaf
      const width = length * g.bladeWidth * 0.00225
      const blade = leafBlade(g, path, width, i + sign, 0, false, true, form)
      const bract = new T.Mesh(blade, surface)
      bract.name = 'Bract'
      bract.position.copy(base)
      bract.rotation.y = pairAngle(nodes.length + i)
      plant.add(bract)
      const unfold = steps && unfolding(blade, path, 0, undefined, true)
      steps?.push(({ bracts, height, age }) => {
        const { size, dry, droop } = bracts[i]
        bract.visible = size > 0
        unfold?.(size, T.MathUtils.smoothstep(size, 0, 0.17))
        trunk.getPointAt(Math.min(node, height), bract.position)
        const folded = 1 - T.MathUtils.smoothstep(size, 0.3, 0.85)
        // Keep the last pair cupped around the forming bud.
        const cup = i === bracts.length - 1 ? 0.26 * (1 - T.MathUtils.smoothstep(age, 29, 34)) : 0
        bract.rotation.z = sign * (0.28 * folded + cup * (1 - folded) - droop * 0.75)
        surface.uniforms.decay.value = dry
      })
    }
  })
  return heads
}
