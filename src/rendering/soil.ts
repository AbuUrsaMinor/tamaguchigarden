import * as T from 'three'
import { randomSequence } from '../botany/genome'

// A small plug of earth gives the lab study a stable root line and a
// surface that can receive moving shadows, including during germination.
export function soil() {
  const earth = new T.Group()
  const rand = randomSequence(831)
  const base = new T.IcosahedronGeometry(1, 16)
  const { position } = base.attributes
  const colours = []
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
    const rough = 0.024 * Math.sin(24 * x + 17 * z) * Math.cos(31 * z - 11 * y)
    position.setXYZ(i, x * 1.22, -2.05 + y * 0.35 + rough, z * 0.88)
    const c = new T.Color(0x39251c).lerp(new T.Color(0x68723b), T.MathUtils.smoothstep(y, 0.3, 0.96))
    c.multiplyScalar(0.42 + rand() * 0.75)
    colours.push(c.r, c.g, c.b)
  }
  base.setAttribute('color', new T.Float32BufferAttribute(colours, 3))
  base.computeVertexNormals()
  earth.add(new T.Mesh(base, new T.MeshStandardMaterial({ vertexColors: true, roughness: 1 })))
  const moss = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), new T.MeshStandardMaterial({ roughness: 1 }), 1350)
  const tuft = new T.Object3D()
  for (let i = 0; i < moss.count; i++) {
    const a = i * 2.4, r = Math.sqrt(rand())
    const x = r * Math.cos(a), z = r * Math.sin(a)
    const patch = Math.sin(12 * x + 3 * z) + Math.cos(17 * z)
    const green = patch > -0.5
    const size = 0.013 + rand() ** 3 * (green ? 0.043 : 0.075)
    tuft.position.set(1.22 * x, -2.05 + 0.35 * Math.sqrt(1 - r * r), 0.88 * z)
    tuft.scale.set(size, size * (green ? 1.2 + patch * 0.4 : 0.61), size * 0.84)
    tuft.rotation.set(z * 0.6, a, -x * 0.6)
    tuft.updateMatrix()
    moss.setMatrixAt(i, tuft.matrix)
    moss.setColorAt(i, new T.Color(green ? 0x667934 : 0x73563d).multiplyScalar(0.29 + rand() * 1.22))
  }
  earth.add(moss)
  return earth
}
