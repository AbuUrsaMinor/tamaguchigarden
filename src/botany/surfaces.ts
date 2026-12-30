import * as T from 'three'
const V = T.Vector3
const { sin, PI } = Math
const tau = PI * 2

// Keep the full-grown surface as the base mesh. Developmental poses share
// its vertex ordering, so normals and cast shadows follow the same folds.
export function poses(base: T.BufferGeometry, ...targets: T.BufferGeometry[]) {
  for (const key of ['position', 'normal'] as const) {
    base.morphAttributes[key] = targets.map(geo => geo.getAttribute(key))
  }
  return base
}

// Use arc length for both swellings and attachments so a bent stem keeps them aligned.
export function stalk(path: T.Curve<T.Vector3>, radius: number, roughness: number, nodes: number[] = [], taperStart = 1,
  segments = nodes.length ? 188 : 44) {
  const sides = nodes.length ? 24 : 12
  const geo = new T.TubeGeometry(path, segments, radius, sides)
  const { position, normal, uv } = geo.attributes
  const p = new V(), n = new V()
  for (let i = 0; i < position.count; i++) {
    const t = uv.getX(i)
    const a = uv.getY(i) * tau + t * 1.8
    const node = nodes.reduce((sum, h) => sum + 0.21 * Math.exp(-(((t - h) / 0.012) ** 2)), 0)
    const ridge = 0.09 * sin(6 * a + sin(15 * t)) + 0.043 * sin(11 * a - 32 * t)
      + 0.065 * sin(t * segments * 1.8 + 2 * a) + 0.047 * sin(t * segments * 0.83)
    const taper = taperStart < 1 ? 1 - T.MathUtils.smoothstep(t, taperStart, 1) : 1
    const scale = (1 - t * 0.54 + node + roughness * ridge * 0.7) * taper
    p.fromBufferAttribute(position, i).addScaledVector(n.fromBufferAttribute(normal, i), radius * (scale - 1))
    position.setXYZ(i, p.x, p.y, p.z)
  }
  geo.computeVertexNormals()
  // Join the duplicated UV seam before lighting the fluted surface.
  joinSeam(geo, sides)
  return geo
}

export function joinSeam(geo: T.BufferGeometry, sides: number) {
  const { position, normal } = geo.attributes
  const n = new V(), seam = new V()
  for (let i = 0; i < position.count; i += sides + 1) {
    n.fromBufferAttribute(normal, i).add(seam.fromBufferAttribute(normal, i + sides)).normalize()
    normal.setXYZ(i, n.x, n.y, n.z)
    normal.setXYZ(i + sides, n.x, n.y, n.z)
  }
}

// Blades use t along the spine and x across the blade.
export function blade(sample: (t: number, x: number) => T.Vector3, across = 32, along = 38) {
  const geo = new T.PlaneGeometry(2, 1, across, along)
  const { position, uv } = geo.attributes
  for (let i = 0; i < position.count; i++) {
    const p = sample(uv.getY(i), uv.getX(i) * 2 - 1)
    position.setXYZ(i, p.x, p.y, p.z)
  }
  geo.computeVertexNormals()
  return geo
}
