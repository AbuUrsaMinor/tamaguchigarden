import * as T from 'three'

export const weatherTypes = ['Clear', 'Overcast', 'Rain', 'Fog', 'Dew', 'Scorcher'] as const
export type Weather = typeof weatherTypes[number]
export type GardenSky = { hour: number, weather: Weather }
export const morning: GardenSky = { hour: 8, weather: 'Clear' }

export function dialHour(x: number, y: number) {
  return (Math.round(Math.atan2(x, -y) * 12 / Math.PI) + 24) % 24
}

export const daylight = {
  Morning: {
    position: [-5.3, 8.2, 4.2], sun: 0xffefd8, strength: 4.1, shadow: 0.88,
    rim: 0xfff1be, rimStrength: 2.45, sky: 0xf8ffff, fill: 2.55, bounce: 0x92beab,
    exposure: 1.28, tissue: [1, 1, 1],
    haze: [.62, .76, .73, .022], shafts: [1, .95, .72, .29],
  },
  'Golden hour': {
    position: [9.3, 4.2, -.65], sun: 0xffbe70, strength: 6.1, shadow: 0.93,
    rim: 0xffad59, rimStrength: 2.6, sky: 0xffe6f4, fill: 1.57, bounce: 0xb49987,
    exposure: 1.13, tissue: [1.32, .91, .61],
    haze: [.88, .53, .42, .032], shafts: [1, .72, .31, .39],
  },
  'Blue hour': {
    // Broad skylight after sunset. Keep a little light along upward edges.
    position: [2.4, 9.5, 2.8], sun: 0xadcaff, strength: 1.36, shadow: 0.2,
    rim: 0x9ac4ff, rimStrength: 1.82, sky: 0x92b5ff, fill: 1.58, bounce: 0x5c709c,
    exposure: .9, tissue: [.8, .94, 1.21],
    haze: [.42, .53, .88, .068], shafts: [0, 0, 0, 0],
  },
} as const

export type GardenHour = keyof typeof daylight

// The canopy paintings are shared by neighbouring hours. Dawn lights the
// opposite side of the planting from sunset. Night retains a little sky fill.
const stops = [
  { hour: 0, sky: 'Blue hour', position: [-3, 8, 2], night: 1 },
  { hour: 5, sky: 'Blue hour', position: [-7, 5, 1], night: 0 },
  { hour: 6, sky: 'Golden hour', position: [-9.3, 4.2, -.65], night: 0 },
  { hour: 8, sky: 'Morning', position: daylight.Morning.position, night: 0 },
  { hour: 12, sky: 'Morning', position: [0, 10, 3], night: 0 },
  { hour: 18, sky: 'Golden hour', position: daylight['Golden hour'].position, night: 0 },
  { hour: 20, sky: 'Blue hour', position: daylight['Blue hour'].position, night: 0 },
  { hour: 24, sky: 'Blue hour', position: [-3, 8, 2], night: 1 },
] as const

export function sunlight(hour: number) {
  const time = ((hour % 24) + 24) % 24
  const i = stops.findIndex(key => key.hour > time)
  const a = stops[i - 1], b = stops[i]
  const t = (time - a.hour) / (b.hour - a.hour)
  const mix = (start: number, end: number) => T.MathUtils.lerp(start, end, t)
  return {
    from: a.sky, to: b.sky, t, night: mix(a.night, b.night),
    position: new T.Vector3(...a.position).lerp(new T.Vector3(...b.position), t),
    dawn: time < 12,
    noon: Math.max(0, 1 - Math.abs(time - 12) / 4),
  }
}

// Cloud cover, fog, rain and dew. Negative cloud cover is hard, hot sun.
const weather = {
  Clear: [0, 0, 0, 0], Overcast: [.94, 0, 0, 0], Rain: [1, .2, 1, .32],
  Fog: [.73, 1, 0, 0], Dew: [.06, .095, 0, 1], Scorcher: [-1, 0, 0, 0],
} as const

export function gardenClimate() {
  let hour = morning.hour
  const conditions = new T.Vector4(0, 0, 0, 0)
  const start = conditions.clone(), end = conditions.clone()
  let startHour = hour, endHour = hour, since = 0, duration = 0
  let moving = false, initial = true
  return {
    get moving() { return moving },
    set(next: GardenSky, now: number, reduced: boolean) {
      // Retarget from the last displayed frame, crossing midnight by the short route.
      startHour = (hour + 24) % 24
      const distance = (next.hour - startHour + 36) % 24 - 12
      endHour = startHour + distance
      start.copy(conditions)
      end.fromArray(weather[next.weather])
      // Follow a drag closely, but allow a longer fade for a big jump or a cloud passing.
      duration = start.equals(end) ? Math.min(850, 150 + 75*Math.abs(distance)) : 800
      since = now
      moving = !initial && !reduced
      initial = false
    },
    sample(now: number, reduced: boolean) {
      const progress = moving && !reduced ? T.MathUtils.clamp((now - since) / duration, 0, 1) : 1
      const t = 1 - (1 - progress)**2
      moving = t < 1
      hour = T.MathUtils.lerp(startHour, endHour, t)
      conditions.lerpVectors(start, end, t)
      return { ...sunlight(hour), conditions }
    },
  }
}

export type GardenLight = ReturnType<typeof sunlight> & { conditions: T.Vector4 }

export function lightGarden(state: GardenLight, sun: T.DirectionalLight, rim: T.DirectionalLight,
  sky: T.HemisphereLight, tissue: T.Vector3) {
  const { from, to, t, night, noon, conditions } = state
  const a = daylight[from], b = daylight[to]
  const cloud = Math.max(0, conditions.x), heat = Math.max(0, -conditions.x)
  const mix = (x: number, y: number) => T.MathUtils.lerp(x, y, t)
  const colour = (left: number, right: number) => new T.Color(left).lerp(new T.Color(right), t)
  if (!sun.position.equals(state.position)) sun.shadow.needsUpdate = true
  sun.position.copy(state.position)
  sun.color.copy(colour(a.sun, b.sun)).lerp(new T.Color(0xffe6ad), heat * .6)
  sun.intensity = mix(a.strength, b.strength) * (1 - .9*cloud + .5*heat + .25*noon) * (1 - .58*night)
  sun.shadow.intensity = mix(a.shadow, b.shadow) * (1 - .93*cloud)
  rim.color.copy(colour(a.rim, b.rim))
  rim.intensity = mix(a.rimStrength, b.rimStrength) * (1 - .8*cloud) * (1 - .53*night)
  sky.color.copy(colour(a.sky, b.sky)).lerp(new T.Color(0xc0d4e4), cloud * .55)
  sky.groundColor.copy(colour(a.bounce, b.bounce))
  sky.intensity = mix(a.fill, b.fill) * (1 + .26*cloud - .16*heat) * (1 - .7*night)
  tissue.fromArray(a.tissue).lerp(new T.Vector3(...b.tissue), t)
  tissue.multiply(new T.Vector3(1 + .18*heat - .16*cloud, 1 - .07*cloud, 1 + .12*cloud - .28*heat))
  return mix(a.exposure, b.exposure) * (1 - .42*night - .17*cloud + .1*heat + .08*noon)
}
