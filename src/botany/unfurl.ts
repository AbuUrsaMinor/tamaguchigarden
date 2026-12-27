import * as T from 'three'

export type Attachment = {
  first: number
  count: number
  t: number
  // Local twist about the rib in the mature blade.
  twist?: number
}

const V = T.Vector3
const front = new V(0, 0, 1)

// A single sheet wound onto a spiral. The coil lies in XY, with its width
// along Z. All distances on the sheet are measured from the base of the rib.
export function spiral(length: number) {
  const count = 512
  // Integrate equal lengths of rib. A steeper change of heading packs
  // more turns into the bud without shortening the frond or scaling it up.
  const winding = 25
  const core = 1.0001
  const angle = (s: number) => winding * (Math.sqrt(core) - Math.sqrt(core - s))
  const points = [new V()]
  for (let i = 0; i < count; i++) {
    const a = angle((i + 0.5) / count)
    points.push(points[i].clone().addScaledVector(new V(Math.sin(a), Math.cos(a), 0), length / count))
  }
  return (s: number, across: number, relief: number, out: T.Vector3) => {
    const u = s * count
    const i = Math.min(count - 1, Math.max(0, Math.floor(u)))
    const a = angle(T.MathUtils.clamp(s, 0, 1))
    out.lerpVectors(points[i], points[i + 1], u - i)
    out.x += relief * Math.cos(a)
    out.y -= relief * Math.sin(a)
    out.z = across
    return out
  }
}

// Bake the entire blade into a roll once. Every vertex still inside the roll
// follows ONE rigid transform. The outer layer peels away at the contact line.
export function foldingFrond(path: T.CatmullRomCurve3, side: number, bare: number) {
  const lengths = path.getLengths()
  const length = path.getLength()
  const wind = spiral(length)
  const parts: ((cut: number) => void)[] = []
  const transform = new T.Matrix4()
  const point = new V(), axis = new V(), across = new V(), inward = new V()
  const origin = new V(), offset = new V(), vertex = new V()
  // The exposed outer layer relaxes from the axis of the coil into the
  // natural twist of the leaf. Ease the final turn out at the very tip.
  const rollTilt = (s: number) => 1.26 * (1 - T.MathUtils.smoothstep(s, 0.94, 1))
  const peel = 0.16

  function bind(geo: T.BufferGeometry, attachments: Attachment[], shaft = false) {
    const { position } = geo.attributes
    const original = position.clone()
    const rolled = position.clone()
    const stations = new Float32Array(position.count)
    const flat = position.clone()
    const quarter = position.clone()
    const correction = position.clone()
    for (const { first, count, t, twist = 0 } of attachments) {
      const u = t * (lengths.length - 1)
      const i = Math.min(lengths.length - 2, Math.floor(u))
      const station = T.MathUtils.lerp(lengths[i], lengths[i + 1], u - i) / length
      const base = path.getPoint(t)
      const tangent = path.getTangent(t)
      const width = new V().crossVectors(front, tangent).normalize().applyAxisAngle(tangent, twist)
      const normal = new V().crossVectors(tangent, width)
      for (let j = first; j < first + count; j++) {
        offset.fromBufferAttribute(original, j).sub(base)
        // A swept leaflet crosses the release line. Its tip can still be
        // inside the roll even though its base has already come free.
        let along = offset.dot(tangent)
        let x = offset.dot(width)
        let h = offset.dot(normal)
        if (!shaft) {
          // Tuck pinnae lengthwise along the rib. The tip travels farther
          // round the coil than its base, then fans out after release.
          if (!(geo instanceof T.PlaneGeometry) && along > 0) {
            along = Math.min((1 - station) * length, Math.hypot(along, x * 0.94))
          }
          x *= 0.4
          h *= 0.38
        }
        const s = station + along / length
        stations[j] = s
        wind(s, side * x, side * h, vertex)
        rolled.setXYZ(j, vertex.x, vertex.y, vertex.z)

        // The correction carries the tucked blade back to its exact
        // mature surface as it turns away from the axis of the roll.
        const at = T.MathUtils.clamp(s, 0, 1)
        path.getPointAt(at, point)
        path.getTangentAt(at, axis)
        point.addScaledVector(axis, (s - at) * length)
        across.crossVectors(front, axis).normalize()
        inward.crossVectors(axis, across)
        offset.copy(across).multiplyScalar(x).addScaledVector(inward, h)
        flat.setXYZ(j, offset.x, offset.y, offset.z)
        vertex.crossVectors(axis, offset)
        quarter.setXYZ(j, vertex.x, vertex.y, vertex.z)
        vertex.fromBufferAttribute(original, j).sub(point).sub(offset)
        correction.setXYZ(j, vertex.x, vertex.y, vertex.z)
      }
    }

    parts.push(cut => {
      for (let j = 0; j < position.count; j++) {
        const s = stations[j]
        if (cut === 1 || s <= cut - peel) {
          vertex.fromBufferAttribute(original, j)
        } else if (s >= cut) {
          vertex.fromBufferAttribute(rolled, j).applyMatrix4(transform)
        } else {
          const weight = 1 - T.MathUtils.smoothstep(cut - s, 0, Math.min(peel, 1 - s))
          const angle = rollTilt(s) * weight
          vertex.fromBufferAttribute(original, j)
            .addScaledVector(offset.fromBufferAttribute(flat, j), Math.cos(angle) - 1)
            .addScaledVector(offset.fromBufferAttribute(quarter, j), Math.sin(angle))
            .addScaledVector(offset.fromBufferAttribute(correction, j), -weight)
        }
        position.setXYZ(j, vertex.x, vertex.y, vertex.z)
      }
      position.needsUpdate = true
      geo.computeVertexNormals()
      geo.boundingSphere = null
      geo.boundingBox = null
    })
  }
  let previous = -1
  return {
    bind,
    shaft(geo: T.TubeGeometry) {
      const { tubularSegments, radialSegments } = geo.parameters
      const count = radialSegments + 1
      bind(geo, Array.from({ length: tubularSegments + 1 }, (_, i) => ({
        first: i * count, count, t: path.getUtoTmapping(i / tubularSegments, 0),
      })), true)
    },
    open(value: number) {
      const cut = bare + (1 - bare) * value
      if (value === previous) return cut
      previous = value
      // Match the spiral's tangent to the mature path at the contact line.
      // Rotation and translation share the same distance along the spiral.
      wind(cut, 0, 0, origin)
      const radial = wind(cut, 0, 1, new V()).sub(origin)
      path.getTangentAt(cut, axis)
      across.crossVectors(front, axis).normalize().applyAxisAngle(axis, rollTilt(cut)).multiplyScalar(side)
      inward.crossVectors(axis, across)
      const x = inward.clone().multiplyScalar(radial.x).addScaledVector(axis, -radial.y)
      const y = inward.clone().multiplyScalar(radial.y).addScaledVector(axis, radial.x)
      transform.makeBasis(x, y, across)
      transform.setPosition(path.getPointAt(cut, point).sub(origin.applyMatrix4(transform)))
      parts.forEach(move => move(cut))
      return cut
    },
  }
}
