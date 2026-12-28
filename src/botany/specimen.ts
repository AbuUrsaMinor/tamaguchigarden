import * as T from 'three'
import { moonveilPlan, type Program } from './program.ts'
import { randomSequence, type Genome } from './genome.ts'
import { blade, poses } from './surfaces.ts'
import { moonveilAt, type FlowerAge, type Study } from './growth.ts'
import { fern } from './fern.ts'
import { shoots } from './foliage.ts'
import { individual, tissue } from '../rendering/tissue.ts'

const V = T.Vector3
const { sin, cos, PI, pow } = Math
const tau = PI * 2

export function specimen(g: Genome, veins: T.Texture, light: T.IUniform<number>, study?: Study, program?: Program) {
  if (g.family === 'Silverfrond') return fern(g, veins, light, study, program)
  const plan = moonveilPlan(g, program)
  const { form } = plan
  g = plan.flower
  const rand = randomSequence(g.seed)
  const plant = new T.Group()
  const petal = tissue(g, 'petal', veins, light)
  const leaf = tissue(g, 'leaf', veins, light)
  const green = tissue(g, 'stem', veins, light)
  const gold = new T.MeshStandardMaterial({ color: 0xe6b373, roughness: 0.68 })
  const pollen = new T.MeshStandardMaterial({ color: 0xf2b449, roughness: 0.94 })
  const steps: ((age: FlowerAge) => void)[] = []
  let reach = 0
  const head = new T.Group()
  head.name = 'Flower'
  const ball = new T.SphereGeometry(1, 12, 8)
  // The sepals overlap at the stem and curl back from the underside of the bloom.
  for (let i = 0; i < 6; i++) {
    const sepal = blade((t, x) => {
      const a = i * tau / 6 + 0.24 * t
      const w = 0.036 * (1 - t) + 0.145 * sin(PI * Math.sqrt(t))
      const r = 0.048 + t * (0.65 + 0.12 * sin(i * 3.8))
      return new V(cos(a) * r - sin(a) * x * w, sin(a) * r + cos(a) * x * w,
        -0.11 + 0.17 * sin(t * PI) - 0.13 * t * t + w * x * x * 0.31)
    })
    if (study) poses(sepal, blade((t, x) => {
      const a = i * tau / 6 + 0.24 * t + x * 0.62
      const r = 0.08 + 0.42 * sin(PI * t) ** 0.8
      return new V(cos(a) * r, sin(a) * r, -0.11 + 1.46 * t)
    }))
    head.add(new T.Mesh(sepal, leaf))
  }
  for (let ring = 0; ring < g.layers; ring++) {
    for (let i = 0; i < g.petals; i++) {
      const angle = tau / g.petals * (i + 0.37 * ring + 0.21 + rand() * 0.09)
      const phase = rand() * tau
      const length = form.size(i) * form.length * (1.54 - ring * 0.33) * (0.94 + rand() * 0.12)
      const breadth = form.width * g.width * 0.01 * Math.min(0.75, 4.1 / g.petals)
      const tilt = rand() * 0.104 - 0.052
      const cup = T.MathUtils.smoothstep(g.cup, 51, 125)
      const span = 1 - 0.39 * cup
      const geo = blade((t, x) => {
        const profile = pow(sin(PI * pow(t, 1.08 + 0.006 * g.roundness)), 1.15 - g.roundness * 0.009)
        const wave = g.ripple * 0.01 * sin(17 * t + phase + x * 3) * x * x
        // Wrap each petal around the same bowl. A slight slope from left to right
        // lets the petals overlap like shingles without cutting through one another.
        const width = Math.min(4.95 / g.petals, breadth * profile * form.outline(t, 38) / (0.27 + t * 0.65))
        const a = angle + 0.23 * t + 0.05 * sin(t * PI + phase) + x * width * (1 + 0.09 * wave)
        const d = length * t * (1 - 0.09 * profile * x * x + wave * 0.053) / 1.54
        const r = 0.035 + 1.54 * d * span
        const envelope = sin(t * PI) ** 0.7
        const z = g.cup * 0.011 * sin(d * 1.65) - g.curl * 0.012 * d ** 4
          + ring * (0.044 + 0.38 * sin(t * 1.59)) + tilt * t
          + envelope * (0.13 * x * x + 0.16 * x + wave * 0.105 + 0.028 * cos(10 * x + t * 3))
        return new V(cos(a) * r, sin(a) * r, z)
      })
      // Distance from the attachment, independent of how the head tilts.
      // Include the folded and spent poses in the allowance for both views.
      const positions = geo.attributes.position
      for (let j = 0; j < positions.count; j++) {
        reach = Math.max(reach, positions.getX(j) ** 2 + positions.getY(j) ** 2 + positions.getZ(j) ** 2)
      }
      if (study) {
        const closed = blade((t, x) => {
          const a = angle + 0.35 * t + x * 4 / g.petals
          const r = 0.035 + (0.39 - ring * 0.075) * sin(PI * t) ** 0.72
          return new V(cos(a) * r, sin(a) * r, t * (1.23 - 0.06 * ring + tilt))
        })
        const spent = blade((t, x) => {
          const a = angle + 0.32 * t + x * breadth * sin(PI * t) ** 0.6
          const r = 0.035 + length * (0.34 * sin(PI * t) + 0.22 * t)
          const z = length * (0.73 * t + 0.034 * sin(phase + 12 * x) * sin(PI * t))
          return new V(cos(a) * r, sin(a) * r - 0.38 * t ** 2, z)
        })
        const fallen = blade((t, x) => {
          const w = sin(PI * t) ** 0.7
          return new V(t * 0.49, 0.06 * (x * x - 0.6) * w + 0.022 * sin(phase + t * 7), x * w * breadth * 0.38)
        })
        poses(geo, closed, spent, fallen)
      }
      const mesh = new T.Mesh(geo, petal)
      mesh.renderOrder = ring + 1
      head.add(mesh)
    }
  }

  const calyx = new T.Mesh(ball, green)
  calyx.scale.set(0.14, 0.14, 0.19)
  calyx.position.z = -0.062
  head.add(calyx)
  const heart = new T.Mesh(ball, gold)
  heart.scale.set(0.104, 0.104, 0.14)
  heart.position.z = 0.16
  const centre = new T.Group()
  head.add(centre)
  centre.add(heart)
  const grains = new T.InstancedMesh(ball, pollen, g.stamens + 53)
  centre.add(grains)
  for (let i = 0; i < g.stamens; i++) {
    const a = i * 2.4
    const radial = new V(cos(a), sin(a), 0)
    const length = 0.49 + g.cup * 0.004 + rand() * 0.58
    const start = radial.clone().multiplyScalar(0.08)
    start.z = 0.19
    const end = radial.clone().multiplyScalar(0.13 + rand() * 0.34)
    end.z = length
    end.y -= 0.27 * length ** 2
    reach = Math.max(reach, (end.length() + 0.06) ** 2)
    const control = radial.clone().multiplyScalar(0.08 + 0.21 * sin(a * 3))
    control.z = 0.82 * length
    control.y += 0.085
    const line = new T.QuadraticBezierCurve3(start, control, end)
    centre.add(new T.Mesh(new T.TubeGeometry(line, 18, 0.004 + rand() * 0.003, 5), gold))
    const grain = new T.Object3D()
    grain.position.copy(end)
    grain.scale.set(0.023, 0.023, 0.05).multiplyScalar(0.68 + rand() * 0.52)
    grain.quaternion.setFromUnitVectors(new V(0, 0, 1), line.getTangent(1))
    grain.updateMatrix()
    grains.setMatrixAt(i, grain.matrix)
  }
  for (let i = 0; i < 53; i++) {
    const grain = new T.Object3D()
    const r = Math.sqrt(rand()) * 0.17
    grain.position.set(r * cos(i * 2.4), r * sin(i * 2.4), 0.31 - r * 0.53 + rand() * 0.048)
    grain.scale.setScalar(0.01 + rand() * 0.012)
    grain.updateMatrix()
    grains.setMatrixAt(i + g.stamens, grain.matrix)
  }
  const stems = shoots(plan, plant, green, leaf, Math.max(1.47, Math.sqrt(reach)), study && steps)
  const heads = stems.map((_, i) => i ? head.clone() : head)
  for (const [index, { base, size, yaw }] of stems.entries()) {
    // All the flowers share their geometry and materials, including their stamens.
    const bloom = heads[index]
    bloom.position.copy(base)
    const pitch = g.nod * PI / 180 + (size < 0.6 ? 0.18 * sin(yaw * 6) : 0)
    bloom.rotation.set(pitch, yaw, yaw * 0.36, 'YXZ')
    bloom.scale.setScalar(size)
    plant.add(bloom)
    if (study) {
      const petals = bloom.children.filter((obj): obj is T.Mesh => obj instanceof T.Mesh && obj.renderOrder > 0)
      const sepals = bloom.children.slice(0, 6) as T.Mesh[]
      const stamens = bloom.children[bloom.children.length - 1]
      const colour = index ? individual(petal) : petal
      const husk = index ? individual(leaf) : leaf
      petals.forEach(p => { p.material = colour })
      sepals.forEach(p => { p.material = husk })
      const pod = capsule(husk)
      bloom.add(pod)
      const down = new V()
      const inverse = new T.Quaternion()
      const tumble = new T.Quaternion()
      steps.push(({ blooms }) => {
        const { open, bud, dry, droop, shed, fruit } = blooms[index]
        bloom.position.copy(base)
        bloom.visible = bud > 0
        bloom.scale.setScalar(size * bud * (0.49 + 0.51 * open))
        // The narrow green tip elongates before the closed sepals fill out.
        if (bud < 1) bloom.scale.z *= 1 + 0.84 * (1 - bud)
        bloom.rotation.x = T.MathUtils.lerp(T.MathUtils.lerp(-1.22, pitch, open) + droop, -1.08, fruit)
        colour.uniforms.decay.value = dry * 0.84
        husk.uniforms.decay.value = dry * 0.84
        stamens.scale.setScalar(0.06 + 0.94 * open * (1 - dry))
        pod.visible = fruit > 0
        pod.scale.setScalar(fruit)
        for (const sepal of sepals) {
          sepal.morphTargetInfluences![0] = 1 - T.MathUtils.smoothstep(open, 0, 0.65)
          sepal.scale.setScalar(1 - fruit * 0.45)
        }
        inverse.copy(bloom.quaternion).invert()
        petals.forEach((p, k) => {
          const lag = (p.renderOrder - 1) * 0.1 + 0.07 * (1 + sin(k * 13))
          p.morphTargetInfluences![0] = 1 - form.open(T.MathUtils.smoothstep(open, lag, 1))
          const start = (k * 0.618 % 1) * 0.76
          const fall = T.MathUtils.smoothstep(shed, start, start + 0.24)
          p.morphTargetInfluences![1] = dry * (1 - fall)
          p.morphTargetInfluences![2] = fall
          // A few petals come to rest on the soil even as the head lifts.
          const keep = k < 5
          p.visible = keep || fall < 1
          p.scale.setScalar(keep ? 1 : 1 - fall ** 3)
          const a = k * 2.4 + index
          p.rotation.set(0, -a * fall, -0.24 * fall)
          p.quaternion.premultiply(tumble.identity().slerp(inverse, fall))
          p.position.copy(down.set((cos(a) * 0.45 - base.x) * fall, -(base.y + 1.67) * fall ** 2,
            (sin(a) * 0.36 - base.z) * fall).applyQuaternion(inverse).divideScalar(size))
        })
      })
    }
  }
  if (study) study.seek = (day, thirst) => {
    const age = moonveilAt(g, day, thirst, plan.delays)
    for (const step of steps) step(age)
  }
  return plant
}

function capsule(material: T.Material) {
  const pod = new T.Group()
  for (let i = 0; i < 5; i++) {
    const valve = blade((t, x) => {
      const a = (i + 0.5 * x) * tau / 5 + t * 0.34
      const r = (0.066 + 0.225 * sin(t * PI) ** 0.72) * (1 - 0.19 * x * x)
      return new V(cos(a) * r, sin(a) * r, t * 0.72)
    }, 10, 20)
    pod.add(new T.Mesh(valve, material))
  }
  return pod
}
