import type { GardenHour, GardenLight } from './gardenHour'
import { randomSequence } from '../botany/genome'

export const lighting = ['Daylight', 'Forest', 'Night', 'Studio'] as const
export type Light = typeof lighting[number]

// Paint the distant, out-of-focus canopy once per viewpoint size or light change.
export function atmosphere(canvas: HTMLCanvasElement, light: Light, aspect: number, hour?: GardenHour, dawn = false) {
  const rand = randomSequence(223)
  const h = Math.round(Math.min(1200, 2048 / aspect))
  const w = Math.round(h * aspect)
  canvas.width = w
  canvas.height = h
  const c = canvas.getContext('2d')!
  if (light === 'Daylight') return daylight(c, w, h, hour, dawn)
  const night = light === 'Night'
  const studio = light === 'Studio'
  c.fillStyle = studio ? '#292834' : night ? '#03081c' : '#031614'
  c.fillRect(0, 0, w, h)

  function halo(x: number, y: number, radius: number, color: string) {
    const grad = c.createRadialGradient(x, y, 0, x, y, radius)
    grad.addColorStop(0, color)
    grad.addColorStop(1, 'transparent')
    c.fillStyle = grad
    c.fillRect(x - radius, y - radius, radius * 2, radius * 2)
  }
  if (studio) {
    halo(w * 0.45, h * 0.32, h * 0.86, '#a3999b')
    return
  }
  halo(w * 0.35, h * 0.05, h * 0.91, night ? '#203664' : '#43897a')
  halo(w * 0.25, 0, h * 0.48, night ? '#404375' : '#b4c595')
  halo(w * 0.85, h * 0.68, h * 0.56, night ? '#251942' : '#0b6059')
  c.filter = 'blur(16px)'
  for (let i = 0; i < 80; i++) {
    const x = rand() * w
    c.strokeStyle = i % 3 ? '#00111255' : '#01142333'
    c.lineWidth = h * rand() * 0.08
    c.beginPath()
    c.moveTo(x, h * 1.1)
    c.quadraticCurveTo(x + h * 0.14, h * 0.4, x + (x - w * 0.34) * 0.65, -h * 0.15)
    c.stroke()
  }
  c.filter = 'none'
  c.globalCompositeOperation = 'lighter'
  for (let i = 0; i < 18; i++) {
    const x = (0.17 + rand() * 0.24) * w
    const width = h * (0.01 + rand() * 0.10)
    const grad = c.createLinearGradient(x, 0, x + width, -width * 0.39)
    grad.addColorStop(0, 'transparent')
    grad.addColorStop(0.5, night ? '#666dff05' : '#dbffcf09')
    grad.addColorStop(1, 'transparent')
    c.fillStyle = grad
    c.fillRect(0, 0, w, h)
  }
  for (let i = 0; i < 235; i++) {
    const x = rand() * w, y = Math.pow(rand(), 1.5) * h
    const radius = h * (0.003 + rand() ** 3 * 0.06)
    const grad = c.createRadialGradient(x, y, 0, x, y, radius)
    const color = night ? '#9a99ff' : rand() < 0.3 ? '#ffdb81' : '#8df9c1'
    const opacity = 0.025 + rand() ** 3 * 0.21
    c.globalAlpha = opacity
    grad.addColorStop(0, color)
    grad.addColorStop(rand() * 0.84, color + 'c0')
    grad.addColorStop(1, 'transparent')
    c.fillStyle = grad
    c.fillRect(x - radius, y - radius, radius * 2, radius * 2)
  }
  c.globalAlpha = 1
  c.globalCompositeOperation = 'source-over'

  // Curved fern fronds, including a few suspended from above the window.
  for (let i = 0; i < 31; i++) {
    const top = i < 7
    const side = i % 2 ? 1 : -1
    const reach = h * (0.18 + rand() * 0.53)
    c.save()
    c.translate(i < 18 ? (side > 0 ? 0 : w) : rand() * w,
      top ? -0.07 * h : (i < 18 ? 0.5 + rand() * 0.6 : 1.07) * h)
    c.scale(side * reach, (top ? -1 : 1) * reach)
    c.rotate(rand() - 0.65)
    const shade = i < 13 ? '#011715a0' : i < 23 ? '#062421ca' : '#011513'
    c.fillStyle = c.strokeStyle = night ? '#020818cf' : shade
    c.filter = 'blur(' + (i < 13 ? 9 : 3) + 'px)'
    c.lineWidth = 0.009
    c.beginPath()
    c.moveTo(0, 0)
    c.quadraticCurveTo(0.25, -0.7, 0.86, -0.7)
    c.stroke()
    for (let j = 0; j < 19; j++) {
      const t = j / 19
      const x = 0.5 * t + 0.36 * t * t, y = -1.4 * t + 0.7 * t * t
      for (const dir of [-1, 1]) {
        c.save()
        c.translate(x, y)
        c.rotate((t - 1) * 1.2 + dir * 0.97)
        const size = (1 - t ** 2) * (0.17 + rand() * 0.11)
        c.scale(size, size)
        c.beginPath()
        c.moveTo(0, 0)
        c.bezierCurveTo(0.3, -0.27, 0.7, -0.12, 1, 0.2)
        c.quadraticCurveTo(0.38, 0.04, 0, 0)
        c.fill()
        c.restore()
      }
    }
    c.restore()
  }
  const shade = c.createRadialGradient(w / 2, h * 0.43, 0, w / 2, h * 0.43, Math.hypot(w, h) * 0.55)
  shade.addColorStop(0.25, 'transparent')
  shade.addColorStop(1, '#00060ab0')
  c.fillStyle = shade
  c.fillRect(0, 0, w, h)
}

// Paint distant trees and the next bank of flowers on separate focal planes.
// Blur each whole layer once, keeping the near plants crisp in WebGL.
function daylight(c: CanvasRenderingContext2D, w: number, h: number, hour?: GardenHour, dawn = false) {
  const border = !!hour
  const blue = hour === 'Blue hour', gold = hour === 'Golden hour'
  const rand = randomSequence(312)
  const sky = c.createLinearGradient(0, 0, 0, h)
  const skyColours = blue ? ['#17264b', '#788cbe', '#f29e96', '#244769', '#071828']
    : gold ? ['#a4a4b9', '#ffce8f', '#e29553', '#51342b', '#231820']
    : ['#bedfe7', '#fff3ce', '#b7c779', '#375e42', '#132d24']
  const stops = [0, 0.2, 0.41, 0.62, 1]
  skyColours.forEach((colour, i) => sky.addColorStop(stops[i], colour))
  c.fillStyle = sky
  c.fillRect(0, 0, w, h)
  const plane = document.createElement('canvas')
  plane.width = w
  plane.height = h
  const p = plane.getContext('2d')!
  function blend(blur: number) {
    c.filter = 'blur(' + Math.round(blur * h) + 'px)'
    c.drawImage(plane, -0.04*w, -0.04*h, 1.08*w, 1.08*h)
    c.filter = 'none'
    p.clearRect(0, 0, w, h)
  }
  function spot(x: number, y: number, radius: number, colour: string) {
    p.fillStyle = colour
    p.beginPath()
    p.arc(x, y, radius, 0, 2 * Math.PI)
    p.fill()
  }
  const shade = blue ? ['#071729', '#112947', '#1d3657', '#29446d', '#445586']
    : gold ? ['#14282c', '#34372e', '#66502f', '#986338', '#bf7d40']
    : ['#173d31', '#28533b', '#528044', '#83a44e', '#abc267']
  const clearing = border ? 0.57 : 0.39
  const glade = (x: number) => Math.exp(-(((x / w - clearing) * 3.9) ** 2))
  for (let i = 0; i < 420; i++) {
    const x = rand()*w, y = (0.12 + glade(x)*0.18 + rand()*0.48)*h
    spot(x, y, (0.02 + rand()*0.086)*h, shade[Math.floor(rand()*5)])
  }
  blend(0.017)
  const gleam = blue ? '#a4b5fc36' : gold ? '#ffe4ae7a' : '#ffffd681'
  for (let i = 0; i < 640; i++) {
    const x = rand()*w, y = rand()*h*0.49
    const light = glade(x) + 0.32 - y/h
    if (rand() < light * 0.61) continue
    const colour = rand() < light ? gleam : shade[Math.floor(rand()*5)] + '94'
    spot(x, y, (0.003 + rand()**2*0.04)*h, colour)
  }
  blend(0.0045)
  const petals = blue ? ['#a27d65', '#aeccff', '#7c497f', '#5a70c5', '#865684', '#957684']
    : gold ? ['#ff9b37', '#ffe6ad', '#bb4c53', '#a8839c', '#ee7050', '#f8ae43']
    : ['#f6b34c', '#fffadc', '#be5181', '#a8acfa', '#f6958e', '#ebd077']
  for (let layer = 0; layer < 2; layer++) {
    for (let i = 0; i < 78; i++) {
      const x = rand()*w, y = h*(0.195 + layer*0.12 + glade(x)*0.063 + rand()*0.22)
      const colour = petals[Math.floor(rand()*petals.length)]
      for (let j = 0; j < 6; j++) {
        const u = x + (rand()-0.5)*h*0.12, v = y + (rand()-0.5)*h*0.1
        p.strokeStyle = shade[Math.floor(rand()*5)]
        p.lineWidth = h * (0.002 + 0.009 * rand())
        p.beginPath()
        p.moveTo(u, v)
        p.lineTo(u + (rand()-0.5)*h*0.15, v + h*0.28)
        p.stroke()
        if (i%3 === 0) spot(u, v, h*(0.004 + rand()*0.014), colour)
      }
    }
    blend(layer ? 0.004 : 0.007)
  }
  for (let i = 0; i < 96; i++) {
    const x = rand()*w, y = rand()*h*0.42
    spot(x, y, h*(0.003 + rand()**2*0.022), rand() < 0.5 ? (blue ? '#99b1ee26' : '#fff7b73d') : (blue ? '#f5bcce38' : '#f1ffe85d'))
  }
  blend(0.002)
  if (blue) {
    // A band of residual colour at the horizon, below the cool canopy.
    const afterglow = c.createLinearGradient(0, .13*h, 0, .41*h)
    afterglow.addColorStop(0, '#fc897200')
    afterglow.addColorStop(.58, '#fc897230')
    afterglow.addColorStop(1, '#fc897200')
    c.fillStyle = afterglow
    c.fillRect(0, 0, w, h)
  }
  const sunX = w * (gold && dawn ? 0.37 : gold || blue ? 0.67 : border ? 0.58 : 0.33)
  const sunY = h * (blue ? 0.32 : gold ? 0.235 : 0.13)
  const sun = c.createRadialGradient(sunX, sunY, 0, sunX, sunY, h*0.54)
  sun.addColorStop(0, blue ? '#efa1bd52' : gold ? '#ffedafdf' : '#fff7cf72')
  if (gold) sun.addColorStop(0.26, '#ff962d75')
  sun.addColorStop(1, blue ? '#7271bf00' : gold ? '#fd782300' : '#fff7cf00')
  c.fillStyle = sun
  c.fillRect(0, 0, w, h)
  if (border) {
    const canopy = c.createLinearGradient(0, 0, w*0.55, 0)
    canopy.addColorStop(0, blue ? '#050f2ade' : '#062926da')
    canopy.addColorStop(0.45, blue ? '#0c1643aa' : '#133b34a3')
    canopy.addColorStop(1, '#133b3400')
    c.fillStyle = canopy
    c.fillRect(0, 0, w, h)
  }
}

// Cache each distant painting at the current aspect. Scrubbing the clock
// only composites the two neighbouring skies, never repaints the trees.
export function gardenCanopy() {
  const paintings = new Map<string, HTMLCanvasElement>()
  let aspect = 0
  function painting(hour: GardenHour, dawn: boolean) {
    const key = dawn && hour === 'Golden hour' ? 'Dawn' : hour
    let image = paintings.get(key)
    if (!image) {
      image = document.createElement('canvas')
      atmosphere(image, 'Daylight', aspect, hour, dawn)
      paintings.set(key, image)
    }
    return image
  }
  return (canvas: HTMLCanvasElement, ratio: number, light: GardenLight) => {
    if (aspect !== ratio) {
      paintings.clear()
      aspect = ratio
    }
    const { from, to, t, night, conditions, noon } = light
    const base = painting(from, light.dawn)
    const { width, height } = base
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
    }
    const ctx = canvas.getContext('2d')!
    ctx.drawImage(base, 0, 0)
    if (t && from !== to) {
      ctx.globalAlpha = t
      ctx.drawImage(painting(to, light.dawn), 0, 0)
    }
    const cloud = Math.max(0, conditions.x), heat = Math.max(0, -conditions.x)
    ctx.globalAlpha = .14*noon + .26*heat
    ctx.fillStyle = '#ffde90'
    ctx.fillRect(0, 0, width, height)
    ctx.globalAlpha = .58*cloud
    ctx.fillStyle = '#82949d'
    ctx.fillRect(0, 0, width, height)
    ctx.globalAlpha = .49*conditions.z
    ctx.fillStyle = '#314e66'
    ctx.fillRect(0, 0, width, height)
    ctx.globalAlpha = night*.79
    ctx.fillStyle = '#020b21'
    ctx.fillRect(0, 0, width, height)
    ctx.globalAlpha = 1
  }
}
