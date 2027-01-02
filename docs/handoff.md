# Continue Tamaguchi Garden

2 January 2027 · The sandbox release is live. It was built from [source commit 22d0643](https://github.com/AbuUrsaMinor/tamaguchigarden/commit/22d0643f4307a3c9192a8e7bd07ba5eefd9e1947) and published as [Pages commit ac07d81](https://github.com/AbuUrsaMinor/tamaguchigarden/commit/ac07d818f52337d26047abc6f7a857167fde072c).

[Plant a sandbox garden](https://abuursaminor.github.io/tamaguchigarden/?sandbox) · [Open the living garden](https://abuursaminor.github.io/tamaguchigarden/?living) · [See the controls](../README.md) · [Run, test and publish](engineering.md) · [Read the roadmap](plan.md)

![The first day of a living clearing in portrait orientation](living-garden.png)

## Where we left off

**Release verification, 2 January.** GitHub Pages reported a successful build of ac07d81. The public HTML served the same JavaScript and CSS filenames as the production build. In an isolated desktop Chromium profile at 390 × 844 I checked the 25 packet labels, planted and previewed a lilac, opened Field notes in the living garden and revisited both views offline. Both IndexedDB records were unchanged after the offline checks. The public site and the local preview each have their own storage.

**Full seed tray, 2 January.** [Browse the tray](seed-tray.webp) and [compare three plantings](seed-gardens.webp). The 24 stock plants have 25 packets including two daisy colours. Each has a root radius, timeline and suggested setting. Flowers, Ground cover and Stems stay within reach at the bottom of the tray. All packets can grow on open soil in each available landscape. Growth holds at maturity after three to ten days. The runner grows from the planted crown and Velvetmoss comes on a small stone. The living simulation and database are unchanged.

**Sandbox step 2, 1 January.** [Open Sandbox](https://abuursaminor.github.io/tamaguchigarden/?sandbox) or choose it in the laboratory. A fresh seed tray offers **Choose landscape**. The first screen defaults to a flowerbed. Pick a lawn, pond, woodland or flowerbed, try another variation and confirm. Existing flowerbeds keep their plants. Close the tray and use **Expand** for either end. Preview the actual join, then confirm or cancel to return to the original view. Swipe horizontally or use the arrows around the landscape name. [Full controls](../README.md#sandbox).

**Pond framing, 1 January.** [The same daisy before and after](pond-height.webp) · [Pond, lawn edge and woodland edge](pond-lower-bank.webp). At the default angle the far bank is now about 70% down the screen when centred on a pond. The camera eases back to its original framing on land. The curve, plantable ground and saved positions are unchanged.

**Pond transitions, 1 January.** [Compare the lawn edge before and after](pond-shore-compare.webp) or [compare lawn, woodland and flowerbed](pond-transitions.webp). Pan halfway across the edge of a pond to see the bank. The waterline curves beyond the screen boundary in the foreground. Rushes fringe low lawns, roots run over woodland rocks and small stones line flowerbeds. Adjacent ponds still form a single channel. Existing planting coordinates, the save format and the daily simulation are unchanged.

**Water, 1 January.** [Watch a four-second ripple](pond-ripple.webp) or [compare the same daisy before and after](pond-reflections.webp). The surface reflects the actual plants, rocks, roots and far bank. Tap water to send a ring outwards. The animated surface reuses a cached reflected view. Reduced motion keeps the water still. The effect leaves planting, growth and saves unchanged.

**Pond revision, 1 January.** [Compare a single pond, the middle and the woodland end](pond-views.webp), [see the continuous foreground](pond-wide.png) and [plant a daisy on the far bank](pond-planting.webp). Mossy rocks, soil, exposed roots, sedges and leafy shrubs leave pockets for planting. The generation 2 landscape gives former near-bank plants small islets at their exact saved coordinates, including pending undo. The five-screen example starts with a pond, adds lawn on the left, then two ponds and woodland on the right. [First planting review](sandbox-first.webp) · [Overlapping daisies](sandbox-pick.webp).

**Scope.** The original three seed keys and planting dates remain valid. The new save format keeps stable addresses, a landscape seed and chosen variations in the existing sandbox database. A version 1 flowerbed upgrades on its next edit. The camera keeps a minimum downward tilt in gardens containing water. The viewer rebuilds affected neighbouring screens and drops distant scenery. Living garden saves are unchanged. Next review spacing and habitat preferences with the full collection, then raised beds and scenery. Spread and seed gifts come later. Continue to defer genetics.

**Checks.** All 174 tests, lint, app type check and production build passed. Observations across 100 living gardens matched at day 1,095. Tests cover both construction directions, matching water vertices, mixed terrain, dry bank placement, migration and undo. In isolated desktop Chromium I checked the five screens, a blocked water tap and nearby suggestion, expansion and cancellation, cross-screen inspection, panning, reload, removal, undo, a stale edit, an unknown record, overlapping blooms and the lab. Checked 390 × 844, 320 × 640, 844 × 390 and desktop. For the revised pond I checked the lowest tilt, planting, joined screens and the migration of old foreground plants including undo at 390 × 844 and the wide view at 844 × 390. I also verified moving water, identical reduced-motion frames and an unchanged sandbox record after a tap. For the transitions I checked each neighbour on both sides at 390 × 844 and a strip of lawn between two ponds at 844 × 390. The landscape tests compare both copies of the shared soil edge, check heights against the waterline and verify existing plants after expansion. The latest camera check covered portrait and landscape framing, zoom and pan across a lawn edge, reset, planting and islet undo. For the full collection I rendered every packet across mixed beds in isolated Chromium, tested the three groups, suggestion, planting, inspection, removal, reload and undo, and checked a short landscape screen at 568 × 320. Automated tests cover every packet in each of the four landscapes. Physical phone performance and long gardens remain unverified.

**Customer feedback.** The customer liked the first playable sandbox and approved continuing with expansion. They asked for pond water to extend all the way down, with rocks, roots, soil, moss, tall grasses and leafy bushes on the bank. Water lilies and other aquatic plants are future possibilities. The customer found the revised shoreline better and said the surface still did not quite look like water. The customer called the reflection pass “much better” and requested a smoother transition between water and the neighbouring terrain. The customer liked the new joins a lot and asked to move the far bank from roughly halfway down the view to about 70%. The revised framing awaits feedback. The customer asked why there were only three seed choices and agreed to add the full collection before further work on environments. The new tray awaits feedback.

**Starting garden decided, 1 January.** The customer chose option 2, a natural start. Use grass, moss, rocks, trees and other scenery appropriate to the biome. Leave room to plant. The gardener grows the first flowers from seed.

**Latest direction, 1 January.** Read the [garden sandbox plan](sandbox.md). The customer wants to choose a starting biome, plant seeds by hand, extend the garden left or right and watch plants return and spread nearby. Three adjacent pond screens should form one pond. Individual plants can be inspected, removed or saved and shared by text. Occasional colour changes are part of the longer vision. Keep new genetics work deferred until the rest is finished.

**Previous feedback.** The customer noticed clematis, lilac, rose, dandelion and other plants in repeated positions. They liked the revised placement across the numbered gardens.

**Numbered garden.** In [Garden No. 1](https://abuursaminor.github.io/tamaguchigarden/?garden) tap **Seeds** and use the numbered arrows. Compare the same spot in Nos. 1, 2 and 3 on [the left bank](garden-bank.webp) and [the right side](garden-layouts.webp). No. 1 keeps the original arrangement. The [15 added plants](../src/botany/borderPlants.ts) now move to different sites between consecutive numbers. Returning to a number reproduces the layout. All 24 plants remain in each garden. The saved simulation, historical fourteen mornings and published release are unchanged.

**Full planting.** In No. 1 compare [Bloom, day 43](garden-stock-bloom.webp) with [Seeds, day 71](garden-stock.webp). The 15 additions grow at different times and hold their final pose at maturity. Session DNA programs and chosen offspring carry into the bed.

**Placement checks.** All 151 tests, lint, the app type check and production build passed. The position test steps through 100 garden changes. The 100-garden observations still match at day 1,095. I compared the first three plantings in isolated desktop Chromium at 390 × 844. Physical phone performance and the amount of overlap in other plantings still need review.

**Clock request, 1 January.** The customer asked for fades between times of day and weather such as rain, overcast skies, fog, dew and scorching heat. They clarified that they want a dial running from 0 to 23 in place of the time button.

**Numbered garden.** Open [Garden No. 1](https://abuursaminor.github.io/tamaguchigarden/?garden) and tap **Bloom**. Drag the dial in the bottom panel or tap the ring. Midnight is at the top and noon is at the bottom. The cloud by the garden number selects weather. The controls affect the numbered lab garden during the session. The published build still has the [sun button](garden-hour-button.png).

**Review.** Compare [06:00, noon and 20:00](garden-clock.webp), then [dew, rain and fog](garden-weather.webp) or [overcast, clear and scorching sun](garden-sun.webp) at 08:00. I like how the rain darkens the clearing. The brightness of the dew and the size of the dial on a phone still need customer review.

**Earlier clock checks.** Lint, the application type check, all 149 tests and the build passed. Observations across 100 gardens matched through day 1,095. In isolated desktop Chromium at 390 × 844 I checked the intermediate light, the midnight transition, moving rain at a paused age and exact restoration of the 08:00 frame. Reduced motion, emulated touch, keyboard, switching plantings, returning from Plants, 320 × 640 and 844 × 390 were also checked. Physical phone performance remains open.

**Morning light.** In [Garden No. 1](https://abuursaminor.github.io/tamaguchigarden/?garden) tap **Bloom**. [Compare the three views](garden-mist.webp) from left to right. The first is clear, the second has mist, and the third adds sunbeams and patches of sunlight. Morning uses the third treatment. The light button cycles through Morning, Golden hour and Blue hour. Swipe across the [fern bank, Moonveil and meadow](garden-morning.webp). Light stays anchored as the camera moves. The canopy is stationary. Only the numbered lab gardens use these effects.

**Suggested review.** Compare the shafts above the white daisies against the mist alone. I prefer the third view. Check for grain near the trunk, and check responsiveness and heat on a phone. Defer any moving light or extra leaf transmission until this review.

**Lighting baselines.** [The previous border](garden-border.webp), [cast shadow comparisons](garden-light.webp) and [fern detail](garden-contacts.webp) are baselines for this pass.

**Garden direction, 31 December.** The customer put cross-breeding on hold and approved starting an ordinary mixed garden with a continuous landscape and swipe camera. They then asked for horizontal panning, independent vertical tilt and a slight turn while panning.

**Garden.** Open [Garden](https://abuursaminor.github.io/tamaguchigarden/?garden) and tap **Bloom**. Swipe across the [fern bank, Moonveil and meadow](garden-border.webp). Tap **Blossom** to see the sapling on the right. The position marker below the header shows how much of the bed is visible. Pinch or wheel to zoom. The numbered arrows change plantings. [Drag down for a higher viewpoint or up for a lower one](garden-angles.webp). A sideways swipe also turns the camera about five degrees towards the middle at the ends. Home or a double-click resets the view. The camera, planting and day survive a trip to Plants. This is confined to the lab and leaves the saved garden unchanged.

**Suggested review.** Check how well the new rose and clematis read beside the sapling on a phone. Compare the amount of open ground with the published garden.

**Breeding.** All 24 entries have **DNA → Breed**. Compare [Tulip and Silverfrond](stock-families.webp), or open the [Tulip family](https://abuursaminor.github.io/tamaguchigarden/?gallery=breeding&plant=tulip). Each plant has three same-species mates. The first mate introduces a hidden trait. Pick two of four offspring and tap **Cross** to see whether it returns. For a repeatable example, [cross Rose siblings 1 and 2](rose-cross.webp) and inspect the fourth grandchild. **Use plant** or **Use rose** brings an offspring back to the lab. **DNA → Undo** restores the previous specimen. Each species keeps its own history for the session. The variant and leaf selections apply to all six specimens. Cross-species hybrids and automatic pollination remain future work.

**Stock direction, 30 December.** The customer likes the current roster and pointed out that Rose already exists. Keep the roster fixed. The priority is shared genetics and comparable detail and structure across all plants before continuing.

**Genetics.** All 24 species use the same version 2 program. The plant and its flower share edits, grafts and undo history. [Rose](stock-dna.webp) shows the first mutation in both views. [Forget-me-not](stock-petals.png) shows six petals. Rosette, Whispergrass and Velvetmoss gained finer surfaces in the viewer. The published numbered gardens contain the original nine species. Saved worlds and the older editor retain their existing formats. The earlier paired leaf experiment remains separate.

**Paused genetics review.** Compare the offspring at bud, opening and bloom and check the differences in their foliage. The models retain different kinds of anatomy and detail. The customer has yet to judge visual parity. No new plant is needed for this review.

**Gallery direction, 30 December.** The gallery is the lab's existing stock and may eventually become a shop. Keep one entry per plant. The customer wanted a quieter interface with the plant, editing and close views together.

**Gallery.** The [published lab](https://abuursaminor.github.io/tamaguchigarden/) offers Plants, Garden and Sandbox. The [24 portraits](stock-gallery.png) include the original nine plants and 15 specimens previously available in Stems. The rose is a flowering cane and lilac is one flowering shoot. Tap **Flower** on nine entries for the detailed bloom. **Whole plant** restores the age you left. Every plant has DNA controls with Traits. Moonveil and Silverfrond keep [variant sliders](stock-traits.png). Experiments stay in memory. The older editor and saved specimens are accessible through `?edit`.

**Previous release, 1 January.** Lint, the app type check, all 147 tests and the production build passed. Observations of 100 gardens matched through day 1,095. GitHub Pages reported a successful build, and the public HTML referenced the new bundle. A fresh living garden kept the same IndexedDB save and field notes after an offline reload on the published site in desktop Chromium. I also checked the published stock grid, Tulip family grid, Bloom stage and the three light controls with continuous drawing paused for the garden. During development, in isolated desktop Chromium I rendered every family grid, reviewed the lab at 390 × 844 and 320 × 640, and exercised the controls on all 24 plants with drawing paused. For the border I checked simulated touch and pinch at 320 × 640, drag, keyboard and rewind at 390 × 844 and desktop panning at 1440 × 800. The centre at day 43 matched pixel for pixel after a trip to both ends and a rewind. At 390 × 844 I checked the separate gestures with emulated touch and a mouse. Panning away and back at full tilt restored the exact same image. With the new lighting, day 43 matched after rewinding at 390 × 844. At 320 × 640 with double pixel density, portrait framing and lighting matched after resizing to landscape and back, and the zoomed image survived a trip to Plants. Real phone testing remains open.

**Development links.** The [stock list](../src/botany/stock.ts) controls which specimens appear. The organ pickers and [leaf inheritance prototype](http://127.0.0.1:4183/tamaguchigarden/?gallery=inheritance) are available through direct links. The prototype was paused during browser review when the customer changed direction. Its visual review is pending.

| Study | Where to start | Reference |
| --- | --- | --- |
| Leaves | [Maple](http://127.0.0.1:4183/tamaguchigarden/?gallery=leaf&leaf=maple) and [Fern](http://127.0.0.1:4183/tamaguchigarden/?gallery=leaf&leaf=fern) | [Leaf laboratory](leaf-laboratory.md) |
| Stems | [Twining](http://127.0.0.1:4183/tamaguchigarden/?gallery=stem&stem=twining) and [Clematis](http://127.0.0.1:4183/tamaguchigarden/?gallery=stem&stem=clematis) | [Vine](stem-twining.png) and [climbing leaf stalk](clematis-stem.png) |
| Flowers | [Rose](http://127.0.0.1:4183/tamaguchigarden/?gallery=flower&flower=rose) and [Dandelion](http://127.0.0.1:4183/tamaguchigarden/?gallery=flower&flower=dandelion) | [Rose reveal](rose-reveal.png), [bloom and seed head](dandelion-flower.png) and [the whole Dandelion](dandelion-stem.png) |

Earlier feedback, visual comparisons and test results are in the [review archive](study-history.md). The [log](record.md) records work and customer decisions by session.

## Suggested follow-up

Review the [first flowerbed](sandbox.md#first-review) on a phone. Check that the open ground and the selected root are easy to find. The next proposed step is the [pond expansion test](sandbox.md#how-several-screens-become-one-place). Starting seed availability, growth pacing and the behaviour of seed gifts are still open for review.

Physical phone performance and long-term retention still need review. Use the [phone checklist](engineering.md#phone-check).

## How to work with the customer

Work independently from a concept through a running example. Involve the customer as the judge of beauty at meaningful decisions. Offer a small numbered comparison with a common viewpoint, light and scale. Ask one specific question about what they see. Record the choice, the reason and any unresolved criticism in the plan with durable links to the examples. When a study is good enough, move on. Keep the app available to try between studies.

## What to preserve

The [original Pocket Ecosystem brief](pocket-ecosystem.md) describes the long ambition. The choices below came from trying real renders. They take precedence over early visual suggestions. [Requirements v1](requirements_v1.md) belongs to an older Focus-mode prototype.

- **A familiar window.** Open onto a dense, uneven, portrait clearing. Rocks, the old root and canopy give the eye a place to return to. Keep the camera still at rest in the garden. The customer saw the tree and stone moving when the camera drifted. Allow a small deliberate peek and up to 4× inspection for tiny details. Keep free rotation in the laboratory.
- **Summer light on a dark winter day.** Use deep, cool greens to set off local bursts of warm colour. Keep soft cast shadows, opaque matte surfaces and restrained backlighting. The early transparent bloom was beautiful, but gloss, fluorescence and glassy petals repeatedly felt artificial. Daylight opens the garden and Forest opens the lab. These defaults can be compared in the app.
- **Speculative botany.** Invent unusual organisms with convincing weight and anatomy. Follow a ridged stem into a leaf stalk with continuous colour. Show veins, relief, folds and serration where appropriate. Make a mutation change the outline, branching or flower structure enough to recognise across a room. A slight size change was too subtle.
- **Growth has an order.** On Moonveil, start with two small seed leaves. Add pairs of larger blades on longer stalks before the flowering stem rises. Let the flower nod without passing through a leaf. The customer liked the [opening bud](moonveil-bud.png), [mixed-age blooms](moonveil-growth.png) and [capsule](moonveil-capsule.png) together. Preserve them as a sequence. Thirst can ease with water. Ageing continues.
- **The fern unrolls.** The customer chose [03 Lace](silverfrond-studies.png), liked all [16 siblings](silverfrond-gallery.png) and kept [all three forms](silverfrond-matte.png) with softer highlights. A whole blade with formed leaflets is wound into a tight roll. The roll turns as it releases the blade. Released leaflets should barely change size. Keep the earlier motion shown at the top of the [comparison](fern-comparison.webp).
- **The forest floor has gaps.** [Tufts](velvetmoss-Tufts.png) won the Velvetmoss comparison. Keep exposed stone between patches. Carpet and Cushions remain useful comparisons. Leave enough space for a bud to become visible among its neighbours.
- **Time should reward curiosity.** Aim for one noticeable discovery on any morning, even after months away. A tree should reach garden size in about two weeks and can stay familiar for much longer. The customer liked the [fourteen-morning study](mornings.png). Its appearance was reviewed, while the pacing of an unattended garden still needs observation. No attendance rewards, pressure to tend, punishment for absence or game over.

## The four photographic references

The customer shared photographs in chat. These notes preserve what to look for. The links show our own rendered studies. The original photographs are outside this repository.

| Photograph | Visual cue to carry forward | Garden study |
| --- | --- | --- |
| Ferns over mossy boulders and pebbles | Pale new fronds overlap cooler greens. Dark gaps give the leaflets depth. | [Fern and rock](daylight-bud.png) |
| Little mushrooms rising through moss | Slender russet stems, pleated bell caps, cream gills lit from behind, several heights in a cluster | [Dewcap](daylight-dewcap.png) |
| Purple allium-like heads | Many tiny florets form a globe on a tall stalk. Repeat the shape at several depths and ages. | [Meadow](meadow-forest.png) |
| A flower garden in summer | Drifts of cream, gold, pink, red and blue, with softer colours in the distance. Keep the centre readable. | [Daylight](daylight.png) |

## What actually lives here

Only Moonveil and Silverfrond have heritable genomes. In the living garden, flowering Moonveils can exchange pollen or produce fewer seeds alone. Silverfrond releases spores. Both leave a dormant reserve. Direct parent IDs survive with descendants. Paired genes, hidden recessive traits, a permanent family tree and distant hybridisation remain [design ideas](speculative-botany.md).

There are four competing sites. A tree grows and flowers again, Dewcaps appear in wet spells, purple globes cycle, moss changes colour and litter feeds the soil. The smallest meadow flowers follow the date in the local revision. Grass is scenery. A vacant patch can recover from the seed bank. If every plant and every viable seed and spore disappears, there is currently no outside source of new life. The original ambition of regeneration after complete extinction remains open.

The [founder genomes](founders.json), renders and experiments are in Git. Living gardens and older specimens stay in their browser. New laboratory edits last for the session. This handoff lets a new session resume development without the old conversation. It cannot restore a deleted personal garden.
