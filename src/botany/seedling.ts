import * as T from 'three'

const V = T.Vector3
const { smoothstep } = T.MathUtils

// The bent neck breaks the soil first. Pull the paired seed leaves through
// behind it, keeping their hinge tangent to the hook as it straightens.
export function seedling(root: T.Vector3, joint: T.Vector3, green: T.Material) {
  const rings = 28, sides = 12
  const tube = new T.TubeGeometry(new T.LineCurve3(root, joint), rings, 0.024, sides)
  const hook = new T.Mesh(tube, green)
  hook.name = 'Seedling'
  const { position } = tube.attributes
  const tangent = new V(), centre = new V(), point = new V()
  const across = new V(), normal = new V()
  const stem = joint.clone().sub(root)
  const z = new V(0, 0, 1)
  const direction = stem.clone().normalize()
  const tip = new V()
  function seek(age: number) {
    const straighten = smoothstep(age, 1.4, 4)
    const turn = -2.76 * (1 - straighten)
    // Integrate the bending neck along its length so opening the hook
    // lifts the seed leaves without shortening the stem underneath.
    const segment = T.MathUtils.lerp(0.132, stem.length(), smoothstep(age, -0.5, 3.9)) / rings
    centre.copy(root)
    for (let i = 0; i <= rings; i++) {
      const t = i / rings
      const bend = turn * smoothstep(t, 0.39, 1)
      tangent.copy(direction).applyAxisAngle(z, bend)
      if (i) centre.addScaledVector(tangent, segment)
      across.set(-tangent.y, tangent.x, 0).normalize()
      normal.crossVectors(tangent, across)
      for (let k = 0; k <= sides; k++) {
        const a = k * 2 * Math.PI / sides
        const radius = 0.024 * (1 - 0.12 * t)
        point.copy(centre).addScaledVector(across, radius * Math.cos(a)).addScaledVector(normal, radius * Math.sin(a))
        position.setXYZ(i * (sides + 1) + k, point.x, point.y, point.z)
      }
    }
    tip.copy(centre)
    position.needsUpdate = true
    tube.computeVertexNormals()
    tube.boundingSphere = null
    return turn
  }
  return { hook, tip, seek }
}
