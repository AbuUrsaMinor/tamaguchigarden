import * as T from 'three'
import { poses } from './surfaces.ts'

const V = T.Vector3
const { smoothstep } = T.MathUtils

// Walk the blade from base to tip. Each row has its own time to lengthen,
// then a second, later time to open its two sides around the central vein.
export function unfolding(blade: T.PlaneGeometry, path: T.CubicBezierCurve3, start: number,
  support?: T.Mesh<T.TubeGeometry>, crown = false) {
  const origin = path.v0
  // Lift in the vertical plane of this leaf, including its out-of-plane depth.
  const hinge = new V().subVectors(path.v3, origin).cross(new V(0, 1, 0)).normalize()
  // In a crowded shoot the folded blade must be readable before the
  // stalk stretches. Keep the wide fold and a shorter curl at its tip.
  const curl = crown ? 0.85 : 1.7
  const foldAngle = crown ? 1.03 : 1.39
  const extend = support && petioleGrowth(support, origin, path.getPoint(start), hinge, crown)
  const { position, uv } = blade.attributes
  const rest = position.clone()
  const { widthSegments, heightSegments } = blade.parameters
  const stride = widthSegments + 1
  const rows = Array.from({ length: heightSegments + 1 }, (_, i) => {
    const first = (heightSegments - i) * stride
    const t = uv.getY(first)
    const u = start + t * (1 - start)
    const centre = path.getPoint(u)
    const rib = new V().fromBufferAttribute(rest, first + widthSegments / 2)
    return { t, first, centre, rib, axis: path.getTangent(u) }
  })
  const spine = new V(), point = new V()
  let previous = -1
  return (age: number, emergence = 1) => {
    if (previous === age) return
    previous = age
    spine.copy(origin)
    extend?.(age, emergence, spine)
    for (const [i, row] of rows.entries()) {
      const { t, first, centre, rib, axis } = row
      const length = smoothstep(age, t * 0.48, t * 0.48 + 0.34)
      const release = smoothstep(age, 0.24 + t * 0.44, 0.62 + t * 0.38)
      const bend = 0.48 * (1 - smoothstep(age, 0.17, 0.59))
        + (0.31 - curl * t ** 4) * (1 - release)
        + 0.14 * t * (1 - smoothstep(age, 0.75, 1))
      if (i) {
        point.subVectors(centre, rows[i - 1].centre).applyAxisAngle(hinge, bend)
        spine.addScaledVector(point, 0.14 * emergence + 0.86 * length)
      }
      const width = crown ? 0.45 * emergence + 0.24 * length + 0.31 * release
        : 0.24 * emergence + 0.45 * length + 0.31 * release
      for (let j = first; j < first + stride; j++) {
        const side = Math.sign(uv.getX(j) - 0.5)
        const fold = (foldAngle + side * 0.09) * (1 - release)
        point.fromBufferAttribute(rest, j).sub(rib).applyAxisAngle(axis, side * fold)
          .add(rib).sub(centre).multiplyScalar(width).applyAxisAngle(hinge, bend).add(spine)
        position.setXYZ(j, point.x, point.y, point.z)
      }
    }
    position.needsUpdate = true
    blade.computeVertexNormals()
    blade.boundingSphere = null
  }
}

function petioleGrowth(mesh: T.Mesh<T.TubeGeometry>, origin: T.Vector3, joint: T.Vector3, hinge: T.Vector3, crown: boolean) {
  const { tubularSegments, radialSegments, path } = mesh.geometry.parameters
  const rings = path.getSpacedPoints(tubularSegments).map(p => p.sub(origin))
  const { position } = mesh.geometry.attributes
  const rest = position.clone()
  return (age: number, emergence: number, base: T.Vector3) => {
    const reach = crown ? 0.06 * emergence + 0.94 * smoothstep(age, 0.16, 0.67)
      : 0.23 * emergence + 0.77 * smoothstep(age, 0, 0.36)
    // Move the rings along the stalk without thinning the established node.
    for (const [i, centre] of rings.entries()) {
      for (let k = 0; k <= radialSegments; k++) {
        const j = i * (radialSegments + 1) + k
        base.fromBufferAttribute(rest, j).addScaledVector(centre, reach - 1)
        position.setXYZ(j, base.x, base.y, base.z)
      }
    }
    position.needsUpdate = true
    mesh.geometry.boundingSphere = null
    mesh.quaternion.setFromAxisAngle(hinge, 0.57 * (1 - smoothstep(age, 0.08, 0.55)))
    mesh.position.copy(origin).negate().applyQuaternion(mesh.quaternion)
    base.subVectors(joint, origin).multiplyScalar(reach).applyQuaternion(mesh.quaternion).add(origin)
  }
}

// Sample the unfolding midrib once. Each leaf can interpolate its own
// opening without a separate mesh or draw call. Allocate at full capacity
// before the caller reduces the draw count to just the visible leaves.
export function unfoldingInstances(leaf: T.PlaneGeometry, path: T.CubicBezierCurve3, material: T.Material, capacity: number) {
  const folded = leaf.clone()
  const open = unfolding(folded, path, 0, undefined, true)
  const targets = [0, 0.2, 0.4, 0.6, 0.8].map(progress => {
    open(progress, smoothstep(progress, 0, 0.24))
    return folded.clone()
  })
  const model = new T.Mesh(poses(leaf, ...targets), material)
  const leaves = new T.InstancedMesh(leaf, material, capacity)
  leaves.setMorphAt(0, model)
  function unfold(slot: number, progress: number) {
    const weights = model.morphTargetInfluences!
    const phase = progress * weights.length
    for (let i = 0; i < weights.length; ++i) weights[i] = Math.max(0, 1 - Math.abs(phase - i))
    leaves.setMorphAt(slot, model)
  }
  return { leaves, unfold }
}
