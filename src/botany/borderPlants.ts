import * as T from 'three'
import type { WholePlantName } from './catalogue.ts'
import { onStone } from './border.ts'
import type { Planting } from './gardenStudy.ts'
import { randomSequence } from './genome.ts'
import { ground } from './forestFloor.ts'
import { idleClock } from './growth.ts'
import { stemForm, stemNames } from './organStudies.ts'
import { express, type Programs, type Species } from './program.ts'

// Coordinates on the shared bed. Each plant uses its own full stem timeline
// between emergence and maturity, then holds the gallery's last pose.
type Site = {
  species: Exclude<Species, WholePlantName>, x: number, z: number, scale: number, yaw: number,
  start: number, mature: number,
}

// No. 1 is the reference planting. Each row has space for plants of
// similar habit. Keep the centre clear for Moonveil and the mushrooms.
const rows: readonly (readonly Site[])[] = [
  [
    { species: 'Twining', x: -4.68, z: -.92, scale: .94, yaw: -.45, start: 0, mature: 65 },
    { species: 'Lilac', x: -3.06, z: -1.59, scale: .76, yaw: -.31, start: 3, mature: 51 },
    { species: 'Clematis', x: 2.07, z: -1.75, scale: .8, yaw: -.25, start: 0, mature: 68 },
    { species: 'Rose', x: 4.07, z: -.37, scale: .63, yaw: -.2, start: 7, mature: 71 },
  ],
  [
    { species: 'Woody', x: -2.03, z: -1.92, scale: .65, yaw: -.83, start: 10, mature: 86 },
    { species: 'Grass', x: -1.41, z: -.47, scale: .54, yaw: .31, start: 2, mature: 34 },
    { species: 'Shrub', x: 5.13, z: -1.06, scale: .5, yaw: .8, start: 8, mature: 88 },
    { species: 'Soft', x: 5.32, z: .04, scale: .47, yaw: -.22, start: 5, mature: 39 },
  ],
  [
    { species: 'Delicate', x: -5.17, z: 1.88, scale: .52, yaw: -.2, start: 4, mature: 42 },
    { species: 'Forget-me-not', x: -3.45, z: .42, scale: .47, yaw: .35, start: 1, mature: 44 },
    { species: 'Tulip', x: 1.71, z: .53, scale: .51, yaw: -.56, start: 1, mature: 40 },
    { species: 'Posy', x: 3.73, z: 1.13, scale: .51, yaw: .16, start: 5, mature: 45 },
    { species: 'Dandelion', x: 1.95, z: 1.78, scale: .39, yaw: -.35, start: 3, mature: 66 },
    { species: 'Fern', x: -1.93, z: .56, scale: .46, yaw: .44, start: 6, mature: 56 },
  ],
]

const runner: Site = { species: 'Runner', x: -2.32, z: 2.22, scale: .55, yaw: .12, start: 1, mature: 47 }

export function borderSites({ seed, borderSeed }: Planting): Site[] {
  if (!seed) return [...rows.flat(), runner]
  // Use a separate stream so changing the border cannot change the meadow
  // or the dates of the mushroom flushes.
  const random = randomSequence(borderSeed)
  function place(plant: Site, x: number, z: number) {
    for (let i = 0; i < 8; i++) {
      const px = x + (random() - .5) * .4
      const pz = z + (random() - .5) * .28
      if (!onStone(px, pz)) return { ...plant, x: px, z: pz }
    }
    return { ...plant, x, z }
  }
  const sites = rows.flatMap(row => {
    // Alternate the available slots so every plant moves when stepping
    // to the next garden. Draw without replacement within each half.
    const slots = [row.filter((_, i) => i % 2 === 0), row.filter((_, i) => i % 2 === 1)]
    return row.map((plant, i) => {
      const pool = slots[(seed + i) % 2]
      const [spot] = pool.splice(Math.floor(random() * pool.length), 1)
      // Bring broad flowers in front of the fern beside the old trunk.
      if (spot.species === 'Twining' && plant.species !== 'Twining') return place(plant, -4.56, .23)
      return place(plant, spot.x, spot.z)
    })
  })
  // Both daughter crowns need a continuous strip of soil in front of the rocks.
  sites.push(seed % 2 ? place(runner, 3.64, 2.13) : place(runner, runner.x, 2.13))
  return sites
}

export function plantBorder(veins: T.Texture, light: T.IUniform<number>, programs: Programs, plot: Planting) {
  const group = new T.Group()
  group.name = 'Border plants'
  const plants = borderSites(plot).map(({ species, x, z, scale, yaw, start, mature }) => {
    const clock = idleClock(true)
    const form = stemForm(stemNames.indexOf(species))
    const plant = form.grow(veins, light, clock, express(species, programs[species]))
    // Preserve each builder's own pivot. The gallery soil sits at y = -1.72.
    const site = new T.Group()
    site.name = species
    site.position.set(x, ground(x, z) - .045, z)
    site.rotation.y = yaw
    site.scale.setScalar(scale)
    plant.position.y += 1.72
    site.add(plant)
    group.add(site)
    let previous = -1
    return (day: number) => {
      site.visible = day > start
      if (!site.visible) return
      const age = Math.min(1, (day - start) / (mature - start))
      if (age === previous) return
      clock.seek(age, 0)
      previous = age
    }
  })
  return { group, seek: (day: number) => plants.forEach(seek => seek(day)) }
}
