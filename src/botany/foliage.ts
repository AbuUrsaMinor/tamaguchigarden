import * as T from 'three'
import { randomSequence, type Flower } from './genome.ts'
import { moonveilNodes, type FlowerAge } from './growth.ts'
import { individual } from '../rendering/tissue.ts'
import { poses, stalk } from './surfaces.ts'

const V = T.Vector3
const { sin, cos, PI, abs } = Math
const tau = PI * 2
function leafBlade(g: Flower, path: T.Curve<T.Vector3>, width: number, phase: number, start: number, seedLeaf: boolean) {
  const geo = new T.PlaneGeometry(2, 1, 24, 108)
  const { position, uv } = geo.attributes
  const point = new V(), across = new V(), up = new V()
  for (let row = 0; row <= 108; row++) {
    const t = uv.getY(row * 25)
    const along = start + t * (1 - start)
    const center = path.getPoint(along)
    const axis = path.getTangent(along)
    across.set(-axis.y, axis.x, 0).normalize()
    across.applyAxisAngle(axis, g.twist * 0.013 * sin(phase + 3.4 * t) + 0.17)
    up.crossVectors(axis, across)
    const profile = seedLeaf ? Math.sqrt(Math.max(0, sin(PI * t ** 1.24))) : Math.max(0, sin(PI * (t ** 0.82))) ** (0.72 + g.lobes * 0.004)
    const w = width * profile + 0.002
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

// Tilt the whole organ about the node, preserving curvature and surface relief.
// In the outward-facing plane, each vertex traces a circle around the node.
function clearanceAngle(origin: T.Vector3, dir: number, ...parts: T.BufferGeometry[]) {
  const headroom = -0.52 - origin.y
  let angle = 0
  for (const part of parts) {
    const { position } = part.attributes
    for (let j = 0; j < position.count; j++) {
      const y = position.getY(j) - origin.y
      if (y <= headroom) continue
      const x = dir * (position.getX(j) - origin.x)
      angle = Math.min(angle, Math.asin(headroom / Math.hypot(x, y)) - Math.atan2(y, x))
    }
  }
  return angle
}

export function shoots(g: Flower, plant: T.Group, green: T.ShaderMaterial, leaf: T.ShaderMaterial,
  reach: number, steps?: ((age: FlowerAge) => void)[]) {
  const rand = randomSequence(g.seed ^ 23769)
  const many = g.blooms > 1
  const top = new V(-0.15, many ? 1.39 : 1.04, 0)
  const root = new V(0, -1.72, 0)
  const trunk = new T.CatmullRomCurve3([
    root, new V(0.034, -1.42, -0.02), new V(g.bend * 0.0026, -0.96, -0.15),
    new V(-g.bend * 0.002, -0.08, -0.19), new V(-0.33, top.y - 0.27, -0.24), top,
  ])
  const nodes = moonveilNodes(g)
  const rough = g.ridges * 0.01
  // Keep the entire rotating petal envelope above the mature leaf canopy.
  const scaleFor = (base: T.Vector3, size: number) => Math.min(size, (base.y + 0.42) / reach)
  const heads = [{ base: top.clone(), size: scaleFor(top, many ? 0.61 : 0.94), yaw: 0.33 }]
  const forks = Array.from({ length: g.blooms - 1 }, (_, i) => 0.59 - i * 0.065)
  const axis = stalk(trunk, 0.058, rough, [...nodes.map(n => n.node), ...forks])
  const stem = new T.Mesh(axis, green)
  plant.add(stem)
  if (steps) {
    // Reveal successive tube rings by arc length. Established nodes stay put.
    const { tubularSegments, radialSegments } = axis.parameters
    const tip = new T.Mesh(new T.SphereGeometry(0.038, 10, 8), green)
    plant.add(tip)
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
    steps.push(({ height, stemDry }) => {
      const rings = Math.ceil(height * tubularSegments)
      axis.setDrawRange(0, rings * radialSegments * 6)
      stem.morphTargetInfluences![0] = 1 - T.MathUtils.smoothstep(height, 0.06, 0.67)
      tip.position.copy(trunk.getPointAt(rings / tubularSegments))
      heads[0].base.copy(trunk.getPointAt(height))
      green.uniforms.decay.value = stemDry
    })
  } else {
    const lower = new T.CatmullRomCurve3([new V(-0.19, -4.7, -0.5), new V(-0.09, -2.35, -0.05), root])
    plant.add(new T.Mesh(stalk(lower, 0.12, rough), green))
  }
  for (let i = 1; i < g.blooms; i++) {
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
    const origin = trunk.getPointAt(node)
    const dir = i % 2 ? 1 : -1
    const length = span * (0.93 + 0.1 * rand())
    const rise = (seedLeaf ? 0.27 : g.rise * 0.009 + (pair === 1 ? -0.16 : pair % 2 ? 0.01 : -0.24)) + rand() * 0.13
    const azimuth = [0.2, -0.58, 0.19, -0.82, 0.87, -0.17][pair] + rand() * 0.09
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
    const blade = leafBlade(g, path, width, phase, start, seedLeaf)
    const angle = clearanceAngle(origin, dir, support, blade)
    organ.add(new T.Mesh(support, green))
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
    organ.rotation.z = dir * angle
    if (steps) {
      steps.push(({ leaves }) => {
        const { size, dry, droop } = leaves[i]
        organ.visible = size > 0
        organ.scale.setScalar(size)
        lamina.morphTargetInfluences![0] = droop * 0.82
        organ.rotation.z = dir * (angle + 0.73 * (1 - size) - droop * (0.12 + node * 1.85))
        surface.uniforms.decay.value = dry
      })
    }
  }
  return heads
}
