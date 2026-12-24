// Repeatable unattended runs. Count only the four sites where genomes compete.
import { advance, startWorld, inBloom } from '../src/botany/world.ts'

const days = { empty: 0, full: 0, blooming: 0, stressed: 0, longestWithoutBloom: 0, longestEmpty: 0, recoveries: 0 }
const milestones = [100, 365, 1095].map(day => ({
  day, flowers: 0, ferns: 0, empty: 0, bothGrowing: 0, bothViable: 0, births: 0, deaths: 0, pollinations: 0,
}))
const plants = w => w.beds.flatMap(b => b.plant ? [b.plant] : [])
const both = population => new Set(population.map(p => p.genome.family)).size === 2

for (let i = 1; i <= 100; i++) {
  let world = startWorld(Math.imul(2654435761, i) >>> 0)
  let gap = 0, empty = 0
  for (let day = 1; day <= 100; day++) {
    if (day > 1) world = advance(world, 1)
    const occupants = plants(world)
    if (!occupants.length) {
      days.empty++
      days.longestEmpty = Math.max(days.longestEmpty, ++empty)
    } else if (empty > 0) {
      days.recoveries++
      empty = 0
    }
    if (occupants.length === world.beds.length) days.full++
    if (occupants.some(p => p.stress > 0.5)) days.stressed++
    if (occupants.some(inBloom)) {
      days.blooming++
      gap = 0
    } else days.longestWithoutBloom = Math.max(days.longestWithoutBloom, ++gap)
  }
  for (const row of milestones) {
    world = advance(world, row.day - world.day)
    const occupants = plants(world)
    row.flowers += occupants.filter(p => p.genome.family === 'Moonveil').length
    row.ferns += occupants.filter(p => p.genome.family === 'Silverfrond').length
    if (!occupants.length) row.empty++
    if (both(occupants)) row.bothGrowing++
    if (both([...occupants, ...world.bank])) row.bothViable++
    row.births += world.totals.births
    row.deaths += world.totals.deaths
    row.pollinations += world.totals.crosses
  }
}
console.log('First 100 days across 100 gardens', days)
console.table(milestones)
