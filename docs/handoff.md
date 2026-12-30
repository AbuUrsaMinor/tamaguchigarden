# Continue Tamaguchi Garden

30 December 2026 · The growth changes below are in the local checkout. The phone link still serves the [25 December build](https://github.com/AbuUrsaMinor/tamaguchigarden/commit/4de96dc) with the save compatibility fix.

[Open the living garden](https://abuursaminor.github.io/tamaguchigarden/?living) · [See the controls](../README.md) · [Run, test and publish](engineering.md) · [Read the roadmap](plan.md)

![The first day of a living clearing in portrait orientation](living-garden.png)

## Where we left off

**Latest request, 30 December.** The customer approved trying two-parent breeding in Rose, choosing two of four offspring and growing another generation. No feedback on the results yet.

**Local Rose experiment.** Choose **Rose → DNA → Breed** or [open the family](http://127.0.0.1:4183/tamaguchigarden/?gallery=breeding). The default cross pairs the lab rose with Ivory. Apricot and Plum are selectable pollen parents. [Cross 1 and 2](rose-cross.webp) to reveal ivory in the fourth grandchild. **Inspect → Whole plant** shows [the flowering cane](rose-child.webp). **Use rose** transfers the child and its paired traits to the current lab specimen. DNA undo restores the prior rose. History stays in the lab session. Only Rose supports this form of breeding.

**Stock direction, 30 December.** The customer likes the current roster and pointed out that Rose already exists. Keep the roster fixed. The priority is shared genetics and comparable detail and structure across all plants before continuing.

**Local genetics.** All 24 species use the same version 2 program. The plant and its flower share edits, grafts and undo history. [Rose](stock-dna.webp) shows the first mutation in both views. [Forget-me-not](stock-petals.png) shows six petals. Rosette, Whispergrass and Velvetmoss gained finer surfaces in the viewer. The numbered gardens still contain the original nine species. Saved worlds and the older editor retain their existing formats. The earlier paired leaf experiment remains separate.

**Review next.** Compare the offspring at bud, opening and bloom and check the differences in their foliage. The models retain different kinds of anatomy and detail. The customer has yet to judge visual parity. No new plant is needed for this review.

**Gallery direction, 30 December.** The gallery is the lab's existing stock and may eventually become a shop. Keep one entry per plant. The customer wanted a quieter interface with the plant, editing and close views together.

**Local gallery.** The [local lab](http://127.0.0.1:4183/tamaguchigarden/) opens with Plants and Garden. The [24 portraits](stock-gallery.png) include the original nine plants and 15 specimens previously available in Stems. The rose is a flowering cane and lilac is one flowering shoot. Tap **Flower** on nine entries for the detailed bloom. **Whole plant** restores the age you left. Every plant has DNA controls with Traits. Moonveil and Silverfrond keep [variant sliders](stock-traits.png). Experiments stay in memory. The older editor and saved specimens are accessible through `?edit`.

**Source and verification.** The pre-inheritance checkpoint [fff1fe9](https://github.com/AbuUrsaMinor/tamaguchigarden/commit/fff1fe9) is on main. Local checkpoint `68b61dc` contains the gallery and paused inheritance prototype before the shared genetics update. Local checkpoint `1be3293` covers the shared genetics update before breeding. No push or deployment. Lint, the app type check, all 136 tests and the build passed. Observation results for 100 gardens matched through day 1,095. In isolated desktop Chromium, checked the gallery at 390 × 844 and 320 × 640, scroll restoration, rose, dandelion and daisy close-ups, Moonveil trait changes and Garden navigation. Also compared a mutation of every stock model, checked Rose mutation, close-up and undo at 390 × 844, and checked Forget-me-not traits and a Grass graft at 320 × 640. Checked the family grid, both generations, all three pollen parents, inspector, whole plant, adoption and undo across the same two desktop sizes. Real phone testing remains open.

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
