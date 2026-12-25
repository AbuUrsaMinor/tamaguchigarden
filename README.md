# Tamaguchi Garden

Grow a private garden on your phone or explore [Moonveil and Silverfrond together](docs/founders.png) in a pocket botanical laboratory built with React, TypeScript, Vite and Three.js with WebGL 2.

[Open the living garden](https://abuursaminor.github.io/tamaguchigarden/?living) · [Visit the laboratory](https://abuursaminor.github.io/tamaguchigarden/)

**Continuing development?** Start with the [session handoff](docs/handoff.md) for the latest decisions, visual references and open questions. See the [project plan](docs/plan.md) for milestones and the [engineering guide](docs/engineering.md) for testing, storage and publishing.

## Open your living garden

Choose **Garden → Living garden** or open `?living`. The [first day](docs/living-garden.png) starts a private clearing on this device. **Field notes** shows today's weather, soil moisture, plants, generations, parents and dormant seeds and spores. The first visit on each new local date catches up with every missed day. Keep using the same browser and site address. Clearing site data removes the garden.

Choose **Fast-forward** or open `?simulate` to try a copy of the garden. Play 100 days, one year or three years, including today. The longer runs display every fifth or fourteenth day while simulating each intervening day. Drag the slider, use the arrow keys or jump to the end with End. **Today** returns to the saved clearing. The forecast never overwrites it.

Moonveil and Silverfrond compete for four planting sites. Their descendants inherit traits and can return from seeds and spores in the soil. The tree, mushroom flushes and purple flower heads follow simpler growth rules. See [the unattended garden study](docs/unattended.md) for scope, examples and results.

## Try fourteen mornings

Choose **Garden → 14 mornings** or open the app with `?mornings`. Start on the [first morning](docs/first-morning.png). Use the gold arrow to advance one day. Look around before tapping **What changed?** for a hint. Drag the slider or use the arrow keys to compare any pair of mornings. Home and End take you to the first and last mornings. The arrow keys also work with the controls hidden.

The study keeps the light and viewpoint steady between mornings. You can still drag or zoom to inspect something. **Garden** returns to the ordinary clearing. This is a repeatable preview with a fixed starting population. It leaves your collection intact and starts again on morning one each time you enter. See [the full sequence](docs/mornings.png) after trying it.

## Visit the first clearing

Choose **Garden** at the top or append `?garden` to the app URL. Moonveil and Silverfrond share [a sunny clearing](docs/daylight.png). Tap the sprout at the bottom right to see [the same clearing with a bud](docs/daylight-bud.png). Tap the flower to open it again.

**Daylight** is the starting light in the Garden. Use the lighting button to compare [Forest](docs/meadow-forest.png), Night and Studio. The laboratory starts in Forest. Each view keeps its own light setting during the session.

Tap **Velvetmoss** to compare [Tufts](docs/velvetmoss-Tufts.png), [Carpet](docs/velvetmoss-Carpet.png) and [Cushions](docs/velvetmoss-Cushions.png) on the same rock. **Garden** returns to the clearing. Inspect [Whispergrass](docs/whispergrass.png) and [Dewcap](docs/daylight-dewcap.png) the same way. Drag to peek around the plants and pinch or scroll to zoom.

The clearing is a composition study with two flower stages. It always uses the founders. Time stands still between visits, and the meadow flowers, moss, grass and mushrooms have no breeding controls yet. **Laboratory** returns to your current specimen.

## Try the botanical laboratory

Tap the specimen name to switch families or **View founders together**. Each family remembers its most recent specimen. Drag to rotate, pinch or scroll to zoom, and double-click to reset the camera. The sun changes the lighting. Use the corner frame button to hide the controls.

The **Gallery** grid shows 16 siblings from the selected family's founder. Use the arrows to change batches. Each family, batch and number identifies a repeatable specimen in this version. Select one to inspect it in 3D. Bookmark it, then choose **Mutate**. Open **Collection** to cross your current plant with a saved member of the same family or reopen one. Saved specimens stay in local browser storage on that origin. Undo history lasts for the session. Use **Open original** in the collection to return to the current family's founder.

## Growth study

Select one specimen and tap **Grow**. Watch 72 illustrative days in about 24 seconds, pause, drag the age slider or jump to a named stage. **Dry out** and **Water** change posture even while paused. Watering cannot undo ageing. Close the study to return to the original specimen. The preview has no effect on saved plants and time does not advance between visits.

Try **Traits → Flowers → 4** on Moonveil and compare days 43 and 63. Watch how the lateral buds lag behind the top flower. Then follow Silverfrond from **Curl** to **Bronze**. The first fronds to grow are the first to age. The [design notes](docs/speculative-botany.md) explain how these poses relate to reproduction, decay and inheritance in the living garden.

## Silverfrond

The [lace fern](docs/silverfrond.png) has twice-divided fronds and a curled young frond called a fiddlehead. Choose **Grow → Follow curl** to [watch one frond unroll](docs/silverfrond-unrolling.webp). Scrub between days 0 and 48 to trace a leaflet around the roll. Use **Whole fern** to see its neighbours again at the same age. Try **Traits → Young frond opening** to unroll the centre by hand. Switch **Subdivision** between broad, feathered and lace. See [the first batch](docs/silverfrond-gallery.png) and [the saved reference genomes](docs/founders.json).

## Moonveil

The [mutation comparison](docs/moonveil-family.png) shows the original in the upper left and five of its descendants. Each mutation changes the flower arrangement or petal structure as well as the foliage. Crosses inherit groups of traits from each parent.

Zoom towards a leaf to see its veins and the short stalk that joins it to the stem. The **Translucency** slider controls backlighting. Values above 75 also make petals partly see-through.

Turn the flower to see the shadows move across the petals and leaves. A single directional light casts soft shadows. The renderer reuses its shadow map during idle motion and zoom. Compare [the earlier lighting](docs/moonveil-before-shadows.png) with [forest light](docs/moonveil.png) and [night light](docs/moonveil-night.png).

## Development

```sh
npm ci
npm run dev
```

Run the tests with Node 22.20 or newer using `node --experimental-strip-types --test tests/genome.test.mjs tests/growth.test.mjs tests/forestFloor.test.mjs tests/mornings.test.mjs tests/world.test.mjs`. To observe 100 repeatable gardens, run `node --experimental-strip-types tests/observe.mjs`. For offline testing, run `npm run build` then `npm run preview`, open the preview once and reload with the browser offline.

## Build and deploy

```sh
npm run build
npm run deploy
```

The Vite base path is configured for the GitHub Pages project site at `/tamaguchigarden/`. Pushing to `main` updates the source and documentation. [Publishing the app](docs/engineering.md#publish-and-verify) updates `gh-pages`. The deploy command runs the build automatically.
