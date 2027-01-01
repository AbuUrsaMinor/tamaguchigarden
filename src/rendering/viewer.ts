import type { StockView } from '../botany/stock'
import { leaves, type LeafRecipe } from '../botany/leafRecipe'
import { bladeStudy } from '../botany/bladeStudy'
import { inheritedBlade, leafAge, type LeafIndividual } from '../botany/leafInheritance'
import * as T from 'three'
import { roseFlower } from '../botany/rose'
import { express, type Program, type Programs } from '../botany/program'
import { randomSequence, moonveil, silverfrond, type Genome } from '../botany/genome'
import { exhibit, isStudy, type PlantName } from '../botany/catalogue'
import { flowerForm, stemForm } from '../botany/organStudies'
import { specimen } from '../botany/specimen'
import { idleClock, type Study } from '../botany/growth'
import { soil } from './soil'
import { defaultMoss, forestFloor, ground, type MossForm } from '../botany/forestFloor'
import { dewcaps, whispergrass } from '../botany/undergrowth'
import { meadow } from '../botany/meadow'
import { borderWidth } from '../botany/border'
import { aimGarden, gardenFrame, gardenGesture, gardenHeight, gardenTilt, restingTilt, skyAspect, type GardenCamera } from './gardenCamera'
import { daylight, lightGarden, type GardenHour } from './gardenHour'
import { gardenShade, gardenSun } from './gardenLight'
import { planting } from '../botany/gardenStudy'
import { fortnight } from '../botany/fortnight'
import { disposeMeshes, livingScene } from './living'
import type { World } from '../botany/world'
import { atmosphere, type Light } from './atmosphere'
import { veinMap } from './tissue'

// Width, height and vertical centre in each model's local units.
// Low crowns and hanging bells have different pivots from upright shoots.
function familyFrame({ species, flower }: StockView['item']) {
  switch (species) {
    case 'Rose': return [2.075, 1.8, 0.1]
    case 'Tulip': return [4.85, 4.25, 0.24]
    case 'Delicate': return [4.65, 4.1, -0.3]
    case 'Runner': return [5.1, 2.55, -0.91]
    case 'Whispergrass': return [5.1, 3.6, -0.33]
    case 'Rosette': return [4.85, 4.65, -0.17]
    case 'Silverfrond':
    case 'Velvetmoss': return [4.65, 3.6, -0.33]
    case 'Soft': return [4.65, 5.2, 0.5]
    default: return flower === undefined ? [4.65, 4.85, 0.34] : [4.65, 4.1, 0]
  }
}

function pollenTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const ctx = c.getContext('2d')!
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
  grad.addColorStop(0, '#fffac5')
  grad.addColorStop(0.13, '#ffbd53b0')
  grad.addColorStop(0.41, '#ff97192a')
  grad.addColorStop(1, '#ffbe3b00')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 64, 64)
  return new T.CanvasTexture(c)
}

// A detached canvas serves as a single, on-demand thumbnail renderer for the gallery.
export function viewer(canvas: HTMLCanvasElement, backdrop?: HTMLCanvasElement) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true })
  const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 30)
  const scene = new T.Scene()
  const light = new T.DirectionalLight(0xffefd8, 3.6)
  light.position.set(-4, 6, 5)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.VSMShadowMap
  light.castShadow = true
  const shadow = light.shadow
  shadow.autoUpdate = false
  const resolution = backdrop ? 768 : 256
  shadow.mapSize.set(resolution, resolution)
  shadow.camera = new T.OrthographicCamera(-3, 3, 3, -3, 2, 15)
  shadow.bias = -0.0012
  shadow.radius = 5
  shadow.blurSamples = 9
  shadow.intensity = 0.74
  const rim = new T.DirectionalLight(0xd7e9ff, 1.35)
  rim.position.set(1, 4, -2)
  const fill = new T.HemisphereLight(0xf8ffff, 0x92beab, 1.15)
  scene.add(light, rim, fill)
  const veins = veinMap()
  const sprite = pollenTexture()
  const dust = new T.BufferGeometry()
  const rand = randomSequence(38)
  const coords = new Float32Array(170 * 3)
  for (let i = 0; i < coords.length; i++) coords[i] = (rand() - 0.5) * [14, 11, 6][i % 3]
  dust.setAttribute('position', new T.BufferAttribute(coords, 3))
  const specks = new T.Points(dust, new T.PointsMaterial({
    transparent: true, opacity: 0.48, map: sprite, depthWrite: false, blending: T.AdditiveBlending,
  }))
  specks.renderOrder = 6
  scene.add(specks)
  const intensity = { value: 1 }
  let plant: T.Group | undefined
  let study: Study | undefined
  let garden: ReturnType<typeof forestFloor> | undefined
  const gardenTint = { value: new T.Vector3(1, 1, 1) }
  let season: {
    hour: GardenHour,
    growMoss: (age: number) => void, camera: GardenCamera,
    shade: ReturnType<typeof gardenShade>, restoreSun: () => void,
  } | undefined
  let grasses: ReturnType<typeof whispergrass> | undefined
  let flower: Study | undefined
  let preview: ReturnType<typeof fortnight> | undefined
  let living: ReturnType<typeof livingScene> | undefined
  const gardenTarget = new T.Vector3()
  let gardenDetail = ''
  let mossForm: MossForm = defaultMoss
  let flowering = true
  let backdropAspect = 0, paintBackdrop = false
  let studyOffset = 0
  let follow: T.Object3D | undefined
  const target = new T.Vector3()
  let comparison: PlantName | undefined
  let studyName: PlantName | undefined
  let lowStudy = false
  let familyLayout: ((width: number, height: number) => void) | undefined
  let hanging = false
  let flowerTilt = 0
  let isFern = false
  let mode: Light = 'Forest'
  let angle = 0, tilt = 0, zoom = 1, height = 5, aspect = 1
  let paused = false
  let settle = 0
  let frame = 0, previous = -100, dirty = true
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  let gesture: ReturnType<typeof gardenGesture>
  const pointers = new Map<number, T.Vector2>()
  const focus = new T.Vector2()

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h || !backdrop) return
    aspect = w / h
    height = Math.max(5.3, 3.95 / aspect)
    if (garden) height = Math.max(preview || living ? 6.85 : 5.85, 3.46 / aspect)
    if (season) {
      height = gardenHeight(aspect, h)
      gardenTarget.y = -0.02 + 0.42*Math.max(0, 6.6 - height)
    }
    if (familyLayout) {
      height = 5.6
      studyOffset = 0
      familyLayout(w, h)
    } else if (comparison === 'Flower study') {
      // Frame the widest open cup, leaving space for the timeline below.
      height = Math.max(4.5 / aspect, 4.4 / Math.max(0.42, 1 - 265 / h))
      studyOffset = -height * Math.min(0.1, 16 / h)
    } else if (study) {
      const span = (!isFern && !comparison) || comparison === 'Moonveil' ? 6.05 : 4.93
      height = Math.max(span / Math.max(0.46, 1 - 247 / h), 4.35 / aspect)
      // Keep the entire leaf between the recipe tabs and expanded trait controls.
      if (comparison === 'Leaf study') height = Math.max(height, 5.3 / Math.max(0.42, 1 - 348 / h))
      // A tall stem needs the room below the pickers more than a centred crown.
      studyOffset = comparison === 'Stem study' && aspect < 1 ? 0 : -height * Math.min(0.1, 49 / h)
      if (lowStudy) {
        height = Math.max(height, 5.08 / aspect)
        studyOffset -= 0.86
      }
    }
    // Bound the extra multisampled colour and depth storage in the garden.
    const pixels = season ? 1_350_000 : 2_000_000
    const scale = Math.min(window.devicePixelRatio, 2, Math.sqrt(pixels / (w * h)))
    renderer.setPixelRatio(scale)
    renderer.setSize(w, h, false)
    specks.material.size = 13 * scale
    // Paint the far bank once with enough spare width for the full pan.
    const sky = season ? skyAspect(height, aspect) : aspect
    if (backdropAspect !== sky) {
      backdropAspect = sky
      backdrop.style.width = (100*sky/aspect) + '%'
      backdrop.style.left = (50*(1 - sky/aspect)) + '%'
      paintBackdrop = true
    }
    constrainGarden()
    dirty = true
  }
  const observer = new ResizeObserver(resize)
  if (backdrop) {
    observer.observe(canvas)
    resize()
  } else {
    renderer.setSize(240, 240, false)
  }

  function viewHeight() {
    if (gardenDetail === 'Dewcap') return Math.max(1.59, 1.48 / aspect)
    if (gardenDetail === 'Whispergrass') return Math.max(2.09, 1.65 / aspect)
    if (gardenDetail) return Math.max(2.05, 2.33 / aspect)
    return follow ? Math.max(1.55 / aspect, 2.45) : height
  }
  function constrainGarden() {
    if (!season) return
    const { x, y, fraction, skyShift } = gardenFrame(focus.x, focus.y, height, aspect, zoom)
    focus.set(x, y)
    Object.assign(season.camera, { x, y, zoom, tilt })
    if (backdrop) backdrop.style.transform = 'translateX(' + (100*skyShift) + '%)'
    const style = canvas.parentElement?.style
    style?.setProperty('--garden-width', (100*fraction) + '%')
    style?.setProperty('--garden-position', (50 + 100*x/borderWidth) + '%')
    dirty = true
  }
  function render(time: number) {
    if (!plant) return
    // Resize and light changes often arrive in the same frame on entry.
    if (backdrop && paintBackdrop && backdropAspect) {
      atmosphere(backdrop, mode, backdropAspect, season?.hour)
      paintBackdrop = false
    }
    const t = reduce.matches || preview || comparison ? 0 : time * 0.001
    const radius = viewHeight() / (2 * zoom)
    camera.top = radius
    camera.bottom = -radius
    camera.right = radius * aspect
    camera.left = -camera.right
    camera.updateProjectionMatrix()
    // Drag down to look into either a hanging bell or an upright cup.
    const pitch = season ? restingTilt : hanging ? -tilt : tilt
    if (plant.rotation.x !== pitch || plant.rotation.y !== angle) {
      plant.rotation.set(pitch, angle, 0, overheadView() ? 'XYZ' : 'YXZ')
      shadow.needsUpdate = true
    }
    if (season) {
      // Only the eye moves. Lighting and cast shadows stay in world space.
      aimGarden(camera, focus.x, gardenTarget.y + focus.y, tilt)
    } else if (garden) {
      camera.rotation.set(0, 0, 0)
      target.copy(gardenTarget).applyQuaternion(plant.quaternion)
      camera.position.set(target.x + focus.x, target.y + focus.y, 10)
    } else {
      camera.rotation.set(-0.012 * Math.sin(t * 0.71), 0, -0.018 * Math.sin(t * 0.83))
      if (follow) {
        follow.getWorldPosition(target)
        camera.position.set(target.x + focus.x + 0.09, target.y + focus.y - radius * 0.04, 10)
      } else {
        camera.position.set(focus.x, focus.y + (study ? studyOffset : aspect < 0.78 ? -height * 0.04 : 0), 10)
      }
      camera.position.applyQuaternion(camera.quaternion)
    }
    specks.visible = !!backdrop && mode !== 'Studio' && comparison !== 'Leaf study' && comparison !== 'Flower study'
    specks.position.y = Math.sin(t * 0.16) * 0.48
    specks.rotation.z = Math.sin(t * 0.21) * 0.09
    grasses?.breeze(t)
    if (season) season.shade.render(renderer, scene, camera)
    else renderer.render(scene, camera)
  }
  function loop(now: number) {
    frame = requestAnimationFrame(loop)
    const still = !!comparison || !!preview || reduce.matches
    if (paused || document.hidden || (!dirty && (still ? !settle : now - previous < 32))) return
    previous = now
    // A material swap on software WebGL can leave a partial frame after
    // the first redraw. Refresh the shadow map on the final still pass.
    if (dirty) settle = comparison ? 2 : still ? 1 : 0
    else if (settle) {
      settle--
      if (comparison) shadow.needsUpdate = true
    }
    dirty = false
    render(now)
  }
  if (backdrop) frame = requestAnimationFrame(loop)

  // Keep the part being examined under the cursor or between the fingers.
  function setZoom(value: number, anchor: T.Vector2, previous = anchor) {
    const bounds = canvas.getBoundingClientRect()
    const next = T.MathUtils.clamp(value, 1, 4)
    const span = viewHeight()
    const worldOffset = (p: T.Vector2, z: number) => new T.Vector2(
      p.x - bounds.left - bounds.width * 0.5,
      bounds.top + bounds.height * 0.5 - p.y,
    ).multiplyScalar(span / (z * bounds.height))
    focus.add(worldOffset(previous, zoom)).sub(worldOffset(anchor, next))
    zoom = next
    if (season) return constrainGarden()
    const limit = span * (1 - 1 / zoom) * 0.5
    focus.x = T.MathUtils.clamp(focus.x, -limit * aspect, limit * aspect)
    focus.y = T.MathUtils.clamp(focus.y, -limit, limit)
    dirty = true
  }
  function overheadView() {
    return comparison === 'Moonveil' || comparison === 'Flower study'
  }
  function reset() {
    angle = 0
    tilt = gardenDetail === 'Dewcap' ? 0.05 : gardenDetail === 'Velvetmoss' ? 0.47 : garden ? restingTilt : 0
    if (comparison === 'Flower study') {
      angle = 0.16
      tilt = flowerTilt
    }
    zoom = 1
    focus.set(0, 0)
    constrainGarden()
    dirty = true
  }
  function pan(dx: number) {
    const units = height / (canvas.clientHeight * zoom)
    focus.x += dx * units
    constrainGarden()
  }
  function tiltGarden(dy: number) {
    tilt = gardenTilt(tilt, dy, canvas.clientHeight)
    constrainGarden()
  }
  function keydown(e: KeyboardEvent) {
    if (!season) return
    const step = canvas.clientWidth * 0.72
    if (e.key === 'ArrowLeft') pan(-step)
    else if (e.key === 'ArrowRight') pan(step)
    else if (e.key === 'ArrowUp') tiltGarden(-canvas.clientHeight/16)
    else if (e.key === 'ArrowDown') tiltGarden(canvas.clientHeight/16)
    else if (e.key === 'Home') reset()
    else return
    e.preventDefault()
  }
  function wheel(e: WheelEvent) {
    e.preventDefault()
    if (season && !e.ctrlKey && (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY))) {
      return pan(e.deltaX || e.deltaY)
    }
    setZoom(zoom * Math.exp(-e.deltaY * 0.0014), new T.Vector2(e.clientX, e.clientY))
  }
  function down(e: PointerEvent) {
    gesture = undefined
    canvas.setPointerCapture(e.pointerId)
    pointers.set(e.pointerId, new T.Vector2(e.clientX, e.clientY))
  }
  function up(e: PointerEvent) {
    gesture = undefined
    pointers.delete(e.pointerId)
  }
  function move(e: PointerEvent) {
    const last = pointers.get(e.pointerId)
    if (!last) return
    const next = new T.Vector2(e.clientX, e.clientY)
    if (pointers.size === 1 && season) {
      const dx = next.x - last.x, dy = next.y - last.y
      gesture ??= gardenGesture(dx, dy)
      if (!gesture) return // Accumulate small movements from the press.
      if (gesture === 'pan') pan(-dx)
      else tiltGarden(dy)
    } else if (pointers.size === 1) {
      angle += (next.x - last.x) * 0.009
      if (garden) angle = T.MathUtils.clamp(angle, -0.51, 0.51)
      tilt = T.MathUtils.clamp(tilt + (next.y - last.y) * 0.008, garden ? -0.12 : -1.2, garden ? 0.79 : overheadView() ? Math.PI / 2 : 1.2)
    } else {
      const other = Array.from(pointers.values()).find(p => p !== last)!
      setZoom(zoom * next.distanceTo(other) / Math.max(1, last.distanceTo(other)),
        next.clone().lerp(other, 0.5), last.clone().lerp(other, 0.5))
    }
    last.copy(next)
    dirty = true
  }
  canvas.addEventListener('keydown', keydown)
  canvas.addEventListener('wheel', wheel, { passive: false })
  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('lostpointercapture', up)
  canvas.addEventListener('dblclick', reset)
  function setGardenHour(hour: GardenHour) {
    if (!season) return
    season.hour = hour
    const profile = daylight[hour]
    lightGarden(hour, light, rim, fill)
    intensity.value = profile.exposure
    gardenTint.value.fromArray(profile.tissue)
    season.shade.setHour(hour)
    paintBackdrop = dirty = true
  }
  function clearPlant() {
    comparison = studyName = undefined
    familyLayout = undefined
    hanging = false
    lowStudy = false
    if (season) {
      if (backdrop) backdrop.style.transform = ''
      setGardenHour('Morning')
      season.shade.dispose()
      season.restoreSun()
      season = undefined
    }
    if (!plant) return
    scene.remove(plant)
    disposeMeshes(plant)
  }
  function display(plant: T.Group) {
    plant.traverse(obj => {
      if (!(obj instanceof T.Mesh)) return
      obj.castShadow = obj.receiveShadow = true
      if (season && obj.material instanceof T.ShaderMaterial) {
        obj.material.defines.GARDEN_LINEAR = 1
        obj.material.uniforms.gardenTint = gardenTint
      }
    })
    if (!season) grasses?.grass.traverse(obj => { obj.castShadow = false })
    shadow.needsUpdate = true
    scene.add(plant)
    dirty = true
  }
  function trackCurl(enabled: boolean) {
    follow = enabled ? plant?.getObjectByName('Unrolling edge') : undefined
    const outer = plant?.getObjectByName('Outer fronds')
    if (outer) outer.visible = !follow
  }
  return {
    reset,
    pause(value: boolean) { paused = value },
    showFamily({ item, choice, stemLeaf }: StockView, members: readonly Program[], day: number, edited?: Genome) {
      clearPlant()
      reset()
      comparison = 'Flower study'
      const group = new T.Group()
      const flower = item.flower === undefined ? undefined : flowerForm(item.flower)
      const rose = item.species === 'Rose'
      const clocks = members.map(program => {
        // Put each exhibit in its own frame so the grid never overwrites
        // the scale, pivot or growth transforms of the individual specimen.
        const holder = new T.Group()
        group.add(holder)
        const clock = idleClock()
        if (rose) {
          const { head, seek } = roseFlower('cane', express('Rose', program))
          holder.add(head)
          holder.rotation.set(0.84, 0.16, 0)
          clock.seek = seek
        } else if (flower && item.flower !== undefined) {
          holder.add(exhibit('Flower study', item.flower, veins, intensity, clock, program, undefined, choice))
          holder.rotation.set((flower.hangs ? -1 : 1)*(flower.tilt ?? 0.76), 0.16, 0)
        } else {
          holder.add(exhibit(item.model, item.stem ?? choice, veins, intensity, clock, program, edited))
          clock.shapeLeaf?.(leaves[stemLeaf], false)
          // Look into the spiral so adjacent blades can be compared.
          if (item.species === 'Rosette') holder.rotation.x = 1.26
        }
        return clock
      })
      study = { seek: age => clocks.forEach(clock => clock.seek(age, 0)) }
      // Use one stable scale per family throughout development. Preserve
      // visible differences in height and breadth even when rewinding.
      const [span, extent, centre] = familyFrame(item)
      familyLayout = (width, pixels) => {
        const units = height/pixels
        const row = pixels/3
        const label = 32
        const scale = Math.min(width/(2*span), (row-label)/extent)*units
        group.children.forEach((holder, i) => {
          const y = pixels/2 - (Math.floor(i/2)+0.5)*row + label/2
          holder.scale.setScalar(scale)
          holder.position.set((i%2 - 0.5)*width/2*units, y*units - centre*scale, 0)
        })
      }
      plant = group
      resize()
      study.seek(day, 0)
      display(group)
    },
    showLeafFamily(members: readonly LeafIndividual[], day: number) {
      clearPlant()
      comparison = 'Leaf study'
      reset()
      const group = new T.Group()
      const inspecting = members.length === 1
      const clocks = members.map(({ genes }) => {
        const clock = idleClock()
        group.add(bladeStudy(inheritedBlade(genes), veins, intensity, clock, 0, inspecting ? 228 : 120))
        return clock
      })
      study = {
        seek(age) {
          clocks.forEach((clock, i) => clock.seek(leafAge(members[i].genes, age), 0))
        },
      }
      familyLayout = (width, pixels) => {
        // The labels occupy the bottom of each cell. Keep a common scale
        // and a fixed stalk base so differences in length remain visible.
        const columns = inspecting ? 1 : 2
        const rows = inspecting ? 1 : 3
        const cellWidth = width / columns
        const cellHeight = pixels / rows
        const label = inspecting ? 0 : 30
        const units = height / pixels
        const scale = Math.min(cellWidth / 3.95, (cellHeight - label) / 5.45) * units
        group.children.forEach((leaf, i) => {
          const x = (i % columns + 0.5) * cellWidth - width / 2
          const y = pixels / 2 - (Math.floor(i / columns) + 1) * cellHeight + label
          leaf.scale.setScalar(scale)
          leaf.position.set(x * units, y * units + 2.48 * scale, 0)
        })
      }
      plant = group
      resize()
      study.seek(day, 0)
      display(group)
    },
    showPlant(name: PlantName, variant: number, day: number, thirst: number, program?: Program,
      { edited, parentVariant, inset }: { edited?: Genome, parentVariant?: number, inset?: boolean } = {}) {
      const keepCamera = name === studyName
      const keepFollowing = keepCamera && !!follow
      clearPlant()
      follow = undefined
      study = { seek: () => {} }
      if (isStudy(name) || ['Moonveil', 'Silverfrond', 'Daisies', 'Purple globe'].includes(name)) comparison = name
      studyName = name
      const form = name === 'Flower study' ? flowerForm(variant) : undefined
      hanging = form?.hangs ?? false
      if (form) {
        // Keep a hand-turned view when comparing different flowers.
        const restingTilt = form.tilt ?? 0.76
        if (tilt === flowerTilt) tilt = restingTilt
        flowerTilt = restingTilt
      }
      lowStudy = name === 'Stem study' && (stemForm(variant)?.wideBase ?? false)
      isFern = name === 'Silverfrond'
      if (inset) familyLayout = () => {
        // The family inspector places its controls outside the canvas.
        const width = lowStudy || name === 'Whispergrass' ? 5.1 : 4.85
        height = Math.max(width/aspect, form ? 4.5 : name === 'Moonveil' ? 6.05 : 5.5)
        if (lowStudy || name === 'Rosette') studyOffset = -0.86
      }
      if (!keepCamera) reset()
      resize()
      plant = new T.Group()
      plant.add(exhibit(name, variant, veins, intensity, study, program, edited, parentVariant))
      if (name !== 'Leaf study' && name !== 'Flower study' && name !== 'Velvetmoss') {
        const earth = soil()
        if (lowStudy) earth.scale.x = 1.53
        plant.add(earth)
      }
      study.seek(day, thirst)
      if (keepFollowing) trackCurl(true)
      display(plant)
    },
    update(g: Genome, pair = false, growing = false, habitat = false, mornings = false, live = false) {
      clearPlant()
      follow = undefined
      const changed = growing !== !!study || habitat !== !!garden || mornings !== !!preview || live !== !!living
      garden = habitat ? forestFloor() : undefined
      grasses = habitat ? whispergrass() : undefined
      gardenDetail = ''
      gardenTarget.set(0, 0, 0)
      mossForm = defaultMoss
      flowering = true
      flower = undefined
      preview = mornings ? fortnight(veins, intensity) : undefined
      living = live ? livingScene(veins, intensity) : undefined
      isFern = g.family === 'Silverfrond'
      study = growing ? { seek: () => {} } : undefined
      if (changed) {
        reset()
        resize()
      }
      // Rotate around the entire display, including both founders in the study.
      plant = new T.Group()
      const habitatStudy = preview ?? living
      if (garden && grasses && habitatStudy) {
        plant.add(garden.group, grasses.grass, habitatStudy.group)
        gardenTarget.y = 0.17
      } else if (garden && grasses) {
        flower = { seek: () => {} }
        const bloom = specimen(moonveil, veins, intensity, flower)
        const fern = specimen(silverfrond, veins, intensity)
        bloom.scale.setScalar(0.75)
        bloom.position.set(0.64, ground(0.64, -0.94) + 1.72 * 0.75 - 0.04, -0.94)
        fern.scale.multiplyScalar(0.86)
        fern.position.set(-0.89, ground(-0.89, 0) + 1.72 * fern.scale.y - 0.05, 0)
        flower.seek(43, 0)
        plant.add(garden.group, bloom, fern, grasses.grass, dewcaps(), meadow())
      } else if (pair) {
        const fern = specimen(silverfrond, veins, intensity)
        const flower = specimen(moonveil, veins, intensity)
        fern.scale.multiplyScalar(0.73)
        fern.position.set(-0.49, -0.75, 0.21)
        flower.scale.setScalar(0.73)
        flower.position.set(0.54, 0.31, -0.28)
        plant.add(flower, fern)
      } else {
        plant.add(specimen(g, veins, intensity, study))
        if (study) {
          plant.add(soil())
          study.seek(0, 0)
        }
      }
      display(plant)
    },
    setGardenHour,
    showSeason(seed: number, programs: Programs, camera: GardenCamera) {
      // Numbered plantings share the same ground, camera and meadow light.
      if (season && preview && plant) {
        plant.remove(preview.group)
        disposeMeshes(preview.group)
      } else {
        clearPlant()
        study = follow = living = undefined
        gardenDetail = ''
        garden = forestFloor(false, programs.Velvetmoss, true)
        grasses = whispergrass(false, programs.Whispergrass, true)
        plant = new T.Group()
        plant.add(garden.group, grasses.grass)
        gardenTarget.set(0, 0, 0)
        reset()
        season = {
          hour: 'Morning', growMoss: garden.growMoss(), camera,
          shade: gardenShade(light), restoreSun: gardenSun(light, renderer.shadowMap),
        }
        focus.set(camera.x, camera.y)
        zoom = camera.zoom
        tilt = camera.tilt
      }
      preview = fortnight(veins, intensity, planting(seed), programs)
      plant.add(preview.group)
      resize()
      display(plant)
    },
    seekSeason(day: number) {
      if (!preview || !grasses) return
      preview.seek(day)
      grasses.seek(day / 42)
      season?.growMoss(0.18 + 0.82*T.MathUtils.smoothstep(day, 0, 65))
      shadow.needsUpdate = dirty = true
    },
    showWorld(world: World) {
      living?.seek(world)
      const moss = garden?.group.getObjectByName('Velvetmoss')
      if (moss instanceof T.InstancedMesh) {
        const water = world.beds[1].water
        moss.material.color.setRGB(1.16-0.24*water, 0.57+0.52*water, 0.55+0.46*water)
      }
      shadow.needsUpdate = dirty = true
    },
    gardenView(detail: string, form: MossForm, open: boolean, morning = 0) {
      if (!garden) return
      if (mossForm !== form) garden.setMoss(form)
      mossForm = form
      if (preview) preview.seek(morning)
      if (flowering !== open) flower?.seek(open ? 43 : 32, 0)
      flowering = open
      if (gardenDetail !== detail) {
        gardenDetail = detail
        reset()
        if (detail === 'Velvetmoss') gardenTarget.set(-0.49, -0.86, 1)
        else if (detail === 'Whispergrass') gardenTarget.set(1.18, -0.39, 0.43)
        else if (detail === 'Dewcap') gardenTarget.set(0.76, -0.62, 1.23)
        else gardenTarget.set(0, 0, 0)
      }
      shadow.needsUpdate = dirty = true
    },
    followCurl(enabled: boolean) {
      trackCurl(enabled)
      reset()
      shadow.needsUpdate = true
    },
    shapeLeaf(recipe: LeafRecipe, silhouette: boolean, day: number) {
      if (!study?.shapeLeaf) return
      study.shapeLeaf(recipe, silhouette)
      study.seek(day, 0)
      shadow.needsUpdate = dirty = true
    },
    seek(day: number, thirst: number) {
      if (!study) return
      study.seek(day, thirst)
      shadow.needsUpdate = dirty = true
    },
    setLight(value: Light) {
      if (value === mode) return
      mode = value
      const sunny = mode === 'Daylight'
      intensity.value = sunny ? 1.28 : mode === 'Night' ? 0.53 : mode === 'Studio' ? 1.14 : 1
      light.color.set(mode === 'Night' ? 0xb9cffd : 0xffefd8)
      light.intensity = sunny ? 4.1 : 3.6 * intensity.value ** 2
      rim.color.set(sunny ? 0xfff1be : 0xd7e9ff)
      rim.intensity = sunny ? 2.45 : 1.35 * intensity.value
      fill.intensity = sunny ? 2.55 : 1.15 * intensity.value ** 2
      specks.material.opacity = sunny ? 0.19 : 0.48
      paintBackdrop = true
      dirty = true
    },
    thumbnail() {
      const img = document.createElement('canvas')
      img.width = img.height = backdrop ? 144 : 240
      const ctx = img.getContext('2d')!
      const saved = [angle, tilt, zoom]
      const previousFocus = focus.clone()
      angle = tilt = 0
      focus.set(0, (isFern ? 0 : 0.14) + (aspect < 0.78 ? height * 0.04 : 0))
      zoom = height * Math.min(1, aspect) / (isFern ? 4.2 : 4.56)
      render(0)
      const size = Math.min(canvas.width, canvas.height)
      ctx.fillStyle = '#0c2524'
      ctx.fillRect(0, 0, img.width, img.height)
      ctx.drawImage(canvas, (canvas.width - size) / 2, (canvas.height - size) / 2, size, size, 0, 0, img.width, img.height)
      ;[angle, tilt, zoom] = saved
      focus.copy(previousFocus)
      if (backdrop) render(previous)
      return img.toDataURL('image/webp', 0.82)
    },
    get triangles() { return season?.shade.triangles ?? renderer.info.render.triangles },
    dispose() {
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener('keydown', keydown)
      canvas.removeEventListener('wheel', wheel)
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('lostpointercapture', up)
      canvas.removeEventListener('dblclick', reset)
      clearPlant()
      veins.dispose()
      shadow.dispose()
      sprite.dispose()
      dust.dispose()
      specks.material.dispose()
      renderer.dispose()
      if (!backdrop) renderer.forceContextLoss()
    },
  }
}
