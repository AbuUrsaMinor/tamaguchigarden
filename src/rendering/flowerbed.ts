import * as T from 'three'
import { seeds, type Seed } from '../botany/seedTray.ts'
import { growth, type Individual, type Spot } from '../botany/flowerbed.ts'
import { address, bank, extent, section, shoreClearance, shoreline, span, waterLevel, type Landscape } from '../botany/landscape.ts'
import { elevation, terrain } from './terrain.ts'
import { idleClock } from '../botany/growth.ts'
import { exhibit } from '../botany/catalogue.ts'
import { disposeMeshes } from './living.ts'

export type BedView = {
  land: Landscape, draft?: number, onScreen: (at: number) => void,
  plants: Individual[], day: number, selected?: number, placing?: Seed,
  target?: Spot, blocked?: boolean, suggestion?: Spot,
}
export type BedHit = { ids: number[], spot?: Spot }

function ring(radius: number, color: number, width = .014) {
  const mesh = new T.Mesh(new T.RingGeometry(radius-width, radius+width, 64),
    new T.MeshBasicMaterial({ color, transparent: true, opacity: .88, depthTest: false, depthWrite: false, side: T.DoubleSide }))
  mesh.geometry.rotateX(-Math.PI/2)
  mesh.renderOrder = 8
  return mesh
}

// Follow the local slope without bending the ring over every grain of soil.
function trace(land: Landscape, mesh: ReturnType<typeof ring>, { x, z }: Spot, scale: number) {
  mesh.position.set(x, 0, z)
  mesh.scale.set(scale, 1, scale)
  const pos = mesh.geometry.attributes.position
  const ground = (x: number, z: number) => bank(land,x,z)<0 ? waterLevel : elevation(land,x,z)
  const centre = ground(x,z)
  const dx = T.MathUtils.clamp((ground(x+.3,z)-ground(x-.3,z))/.6, -.22, .22)
  const dz = T.MathUtils.clamp((ground(x,z+.3)-ground(x,z-.3))/.6, -.22, .22)
  for (let i = 0; i < pos.count; i++) pos.setY(i, centre + .02 + scale*(pos.getX(i)*dx + pos.getZ(i)*dz))
  pos.needsUpdate = true
  mesh.geometry.boundingSphere = null
}

function specimen(land: Landscape, p: Individual, veins: T.Texture, light: T.IUniform<number>) {
  const root = new T.Group()
  root.position.set(p.x, elevation(land,p.x,p.z), p.z)
  const clock = idleClock(true)
  const { item, variant, scale, end } = seeds[p.seed]
  const body = exhibit(item.model, variant, veins, light, clock)
  // Gallery plants share a soil line. The moss portrait instead centres
  // its supporting stone, which should sit partly buried at the root.
  if (p.seed === 'velvetmoss') body.position.y = 1.65
  else body.position.y += 1.72
  if (p.seed === 'tulip') body.position.x += .1
  if (p.seed === 'sapling') body.position.x = 0
  const stem = new T.Group()
  stem.position.y = -.035
  stem.scale.setScalar(scale)
  if (p.seed === 'runner') {
    // The sample is centred between three crowns. Plant its first crown
    // at the tap and follow the slope towards the middle of this screen.
    const parent = body.getObjectByName('Parent crown')!.position
    const tip = body.getObjectByName('Daughter crown 2')!.position
    const direction = p.x > address(p.x)*span ? -1 : 1
    const reach = (tip.x-parent.x)*scale
    const rise = elevation(land,p.x+direction*reach,p.z)-root.position.y
    body.position.copy(parent).negate()
    stem.position.y = 0
    stem.rotation.set(0,direction < 0 ? Math.PI : 0,Math.atan2(rise,reach),'YXZ')
  }
  stem.add(body)
  const color = p.seed === 'pink' ? 0xd9536b : p.seed === 'tulip' ? 0xf77752 : 0xfff1cc
  const pip = new T.Mesh(new T.SphereGeometry(.081, 16, 10),
    new T.MeshStandardMaterial({ color, roughness: .88, emissive: color, emissiveIntensity: .28 }))
  pip.scale.set(.74, .82, 1.35)
  pip.position.y = .06
  pip.rotation.y = -.5
  const halo = ring(.13, 0xffe6a9)
  halo.position.y = .049
  root.add(pip, halo, stem)
  const base = new Map<T.Color, T.Color>()
  stem.traverse(o => {
    if (o instanceof T.Mesh && o.material.emissive) {
      const glow = o.material.emissive
      base.set(glow, glow.clone())
    }
  })
  const highlight = new T.Color(0x5b3c09)
  let previous = -1
  function seek(day: number, selected: boolean) {
    const { progress } = growth(p, day)
    pip.visible = halo.visible = !progress
    stem.visible = !!progress
    if (progress && progress !== previous) clock.seek(progress*end, 0)
    previous = progress
    for (const [glow, original] of base) {
      glow.copy(original)
      if (selected) glow.add(highlight)
    }
  }
  return { root, seek }
}

export function flowerbedScene(floor: T.Group, veins: T.Texture, light: T.IUniform<number>) {
  const group = new T.Group()
  let layout: Landscape
  // Keep the visible strip and its immediate neighbours. An addition can
  // change the joining edges, but never rerolls the rest of the landscape.
  const tiles = new Map<number, { key: string, mesh: T.Group }>()
  function landscape(land: Landscape, centre: number, radius: number) {
    for (const [i,tile] of tiles) {
      if (Math.abs(i-centre) <= radius) continue
      floor.remove(tile.mesh)
      disposeMeshes(tile.mesh)
      tiles.delete(i)
    }
    for (let i=centre-radius; i<=centre+radius; i++) {
      const key = JSON.stringify([land.seed,section(land,i-1),section(land,i),section(land,i+1)])
      const old = tiles.get(i)
      if (old?.key === key) continue
      if (old) {
        floor.remove(old.mesh)
        disposeMeshes(old.mesh)
      }
      const mesh = terrain(land,i,veins,light)
      tiles.set(i,{key,mesh})
      floor.add(mesh)
    }
  }
  const plants = new Map<number, ReturnType<typeof specimen>>()
  const outline = ring(1, 0xffe6a9, .028), pin = ring(.048, 0xfff1c8), alternative = ring(1, 0xffe6a9, .028)
  const dots = new T.InstancedMesh(new T.SphereGeometry(.012, 6, 4),
    new T.MeshBasicMaterial({ color: 0xffe7ae, transparent: true, opacity: .75, depthTest: false, depthWrite: false }), 80)
  dots.renderOrder = 7
  group.add(outline, pin, alternative, dots)
  function update(state: BedView, centre = 0, radius = 1) {
    const { land } = state
    layout = land
    landscape(land,centre,radius)
    const visible = state.plants.filter(p => Math.abs(address(p.x)-centre) <= radius)
    if (state.placing) {
      for (let i=0; i<80; i++) {
        const u = (i%20)/10-1
        const x = centre*span + extent.x*(i<40 ? u : i<60 ? -1 : 1)
        const near = section(land,centre)?.biome === 'Pond' ? shoreline(land,x)-shoreClearance : extent.z
        const z = i<40 ? i<20 ? -extent.z : near : T.MathUtils.lerp(-extent.z,near,(1+u)/2)
        dots.setMatrixAt(i, new T.Matrix4().makeTranslation(x, elevation(land,x,z)+.02,z))
      }
      dots.instanceMatrix.needsUpdate = true
      dots.boundingSphere = null
    }
    for (const [id, { root }] of plants) {
      if (visible.some(p => p.id === id)) continue
      group.remove(root)
      disposeMeshes(root)
      plants.delete(id)
    }
    for (const p of visible) {
      let plant = plants.get(p.id)
      if (!plant) {
        plant = specimen(land, p, veins, light)
        plants.set(p.id, plant)
        group.add(plant.root)
      }
      plant.seek(state.day, p.id === state.selected)
    }
    const selected = state.plants.find(p => p.id === state.selected)
    const spot = state.target ?? selected
    const seed = state.placing ?? selected?.seed
    outline.visible = !!spot && !!seed
    dots.visible = !!state.placing
    pin.visible = !!state.target
    alternative.visible = !!state.suggestion
    if (spot && seed) {
      outline.material.color.setHex(state.blocked ? 0xff775c : 0xffe6a9)
      trace(land, outline, spot, seeds[seed].radius)
      trace(land, pin, spot, 1)
      if (state.suggestion) trace(land, alternative, state.suggestion, seeds[seed].radius)
    }
  }

  function hit(camera: T.OrthographicCamera, point: T.Vector2, width: number, height: number): BedHit {
    const ray = new T.Raycaster()
    ray.setFromCamera(point, camera)
    const surfaces: T.Object3D[] = []
    floor.traverse(o => {
      if (o.name === 'soil' || o.name === 'rock' || o.name === 'water') surfaces.push(o)
    })
    // A ray can hit the dry, discarded part of the extended water mesh.
    let spot: Spot | undefined
    for (const hit of ray.intersectObjects(surfaces,false)) {
      const p = floor.worldToLocal(hit.point)
      if (hit.object.name === 'water' && bank(layout,p.x,p.z)>0) continue
      spot = p
      break
    }
    const matches: { id: number, distance: number }[] = []
    for (const [id, { root }] of plants) {
      const meshes: T.Object3D[] = []
      root.traverseVisible(o => { if (o instanceof T.Mesh) meshes.push(o) })
      const touch = ray.intersectObjects(meshes, false)[0]
      const centre = root.getWorldPosition(new T.Vector3()).project(camera)
      const pixels = Math.hypot((centre.x-point.x)*width, (centre.y-point.y)*height)/2
      if (touch || pixels < 22) matches.push({ id, distance: touch?.distance ?? 100+pixels })
    }
    return { ids: matches.sort((a,b) => a.distance-b.distance).map(m => m.id), spot }
  }
  return { group, update, hit }
}
