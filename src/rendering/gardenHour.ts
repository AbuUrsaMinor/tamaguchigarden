import type * as T from 'three'

// The lab can hold a plant at the same age while the light changes.
export const hours = ['Morning', 'Golden hour', 'Blue hour'] as const
export type GardenHour = typeof hours[number]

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

export function lightGarden(hour: GardenHour, sun: T.DirectionalLight, rim: T.DirectionalLight, sky: T.HemisphereLight) {
  const profile = daylight[hour]
  sun.position.fromArray(profile.position)
  sun.color.set(profile.sun)
  sun.intensity = profile.strength
  sun.shadow.intensity = profile.shadow
  sun.shadow.needsUpdate = true
  rim.color.set(profile.rim)
  rim.intensity = profile.rimStrength
  sky.color.set(profile.sky)
  sky.groundColor.set(profile.bounce)
  sky.intensity = profile.fill
}
