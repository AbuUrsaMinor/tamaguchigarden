# Tamaguchi Garden

The laboratory opens with two choices. **Plants** lets you study one specimen. **Garden** shows how plants grow together. Experiments stay in memory and leave your living garden untouched.

The published links below open the earlier build.

[Open the living garden](https://abuursaminor.github.io/tamaguchigarden/?living) · [Visit the laboratory](https://abuursaminor.github.io/tamaguchigarden/)

**Continuing development?** Start with the [session handoff](docs/handoff.md) for the latest decisions, visual references and open questions. See the [project plan](docs/plan.md) for milestones and the [engineering guide](docs/engineering.md) for testing, storage and publishing.

## Plants

Choose one of the [nine portraits](docs/lab-plants.png) to play its growth study. Tap a stage, pause and drag the slider, rotate the plant or zoom in. The arrows move to the previous or next plant. **Plants** returns to the portraits. The four corners hide the controls.

The gallery, laboratory and garden share the reviewed plant movements. Try these stages in the gallery.

- **Moonveil** (`?gallery=moonveil`) starts with a hooked shoot. Pause at **Stem** and drag down to look along the stem. Each new pair of leaves turns a quarter turn from the last. The bud appears above the leafy shoot.
- **Silverfrond** (`?gallery=silverfrond`) starts in a tight coil. Choose **Follow curl** to see a single frond unroll. Return to **Whole fern** to see its neighbours open in sequence.
- **Daisies** (`?gallery=daisies`) form a rosette before the stalk rises. Compare **Bud** and **Opening** with **Purple globe** (`?gallery=globe`), whose sheath parts as the individual flowers spread.
- **Sapling** (`?gallery=sapling`) carries folded leaves at its growing tips. Compare the [first leaves](docs/sapling-leaves.png), [forks](docs/sapling-branches.png) and [blossoms](docs/sapling-blossom.png).
- **Dewcap** (`?gallery=dewcap`) starts with [closed bells](docs/dewcap-bells.png). Watch the rims lift and the [gills appear](docs/dewcap-gills.png).
- **Velvetmoss** (`?gallery=velvetmoss`) spreads across the rock in patches. Compare Tufts, Cushions and Carpet at the same age.
- **Whispergrass** (`?gallery=whispergrass`) adds blades one at a time. Seed heads follow the curved stalks.
- **Rosette** (`?gallery=rosette`) unfolds from the centre. Look down at the plant to see where each leaf starts.

Choose **Leaf study** below the portraits or open `?gallery=leaf` locally. Use the arrows or tap the leaf name to choose among [twelve leaf styles](docs/leaf-laboratory.md#local-review). Pause at **Unfold** or **Mature** to compare them at one age. Try **Silhouette** to see the outline.

- Open `?gallery=leaf&leaf=clover` and choose **Shape → Side veins**. Try **Crescent** to change the pale bands. The [twelve surface studies](docs/leaf-laboratory.md#surface-study) also have controls for mottling and sheen. Try **Fan veins** on ginkgo and **Strands** on grass or succulent. [Compare the last four studies](docs/leaf-laboratory.md#fern-grass-monstera-and-succulent).
- Start with `?gallery=leaf&leaf=maple`. Compare the veins on maple, holly and ginkgo.
- Switch between clover, walnut and fern to follow their separate leaflets. Rewind the fern to see its coil.
- Open `?gallery=leaf&leaf=grass`. Try **Shape → Fold**. Compare the grass tip with the opening Monstera, then turn the succulent sideways to inspect its thickness.
- Try **Lilac → Shape → Willow teeth** and rewind. The edge changes while the stalk and fold stay in place. The reset arrow restores the current leaf. Leaving the study clears the edits.

Choose **Moonveil** in the leaf study or **Plant editor → Gallery → Compare Moonveil leaf growth** for the [original comparison](docs/leaf-study.webp). The upper leaf scales up. The lower leaf extends its central vein and opens from the base toward the tip. Pause at **Unfold** and drag the slider to compare them.

Switch between two Moonveils, three fern forms, four daisy colours and three moss habits at the same age. The Garden study shares these movements. In the persistent garden, moss, grass and rosettes retain their earlier daily behaviour. The study clock is separate from the local calendar. Opening the gallery pauses forecast playback and keeps your place.

## Plant DNA

Open a plant and tap **DNA**. During playback this pauses at its portrait age. Pause first to work at another stage. You can scrub the timeline with the panel open.

- **Mutate** produces a new generation. Tap **Undo** and mutate again in the same panel to try a sibling.
- **Fractal +** repeats the current shape at a smaller scale. Try it twice on [Sapling](docs/dna-sapling.png) and compare [one extra fork](docs/dna-forks.png) with [two](docs/dna-forks-twice.png).
- **Graft** copies instructions from the selected plant, including its current edits. **Pattern** transfers relative density, opening pace and shape. **Shape** carries its outline and any smaller copies. **Edge only** replaces the outer contour rule. **Side branch** puts the donor shape beneath the host shape. Each plant interprets that pattern in its own anatomy.
- **Reset** returns this species to its founder. **Done** brings back playback. Experiments follow the species across variants and numbered gardens until you reload or leave the laboratory for the separate plant editor. The portrait grid always shows founders.

**Try Moonveil.** Tap **Mutate** once. Choose **Silverfrond → Foliage → Graft** to change the leaves while keeping the new blossoms. Compare [the mutation](docs/moonveil-mutation.png) with [the foliage graft](docs/moonveil-foliage.png). Jump to **Stem** to see how the plant grows before the flowers appear. **Reset** and try **Fractal +** twice to grow [seven blooms](docs/moonveil-forks.png).

Moonveil shows the number of main stem leaves, blooms and petals per ring. The other studies show organ count and relative breadth × reach. Depth counts nested shapes. See [the comparison and growth rules](docs/speculative-botany.md#growth-programs-in-the-laboratory).

## Garden

Choose **Garden** or open `?garden` locally. Watch 120 illustrative days in about two minutes. The [mossy clearing](docs/lab-soil.png) fills with shoots, the [first Moonveil flowers](docs/lab-bloom.png), and a later plant opens under the [blossoming tree](docs/lab-blossom.png). This is a staged growth study with its own clock.

- Pause or drag the slider to inspect any age. Tap **Soil**, **Shoots**, **Bloom**, **Seeds** or **Blossom** to jump. Rewind returns to day zero. Tap **1×** to cycle through 2×, 4× and ½×.
- Use the arrows around **No. 1** to change the planting. Pause first to compare two gardens at the same age. Returning to a number reproduces its plants.
- Visit **Plants** to inspect a species. Return to **Garden** to find the same planting paused on the same day.

## Plant editor

Open **Plant editor** under the portraits or use `?edit`. **Plants** returns to the grid.

Tap the specimen name to switch families, **View founders together** or open a plant under **Previously saved** if you have specimens from an earlier version. Drag to rotate, pinch or scroll to zoom, and double-click to reset the camera. Use **Lighting** to change the light and the corner frame button to hide the controls.

In the editor, **Gallery → Siblings** shows 16 siblings from the selected family's founder. Use the arrows to change batches. Each family, batch and number identifies a repeatable specimen in this version. Select one to inspect in 3D, try **Mutate** or edit **Traits**. Use **Undo** to step back or **Traits → Restore original** to return to the founder.

Edits last until you reload or close the page. The lab leaves previously saved plants untouched.

## Growth study

Select one specimen and tap **Grow**. Watch 72 illustrative days in about 36 seconds for Moonveil or 24 for Silverfrond, pause, drag the age slider or jump to a named stage. **Dry out** and **Water** change posture even while paused. Watering cannot undo ageing. Close the study to return to the original specimen. The preview has no effect on saved plants and time does not advance between visits.

Try **Traits → Flowers → 4** on Moonveil and compare days 43 and 63. Watch how the lateral buds lag behind the top flower. Then follow Silverfrond from **Curl** to **Bronze**. The first fronds to grow are the first to age. The [design notes](docs/speculative-botany.md) explain how these poses relate to reproduction, decay and inheritance in the living garden.

## Silverfrond

The [lace fern](docs/silverfrond.png) has twice-divided fronds and a curled young frond called a fiddlehead. Choose **Grow → Follow curl** to watch one frond unroll. Scrub between days 0 and 48 to trace a leaflet around the roll. Use **Whole fern** to see its neighbours again at the same age. Try **Traits → Young frond opening** to unroll the centre by hand. Switch **Subdivision** between broad, feathered and lace. See [the first batch](docs/silverfrond-gallery.png) and [the saved reference genomes](docs/founders.json).

## Moonveil

The [mutation comparison](docs/moonveil-family.png) shows the original in the upper left and five of its descendants. Each mutation changes the flower arrangement or petal structure as well as the foliage.

Zoom towards a leaf to see its veins and the short stalk that joins it to the stem. The **Translucency** slider controls backlighting. Values above 75 also make petals partly see-through.

Turn the flower to see the shadows move across the petals and leaves. A single directional light casts soft shadows. The renderer reuses its shadow map during idle motion and zoom. Compare [the earlier lighting](docs/moonveil-before-shadows.png) with [forest light](docs/moonveil.png) and [night light](docs/moonveil-night.png).

## Open your living garden

Open `?living` directly or choose **Living garden** in the original clearing (`?clearing`). The [first day](docs/living-garden.png) starts a private clearing on this device. **Field notes** shows today's weather, soil moisture, plants, generations, parents and dormant seeds and spores. The first visit on each new local date catches up with every missed day. Keep using the same browser and site address. Clearing site data removes the garden.

Choose **Fast-forward** or open `?simulate` to try a copy of the garden. Play 100 days, one year or three years, including today. The longer runs display every fifth or fourteenth day while simulating each intervening day. Drag the slider, use the arrow keys or jump to the end with End. **Today** returns to the saved clearing. The forecast never overwrites it.

Moonveil and Silverfrond compete for four planting sites. Their descendants inherit traits and can return from seeds and spores in the soil. The tree, mushroom flushes and purple flower heads follow simpler growth rules. In the [local growth study](docs/meadow-days.webp), the small flowers open and shed petals on staggered cycles. See [the unattended garden study](docs/unattended.md) for scope, examples and results.

## Try fourteen mornings

Open `?mornings` or choose **14 mornings** in the original clearing. Start on the [first morning](docs/first-morning.png). Use the gold arrow to advance one day. Look around before tapping **What changed?** for a hint. Drag the slider or use the arrow keys to compare any pair of mornings. Home and End take you to the first and last mornings. The arrow keys also work with the controls hidden.

The study keeps the light and viewpoint steady between mornings. You can still drag or zoom to inspect something. **Garden** returns to the ordinary clearing. This is a repeatable preview with a fixed starting population. It leaves your living garden intact and starts again on morning one each time you enter. See [the full sequence](docs/mornings.png) after trying it.

## Visit the first clearing

Append `?clearing` to the local app URL. Moonveil and Silverfrond share [a sunny clearing](docs/garden-lab-clearing.png). Tap the sprout at the bottom right to see [the same clearing with a bud](docs/daylight-bud.png). Tap the flower to open it again.

**Daylight** is the starting light in the Garden. Use the lighting button to compare [Forest](docs/meadow-forest.png), Night and Studio. The laboratory starts in Forest. Each view keeps its own light setting during the session.

Tap **Velvetmoss** to compare [Tufts](docs/velvetmoss-Tufts.png), [Carpet](docs/velvetmoss-Carpet.png) and [Cushions](docs/velvetmoss-Cushions.png) on the same rock. **Garden** returns to the clearing. Inspect [Whispergrass](docs/whispergrass.png) and [Dewcap](docs/daylight-dewcap.png) the same way. Drag to peek around the plants and pinch or scroll to zoom.

The clearing is a composition study with two flower stages. It always uses the founders. Time stands still between visits, and the meadow flowers, moss, grass and mushrooms have no breeding controls yet. **Plant editor** opens your current specimen.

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
