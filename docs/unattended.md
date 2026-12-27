# A hundred days without tending

Choose **Garden → Living garden → Fast-forward** and press play. Open **Field notes** to pause and inspect the plants. Return with **Today**. The forecast starts from today's population and uses the same daily rules as the saved garden.

## What changes

The [calendar](../src/botany/calendar.ts) counts local dates. The [store](../src/gardenStore.ts) reads the saved garden, simulates missing days and saves the result in one IndexedDB transaction. Reopening on the same date leaves it alone. A clock moved backwards cannot make a plant younger. The app revisits the clock at midnight and when the page becomes visible. No background process runs while it is closed.

The [daily model](../src/botany/world.ts) derives weather and chance events from the garden seed and day. Light depends on canopy cover, neighbours and position. Rain replenishes moisture. Warmth, sunlight, drainage and plant uptake remove it. Decomposing litter returns nutrients. Moisture and nutrient stress slow development and affect plant posture.

Moonveil and Silverfrond compete for four fixed planting sites. Each has an identity, birthday, genome, development history and direct parent IDs. Overlapping Moonveils can exchange pollen, with nearby neighbours more likely to cross. A lone Moonveil can set fewer seeds by itself. A fern releases spores. Dormant seeds and spores mature, compete for vacant sites and eventually expire. The model stores direct ancestry on surviving individuals and seeds. It does not keep a permanent archive of every dead plant.

The tree reaches full size in two weeks and can flower again after rain. Damp soil can bring up more Dewcaps. Purple globe heads open at different times, dry moss changes colour and leaf fragments break down. These neighbours use simpler rules. Only the two founding families have inherited genomes. In the [local revision](meadow-days.webp), the smaller flowers cycle with the garden day. They do not compete for sites. Grass remains scenery. Weather is generated locally and has no connection to real forecasts.

## One clearing

The reference run uses seed 873312. A new garden receives its own seed.

| [Day 1](living-garden.png) | [Day 25](world-25.png) | [Day 57](world-57.png) | [Day 100](world-100.png) | [Day 1095](world-1095.png) |
| --- | --- | --- | --- | --- |
| ![Opening](living-garden.png) | ![Large bloom](world-25.png) | ![Seed capsules](world-57.png) | ![Later generation](world-100.png) | ![Three years](world-1095.png) |

By day 100 this clearing recorded 25 new plants, 24 deaths and 14 pollinations. Its soil held 43 seeds and eight spores. Day 57 shows how the composition changes when several flower heads finish together.

## A hundred clearings

Run `node --experimental-strip-types tests/observe.mjs` to reproduce the study. All gardens start with the same planting and different weather and reproduction seeds. Counts refer to the four competing sites. The tree and surrounding meadow are outside these counts.

| Day | Growing Moonveils | Growing ferns | Gardens with both growing | Gardens retaining both above ground or in soil |
| --- | ---: | ---: | ---: | ---: |
| 100 | 280 | 99 | 98 | 100 |
| 365 | 267 | 96 | 95 | 100 |
| 1,095 | 246 | 91 | 90 | 100 |

Across the first 10,000 daily observations, all four sites were occupied 7,623 times. All four sites were empty 15 times across four gaps. Each gap ended with germination within five days. At least one Moonveil was in its flowering window on 5,550 days. The longest gap without an open Moonveil was 18 days.

Moonveil usually occupies more ground. The sunniest site strongly favours flowers and the shaded site favours ferns. The fixed number of sites limits crowding by design. A surviving seed does not guarantee eventual emergence. The next visual question is whether the smaller changes carry the quieter weeks.

## Checks

The [world tests](../tests/world.test.mjs) compare daily visits with one long absence, scrub forecasts, check ancestry, simulate dry empty beds with and without a reserve and revisit earlier geometry. Desktop Chrome with software WebGL played all 100 days, returned to the original world and opened the saved garden offline after a simulated month away. Reloading again on the same date preserved the exact state. Both earlier IndexedDB layouts have been checked in desktop Chrome. [Phone testing and future world format migrations](engineering.md#protect-existing-gardens) remain open.
