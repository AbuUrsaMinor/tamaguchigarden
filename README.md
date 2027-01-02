# Tamaguchi Garden

**Plants** lets you study one specimen. **Garden** shows how plants grow together. These experiments stay in memory. In [**Sandbox**](https://abuursaminor.github.io/tamaguchigarden/?sandbox) you plant and expand your own garden, saved separately in this browser.

[Open the living garden](https://abuursaminor.github.io/tamaguchigarden/?living) · [Visit the laboratory](https://abuursaminor.github.io/tamaguchigarden/)

**Continuing development?** Start with the [session handoff](docs/handoff.md) for the latest decisions, visual references and open questions. See the [project plan](docs/plan.md) for milestones and the [engineering guide](docs/engineering.md) for testing, storage and publishing.

## Sandbox

Open [Sandbox](https://abuursaminor.github.io/tamaguchigarden/?sandbox) or choose **Sandbox** beside **Plants** and **Garden**. Compare [the new flowerbed, three planted seeds and the ten-day preview](docs/sandbox-first.webp).

- Begin with the flowerbed or tap **Choose landscape** in the seed tray before your first edit. Pick **Flowerbed**, **Lawn**, **Pond** or **Woodland**. **Try another** previews a different arrangement. **Start here** saves your choice.
- Close the tray and tap **Expand**. Choose **Left** or **Right**, then a landscape. The preview shows the join. **Add left** or **Add right** saves it and returns the camera to its previous position. Close to cancel. Swipe sideways or use the arrows around the landscape name to explore.
- To make [one pond across three screens](docs/pond-wide.png), start with a pond. Add lawn on the left, then two ponds and a woodland on the right. [Compare the shorelines](docs/pond-views.webp). Water fills the foreground. [Sow on the far bank](docs/pond-planting.webp) between the rocks and grasses. Plants from the old near bank keep their positions on small islets.
- Pan across [the three banks](docs/pond-transitions.webp). Rushes grow where lawn slopes into the pond, exposed roots reach out from the woodland, and gravel lines the flowerbed.
- Tap open water to [send a ripple through the reflections](docs/pond-ripple.webp). Tilt the view to see how the reflected bank changes. The surface stays still when reduced motion is enabled.
- Open the [seed tray](docs/seed-tray.webp) and browse **Flowers**, **Ground cover** and **Stems**. All 24 gallery plants are available. Cream and pink daisies each have a packet. Choose a plant to see its growth time and a suggested landscape. You can try it on open soil in any landscape.
- Tap inside the dotted edge to preview the root and its footprint. Tap again to move it. **Suggest** finds open soil. If the site is blocked, **Use gold spot** moves the preview to a nearby opening. **Plant** confirms the location.
- The bed follows local calendar days. **Preview** shows the next ten days. Drag the slider back to watch the leaves unfold. **Today** returns to the saved bed. Dewcaps mature in three days, daisies bloom in five and lilacs in ten. Plants hold at maturity. [Compare three mixed beds](docs/seed-gardens.webp).
- Tap a seed, leaf, stem or flower to inspect it. [Tap through overlapping plants](docs/sandbox-pick.webp) or use the arrows. The gold ring marks the selected root. In **Today**, **Remove** takes out that plant. **Undo** restores the last removal, even after reloading, until the next planting or removal.
- Drag vertically to tilt. Pinch or scroll to zoom. Double-click or press **Home** to reset the camera. **Plants** returns to the lab.

Every packet is unlimited. Saves stay in this browser on this site. Clearing site data removes them. Raised beds, spreading and sharing are in the [sandbox plan](docs/sandbox.md).

## Plants

[Plants](docs/stock-gallery.png) is an alphabetical gallery of 24 stock plants. Tap a portrait to watch it grow. Pause, choose a stage, scrub the timeline, rotate or zoom. The arrows move through the stock. **Plants** returns to the same scroll position.

On nine plants, tap **Flower** to watch the bloom open in close-up. **Whole plant** returns to the age you left. Try **Rose** and **Dandelion**. Every plant has **DNA → Traits**. Try changing the [petal count on Forget-me-not](docs/stock-petals.png). Moonveil and Silverfrond keep their [variant controls](docs/stock-traits.png). Experiments last for the session and the portraits show the original stock.

The gallery, laboratory and garden share the reviewed plant movements. Try these stages in the gallery.

- **Moonveil** (`?gallery=moonveil`) starts with a hooked shoot. Pause at **Stem** and drag down to look along the stem. Each new pair of leaves turns a quarter turn from the last. The bud appears above the leafy shoot.
- **Silverfrond** (`?gallery=silverfrond`) starts in a tight coil. Choose **Follow curl** to see a single frond unroll. Return to **Whole fern** to see its neighbours open in sequence.
- **Daisies** (`?gallery=daisies`) form a rosette before the stalk rises. Compare **Bud** and **Opening** with **Purple globe** (`?gallery=globe`), whose sheath parts as the individual flowers spread.
- **Sapling** (`?gallery=sapling`) carries folded leaves at its growing tips. Compare the [first leaves](docs/sapling-leaves.png), [forks](docs/sapling-branches.png) and [blossoms](docs/sapling-blossom.png).
- **Dewcap** (`?gallery=dewcap`) starts with [closed bells](docs/dewcap-bells.png). Watch the rims lift and the [gills appear](docs/dewcap-gills.png).
- **Velvetmoss** (`?gallery=velvetmoss`) spreads across the rock in patches. Compare Tufts, Cushions and Carpet at the same age.
- **Whispergrass** (`?gallery=whispergrass`) adds blades one at a time. Seed heads follow the curved stalks.
- **Rosette** (`?gallery=rosette`) unfolds from the centre. Look down at the plant to see where each leaf starts.

## Development links for individual organs

Open `?gallery=leaf` locally. Use the arrows or tap the leaf name to choose among [fourteen leaf styles](docs/leaf-laboratory.md#local-review), the last two being pear and birch. Pause at **Unfold** or **Mature** to compare them at one age. Try **Silhouette** to see the outline.

- Open `?gallery=leaf&leaf=clover` and choose **Shape → Side veins**. Try **Crescent** to change the pale bands. The [twelve surface studies](docs/leaf-laboratory.md#surface-study) also have controls for mottling and sheen. Try **Fan veins** on ginkgo and **Strands** on grass or succulent. [Compare the last four studies](docs/leaf-laboratory.md#fern-grass-monstera-and-succulent).
- Start with `?gallery=leaf&leaf=maple`. Compare the veins on maple, holly and ginkgo.
- Switch between clover, walnut and fern to follow their separate leaflets. Rewind the fern to see its coil.
- Open `?gallery=leaf&leaf=grass`. Try **Shape → Fold**. Compare the grass tip with the opening Monstera, then turn the succulent sideways to inspect its thickness.
- Try **Lilac → Shape → Willow teeth** and rewind. The edge changes while the stalk and fold stay in place. The reset arrow restores the current leaf. Leaving the study clears the edits.

Choose **Moonveil** in the leaf study or open `?gallery=leaf&leaf=moonveil` for the [original comparison](docs/leaf-study.webp). The upper leaf scales up. The lower leaf extends its central vein and opens from the base toward the tip. Pause at **Unfold** and drag the slider to compare them.

Open `?gallery=stem` locally. Open the stem picker or use its arrows to compare forms at the same age. Swap the leaf on **Soft**, **Woody**, **Twining** and **Shrub** to compare how they branch. **Grass**, **Runner**, **Tulip**, **Rose**, **Fern**, **Delicate**, **Posy**, **Forget-me-not**, **Lilac**, **Clematis** and **Dandelion** use their own foliage.

Open **Twining** (`?gallery=stem&stem=twining`) to see [the vine climb a wooden stake](docs/stem-twining.png). Scrub slowly from **Shoot** to **Early** to follow the first tendril. At **Mature** drag sideways to see where the stem passes behind the wood and which tendrils curl in the air.

Try **Grass** at **Halfway** to watch the lower sections lift the older joints. **Runner** shows an established daughter plant by **Late** and a second one at **Mature**. [Compare the first four additions](docs/stem-forms.png).

Open the flower picker (`?gallery=flower`) and pause at **Opening**. Tap the arrows or the flower name to compare [Tulip](docs/flower-study.png), [Delicate](docs/delicate-opening.png), [Posy](docs/posy-opening.png), [Forget-me-not](docs/forget-me-not-opening.png), [Daisy](docs/daisy-opening.png), [Rose](docs/rose-opening.png), [Lilac](docs/lilac-opening.png) and [Clematis](docs/clematis-opening.png) at the same stage. Drag down to look inside a flower, drag sideways to turn it and double-click to reset the view.

Open **Flowers → Dandelion** (`?gallery=flower&flower=dandelion`) and compare [Bloom, Closed and Seeds](docs/dandelion-flower.png). Scrub slowly from **Closed** to **Seeds** to watch [the white tufts spread](docs/dandelion-seeds.png). **Stems → Dandelion** (`?gallery=stem&stem=dandelion`) shows [the whole plant](docs/dandelion-stem.png). The flower stalk rises from a rosette, nods as the head closes and lifts the seeds higher.

Open **Flowers → Clematis** (`?gallery=flower&flower=clematis`) and follow [the eight striped sepals](docs/clematis-opening.png) from the pointed bud to the open star. In **Stems → Clematis** (`?gallery=stem&stem=clematis`), scrub towards **Climb** to see a folded leaf travel around the stake. Pause at **Opening** and turn [the vine](docs/clematis-stem.png) to compare the three flower stalks.

Open **Flowers → Lilac** (`?gallery=flower&flower=lilac`) to see [one bud unfold into four lobes](docs/lilac-opening.png). Drag down to look inside the tube. In **Stems → Lilac** (`?gallery=stem&stem=lilac`), watch the leaves open in pairs, then follow [the branching cluster](docs/lilac-stem.png) from **Buds** to **Bloom**. Pause at **Opening** to compare the lower flowers with the darker buds near the tip.

Open **Flowers → Rose** (`?gallery=flower&flower=rose`) and play from **Bud**. At **Reveal**, look for [narrow strips of pink between upright green sepals](docs/rose-reveal.png). Move slowly towards **Opening** to watch the sepals bend away at different times. Drag down to see the [inner spiral](docs/rose-spiral.png) while the outer petals peel off the cup.

Open **Flowers → Daisy** (`?gallery=flower&flower=daisy`) and pause at **Opening**. Drag down to see the [spiral of tiny flowers](docs/daisy-disc.png). Scrub slowly towards **Bloom** and watch the gold spread from the rim to the centre. This close-up is separate from the whole-plant Daisies study.

Open **Flowers → Delicate** (`?gallery=flower&flower=delicate`) and play from **Bud**. Follow the folds along the bell to see the five tips curl back. At **Bloom**, look up into the hanging bell to see the three branches at the centre.

For the whole plant, open **Stems → Tulip** (`?gallery=stem&stem=tulip`) and compare [Bud, Opening and Bloom](docs/tulip-opening.png). Press play at **Bud** to see the outer three petals peel back first. At **Bloom**, drag down to look into the cup.

Open **Stems → Rose** (`?gallery=stem&stem=rose`) to see [Buds, Opening and Bloom on one cane](docs/rose-cane.png). Watch the hooked prickles form as the cane arches. Four leafy shoots grow before the buds appear. At **Bloom**, turn the plant to compare the two open roses with the pink cup and the last green bud above them.

Open **Fern** (`?gallery=stem&stem=fern`) to see [five fronds unroll from one crown](docs/stem-fern.png). Start at **Early** and follow the lowest coil. It becomes the tallest frond. Drag sideways at **Mature** to see how the two shorter fronds lean towards you.

Open **Stems → Delicate** (`?gallery=stem&stem=delicate`) and scrub from **Leaves** to **Bloom** to watch [the stalk bow as the bell opens](docs/delicate-stalk.png).

Open **Stems → Posy** (`?gallery=stem&stem=posy`) and pause at **Opening**. Look for [two open flowers, one unfolding and two buds](docs/posy-stalks.png). Press play to see which bud opens last. Choose **Flowers → Posy** (`?gallery=flower&flower=posy`) to follow one notched petal from the closed bud to the flat bloom.

Open **Stems → Forget-me-not** (`?gallery=stem&stem=forget-me-not`) and play from **Buds** to follow the [curl at the end of the spray](docs/forget-me-not-stem.png). At **Bloom**, eight flowers have opened and the youngest buds are still pink. In **Flowers → Forget-me-not** (`?gallery=flower&flower=forget-me-not`), drag down to see the five pale markings around the gold centre.

Switch between two Moonveils, three fern forms, four daisy colours and three moss habits at the same age. The Garden study shares these movements. In the persistent garden, moss, grass and rosettes retain their earlier daily behaviour. The study clock is separate from the local calendar. Opening the gallery pauses forecast playback and keeps your place.

## Plant DNA

Open any plant or flower close-up and tap **DNA**. During playback this pauses at its portrait age. Pause first to work at another stage. You can scrub the timeline with the panel open.

- **Traits** adjusts the current plant. On Rose you can set the petal count, breadth, reach, edge lobes, edge depth and opening pace. **Revert** cancels the current visit. **Done** groups those adjustments into one undo step. Moonveil and Silverfrond have their own variant sliders with **Reset traits**.
- **Mutate** produces a new generation. Tap **Undo** and mutate again in the same panel to try a sibling.
- **Fractal +** repeats the current shape at a smaller scale. Try it twice on [Sapling](docs/dna-sapling.png) and compare [one extra fork](docs/dna-forks.png) with [two](docs/dna-forks-twice.png).
- **Breed** opens [the family comparison](#breed-plants).
- **Graft** copies instructions from the selected plant, including its current edits. **Pattern** transfers relative density, opening pace and shape. **Shape** carries its outline and any smaller copies. **Edge only** replaces the outer contour rule. **Side branch** puts the donor shape beneath the host shape. Each plant interprets that pattern in its own anatomy.
- **Reset** clears the growth program edits and the current form’s trait adjustments. **Done** brings back playback. The whole plant and its flower share a program. The numbered garden uses program edits for all 24 plants. Moonveil and Silverfrond variant sliders apply to the selected gallery form. The portrait grid always shows founders.

**Try Rose.** Tap **Mutate**, then **Done → Flower → DNA**. The first mutation takes Rose from 32 to 42 petals. Compare [the cane before and after the change and its flower](docs/stock-dna.webp). **Undo** in either view updates both.

**Try Moonveil.** Tap **Mutate** once. Choose **Silverfrond → Foliage → Graft** to change the leaves while keeping the new blossoms. Compare [the mutation](docs/moonveil-mutation.png) with [the foliage graft](docs/moonveil-foliage.png). Jump to **Stem** to see how the plant grows before the flowers appear. **Reset** and try **Fractal +** twice to grow [seven blooms](docs/moonveil-forks.png).

Moonveil shows the number of main stem leaves, blooms and petals per ring. The other studies show organ count and relative breadth × reach. Depth counts nested shapes. See [the comparison and growth rules](docs/speculative-botany.md#growth-programs-in-the-laboratory).

## Breed plants

Open any of the 24 plants and choose **DNA → Breed**. Your lab specimen sits at the top left. Use the dropdown on the right to try three different parents of the same species. The four plants below are their offspring. Play or scrub to [compare flowers or whole plants at the same age](docs/stock-families.webp).

Select two numbered offspring and tap **Cross** to grow another generation. The arrow beside Cross takes you back. **Inspect** shows the first selected plant and lets you step through all six. On the nine entries with flower close-ups, **Whole plant** shows how that flower grows on its stem. Tap **Use plant** to bring an offspring back into the lab. **DNA → Undo** restores the previous specimen.

Try a hidden trait with Rose, available directly at `?gallery=breeding`.

1. With the original pink rose and Ivory, select **1** and **2**. Both carry a hidden copy of ivory.
2. Tap **Cross 1 × 2**. In [the next generation](docs/rose-cross.webp), rose 4 has inherited ivory from both parents. The arrow beside Cross returns to the previous generation.
3. Select **4 → Inspect → Whole plant**. Watch [the cane grow and the buds open](docs/rose-child.webp). The arrows move between the six roses. **Compare** returns to the family.
4. **Use rose** makes that offspring your lab rose. You can edit, mutate or breed it again. **DNA → Undo** brings back the previous specimen.

Each species keeps its own family history in this tab. The same parents give the same four offspring. Changing the lab program starts a fresh family the next time you open Breed. Crosses leave the stock portraits and saved living garden unchanged. For another direct link, try `?gallery=breeding&plant=silverfrond`.

## Garden

Choose **Garden** or open the [published garden study](https://abuursaminor.github.io/tamaguchigarden/?garden). One continuous border spans about three phone screens. Tap **Bloom** and [compare the fern bank, Moonveil and meadow](docs/garden-morning.webp). At **Blossom**, look for the flowering sapling on the right. All three views share one reversible 120-day season, about two minutes at normal speed.

Every numbered garden grows **all 24 gallery plants**. At [Bloom](docs/garden-stock-bloom.webp) look for the lilac on the left and a yellow dandelion to the right of Moonveil. At [Seeds](docs/garden-stock.webp) the dandelion has a white seed head and the clematis and roses have opened. Each plant has its own timetable. The 15 new plants hold their mature forms through the end of the season.

Try **Plants → Tulip → DNA**, change the petal count in **Traits**, then return to **Garden** at **Bloom**. Choosing an offspring in **Breed** also changes the specimen for this session. Replaying a season repeats the same growth. The second Moonveil is determined when the planting is created. For generations that continue between visits, see the separate `?living` garden.

At **Bloom**, look above the white daisies for sunlight crossing the mist. [Compare the clear view, mist and filtered sunlight](docs/garden-mist.webp) from left to right. Tilt down towards the fern to see [how the moss and leaf shadows have changed](docs/garden-contacts.webp). The [three views of Moonveil](docs/garden-light.webp) show the previous light, the new cast shadows and the final version with ambient occlusion, from left to right.

- Swipe horizontally to travel along the bed. The camera turns gently towards the middle as you approach either end. The pale mark below the header shows your position. A horizontal trackpad scroll also moves along the bed.
- [Drag down to look into the planting, or up for a lower view](docs/garden-angles.webp). Each drag follows the direction you start in. Pinch or use the mouse wheel to zoom. Move two fingers together to reposition a close view.
- With the garden canvas focused, use the left and right arrow keys to travel and the up and down arrows to tilt. **Home** or a double-click resets the camera.
- Pause or drag the slider to inspect any age. Tap **Soil**, **Shoots**, **Bloom**, **Seeds** or **Blossom** to jump. Rewind returns to day zero. Tap **1×** to cycle through 2×, 4× and ½×.
- Tap or drag the [24-hour dial](docs/garden-clock.webp) beside the playback controls. Midnight is at the top. Use the arrow keys to step an hour at a time. Tap the cloud beside the garden number for [Dew, Rain, Fog](docs/garden-weather.webp), [Overcast, Clear or Scorcher](docs/garden-sun.webp).
- Use the arrows around **No. 1** to change the planting. Pause first to compare two gardens at the same age. Compare [the left bank](docs/garden-bank.webp) or [the right side](docs/garden-layouts.webp) in Nos. 1, 2 and 3 at **Seeds**. The 15 new plants change places between numbers. Returning to a number restores its layout.
- Visit **Plants** to inspect a species. Return to **Garden** to find the same planting paused on the same day, with your position, tilt and zoom preserved.

## Earlier plant editor

Open `?edit` directly to access previously saved specimens and sibling batches. **Plants** returns to the grid.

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

Run the tests with Node 22.20 or newer using `node --experimental-strip-types --test tests/*.test.mjs`. To observe 100 repeatable gardens, run `node --experimental-strip-types tests/observe.mjs`. For offline testing, run `npm run build` then `npm run preview`, open the preview once and reload with the browser offline.

## Build and deploy

```sh
npm run build
npm run deploy
```

The Vite base path is configured for the GitHub Pages project site at `/tamaguchigarden/`. Pushing to `main` updates the source and documentation. [Publishing the app](docs/engineering.md#publish-and-verify) updates `gh-pages`. The deploy command runs the build automatically.
