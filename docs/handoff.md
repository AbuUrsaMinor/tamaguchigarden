# Continue Tamaguchi Garden

1 January 2027 · The laboratory release is live. It was built from [source commit 3c7cf28](https://github.com/AbuUrsaMinor/tamaguchigarden/commit/3c7cf28) and published as [Pages commit 4072ad7](https://github.com/AbuUrsaMinor/tamaguchigarden/commit/4072ad71b5619f5f697f64b4196e1feb3b6f695e).

[Open the living garden](https://abuursaminor.github.io/tamaguchigarden/?living) · [See the controls](../README.md) · [Run, test and publish](engineering.md) · [Read the roadmap](plan.md)

![The first day of a living clearing in portrait orientation](living-garden.png)

## Where we left off

**Latest request, 1 January.** The customer asked to push the current work and publish it to GitHub Pages. On 31 December they liked the first lighting pass and asked for more work on atmosphere. The mist and sunbeams still await their review.

**Morning light.** In [Garden No. 1](https://abuursaminor.github.io/tamaguchigarden/?garden) tap **Bloom**. [Compare the three views](garden-mist.webp) from left to right. The first is clear, the second has mist, and the third adds sunbeams and patches of sunlight. Morning uses the third treatment. The light button cycles through Morning, Golden hour and Blue hour. Swipe across the [fern bank, Moonveil and meadow](garden-morning.webp). Light stays anchored as the camera moves. The canopy is stationary. Only the numbered lab gardens use these effects.

**Suggested review.** Compare the shafts above the white daisies against the mist alone. I prefer the third view. Check for grain near the trunk, and check responsiveness and heat on a phone. Defer any moving light or extra leaf transmission until this review.

**Lighting baselines.** [The previous border](garden-border.webp), [cast shadow comparisons](garden-light.webp) and [fern detail](garden-contacts.webp) are baselines for this pass.

**Garden direction, 31 December.** The customer put cross-breeding on hold and approved starting an ordinary mixed garden with a continuous landscape and swipe camera. They then asked for horizontal panning, independent vertical tilt and a slight turn while panning.

**Garden.** Open [Garden](https://abuursaminor.github.io/tamaguchigarden/?garden) and tap **Bloom**. Swipe across the [fern bank, Moonveil and meadow](garden-border.webp). Tap **Blossom** to see the sapling on the right. The position marker below the header shows how much of the bed is visible. Pinch or wheel to zoom. The numbered arrows change plantings. [Drag down for a higher viewpoint or up for a lower one](garden-angles.webp). A sideways swipe also turns the camera about five degrees towards the middle at the ends. Home or a double-click resets the view. The camera, planting and day survive a trip to Plants. This is confined to the lab and leaves the saved garden unchanged.

**Suggested review.** Try the scale, gesture speed and exposed ground on a phone before adding the rose and supported climber. Both still live in Plants. They need planting sites and timing in Garden.

**Breeding.** All 24 entries have **DNA → Breed**. Compare [Tulip and Silverfrond](stock-families.webp), or open the [Tulip family](https://abuursaminor.github.io/tamaguchigarden/?gallery=breeding&plant=tulip). Each plant has three same-species mates. The first mate introduces a hidden trait. Pick two of four offspring and tap **Cross** to see whether it returns. For a repeatable example, [cross Rose siblings 1 and 2](rose-cross.webp) and inspect the fourth grandchild. **Use plant** or **Use rose** brings an offspring back to the lab. **DNA → Undo** restores the previous specimen. Each species keeps its own history for the session. The variant and leaf selections apply to all six specimens. Cross-species hybrids and automatic pollination remain future work.

**Stock direction, 30 December.** The customer likes the current roster and pointed out that Rose already exists. Keep the roster fixed. The priority is shared genetics and comparable detail and structure across all plants before continuing.

**Genetics.** All 24 species use the same version 2 program. The plant and its flower share edits, grafts and undo history. [Rose](stock-dna.webp) shows the first mutation in both views. [Forget-me-not](stock-petals.png) shows six petals. Rosette, Whispergrass and Velvetmoss gained finer surfaces in the viewer. The numbered gardens still contain the original nine species. Saved worlds and the older editor retain their existing formats. The earlier paired leaf experiment remains separate.

**Paused genetics review.** Compare the offspring at bud, opening and bloom and check the differences in their foliage. The models retain different kinds of anatomy and detail. The customer has yet to judge visual parity. No new plant is needed for this review.

**Gallery direction, 30 December.** The gallery is the lab's existing stock and may eventually become a shop. Keep one entry per plant. The customer wanted a quieter interface with the plant, editing and close views together.

**Gallery.** The [published lab](https://abuursaminor.github.io/tamaguchigarden/) opens with Plants and Garden. The [24 portraits](stock-gallery.png) include the original nine plants and 15 specimens previously available in Stems. The rose is a flowering cane and lilac is one flowering shoot. Tap **Flower** on nine entries for the detailed bloom. **Whole plant** restores the age you left. Every plant has DNA controls with Traits. Moonveil and Silverfrond keep [variant sliders](stock-traits.png). Experiments stay in memory. The older editor and saved specimens are accessible through `?edit`.

**Verification.** For the release, lint, the app type check, all 147 tests and the production build passed. Observations of 100 gardens matched through day 1,095. GitHub Pages reported a successful build, and the public HTML referenced the new bundle. A fresh living garden kept the same IndexedDB save and field notes after an offline reload on the published site in desktop Chromium. I also checked the published stock grid, Tulip family grid, Bloom stage and the three light controls with continuous drawing paused for the garden. During development, in isolated desktop Chromium I rendered every family grid, reviewed the lab at 390 × 844 and 320 × 640, and exercised the controls on all 24 plants with drawing paused. For the border I checked simulated touch and pinch at 320 × 640, drag, keyboard and rewind at 390 × 844 and desktop panning at 1440 × 800. The centre at day 43 matched pixel for pixel after a trip to both ends and a rewind. At 390 × 844 I checked the separate gestures with emulated touch and a mouse. Panning away and back at full tilt restored the exact same image. With the new lighting, day 43 matched after rewinding at 390 × 844. At 320 × 640 with double pixel density, portrait framing and lighting matched after resizing to landscape and back, and the zoomed image survived a trip to Plants. Real phone testing remains open.

**Development links.** The [stock list](../src/botany/stock.ts) controls which specimens appear. The organ pickers and [leaf inheritance prototype](http://127.0.0.1:4183/tamaguchigarden/?gallery=inheritance) are available through direct links. The prototype was paused during browser review when the customer changed direction. Its visual review is pending.

| Study | Where to start | Reference |
| --- | --- | --- |
| Leaves | [Maple](http://127.0.0.1:4183/tamaguchigarden/?gallery=leaf&leaf=maple) and [Fern](http://127.0.0.1:4183/tamaguchigarden/?gallery=leaf&leaf=fern) | [Leaf laboratory](leaf-laboratory.md) |
| Stems | [Twining](http://127.0.0.1:4183/tamaguchigarden/?gallery=stem&stem=twining) and [Clematis](http://127.0.0.1:4183/tamaguchigarden/?gallery=stem&stem=clematis) | [Vine](stem-twining.png) and [climbing leaf stalk](clematis-stem.png) |
| Flowers | [Rose](http://127.0.0.1:4183/tamaguchigarden/?gallery=flower&flower=rose) and [Dandelion](http://127.0.0.1:4183/tamaguchigarden/?gallery=flower&flower=dandelion) | [Rose reveal](rose-reveal.png), [bloom and seed head](dandelion-flower.png) and [the whole Dandelion](dandelion-stem.png) |

Earlier feedback, visual comparisons and test results are in the [review archive](study-history.md). The [log](record.md) records work and customer decisions by session.

## Suggested follow-up

Review the stock selection and the plant detail controls. The customer wants to complete the existing plants and unify their genetics before introducing breeding through the gallery. The earlier inheritance proposal was to compare two parents and their offspring at matching ages, starting with the leaf outline and how it unfolds. The nine whole plants already have [editable growth programs](speculative-botany.md#growth-programs-in-the-laboratory) with mutation, subdivision and grafting. The customer found the visible changes on Moonveil too subtle, so the existing [foliage graft comparison](study-history.md#moonveil-genetics-review) is a useful starting point. The [project plan](plan.md#current-priorities) keeps the wider roadmap.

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
