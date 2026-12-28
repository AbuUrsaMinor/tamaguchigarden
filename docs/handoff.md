# Continue Tamaguchi Garden

28 December 2026 · The growth changes below are in the local checkout. The phone link still serves the [25 December build](https://github.com/AbuUrsaMinor/tamaguchigarden/commit/4de96dc) with the save compatibility fix.

[Open the living garden](https://abuursaminor.github.io/tamaguchigarden/?living) · [See the controls](../README.md) · [Run, test and publish](engineering.md) · [Read the roadmap](plan.md)

![The first day of a living clearing in portrait orientation](living-garden.png)

## Where we left off

**Customer decision, 27 December.** Start with a shared leaf model. Preserve the craftsmanship and growth behaviour from the current plants. The agreed order within [priority 3](plan.md#one-growing-leaf) is leaves, stems, flowers, inheritance, then rebuilding the existing families.

**Customer feedback.** The customer approved the corrected vein junctions. Clover had the right general shape but the veins looked too pronounced. They shared photographs of clover, oak, maple and holly, plus a mixed foliage sheet. They liked the first surface revision and shared willow, lilac, walnut and ginkgo photographs. The final reference set shows a fern, grass, Monstera and a succulent rosette.

**Latest local revision, 28 December.** Start at `?gallery=leaf&leaf=fern`. Compare the [four portraits at phone size](leaf-review/fern-to-succulent.png) and [growth stages](leaf-laboratory.md#fern-grass-monstera-and-succulent). Fern has lobed leaflets that unroll from the existing coil. Grass and succulent each study one blade and have a **Strands** control. Monstera has three offset windows and curved splits. All twelve studies now use the shared surface controls.

**Second local surface revision, 28 December.** Start at `?gallery=leaf&leaf=willow`. Compare [the four new portraits and close-ups](leaf-laboratory.md#willow-lilac-walnut-and-ginkgo). Willow and lilac share a fine vein network with different spacing. Walnut now has four pairs of folded leaflets plus a terminal leaflet. Ginkgo has a softer fan with an off-centre notch and a **Fan veins** control. These are individual studies. No change to garden plants or saves.

**First local surface revision, 28 December.** Start with `?gallery=leaf&leaf=clover`. Compare [the previous clover](leaf-review/clover-before.png) with [the revision](leaf-review/clover.png). The [four surface studies](leaf-laboratory.md#surface-study) use different pigment, relief, vein contrast and sheen. Under **Shape**, change **Side veins**, **Mottling** or **Sheen** on these leaves. **Crescent** is specific to clover. The controls affect the selected lab leaf. The mixed sheet guides variety across the collection. No photographs are embedded.

**Local leaf study, 28 December.** Choose **Plants → Leaf study**, then use the arrows or tap the name. Direct entries include `?gallery=leaf&leaf=maple` and `?gallery=leaf&leaf=grass`. [The nine new portraits](leaf-laboratory.md#nine-more-leaves) complete the planned set of twelve. Maple and ginkgo open as fans. Holly has adjustable spine size. Clover and walnut repeat the same leaflet at different joints. Fern uses Silverfrond’s coil. Grass extends from the base. Monstera has three through-holes, and the succulent thickens between its two surfaces. **Moonveil** still opens the original paired comparison. All edits are temporary. Daily simulation, existing plant programs and saves are unchanged.

**Checks.** Lint, application type check, 81 passing tests, production build and the same 100-garden observation through day 1,095. Inspected mature poses, unfolding, silhouettes, selected side views and shape controls in isolated desktop Chromium with software WebGL at 390 × 844 and 320 × 640. After a mottling edit, reset restored the specimen pixels for all four new studies at 320 × 640. One initial browser session disconnected during a style switch. The four styles loaded together on replay. No deployment.

**Suggested review.** Check the fern coil, the sweep of the grass tip, the thickness of the succulent and the separation between the Monstera openings and outer cuts. The number of openings stays fixed during growth. These individual models still need review on a physical phone and a lighter representation for a crowded garden. Phase B in [the plan](plan.md#one-growing-leaf) covers stems.

## Moonveil genetics review

**Customer feedback on DNA.** On Moonveil the customer mainly saw petals change. Mutation, subdivision and grafts all felt too subtle.

**Local revision.** Moonveil now inherits a shoot and foliage pattern alongside its flower. Compare [the founder](moonveil-founder.png), [one mutation](moonveil-mutation.png) and the [same mutation with Silverfrond foliage](moonveil-foliage.png). Inspect [the leaves at day 22](moonveil-grafted-stem.png). Reset and use **Fractal +** twice to grow [seven blooms](moonveil-forks.png). See [the growth program notes](speculative-botany.md#moonveil). The other eight plants supply donor instructions. Moonveil is the first host with a dedicated foliage graft. No changes to saved genomes or daily rules.

**Checks and pending review.** Lint, type check, 62 tests including graft isolation and shoot attachments, production build and unchanged founder geometry across all 17 variant combinations. Compared Moonveil in isolated desktop Chromium at 390 × 844. Physical phone performance and the look of the new branches await review. No deployment.

## First genetics pass

**Customer feedback, 27 December.** The customer wants a reusable genetic tree for every species, with instructions that can be copied from one tree into another. They encouraged fractal growth and asked for a reversible checkpoint before work began.

**Local build for item 3.** Commit `2998f8a` records the nine studies and garden before genetics. The local working tree adds [growth programs](speculative-botany.md#growth-programs-in-the-laboratory) to all nine species. Open a portrait, tap **DNA** and try **Mutate**, **Fractal +** or a donor and **Graft**. Compare [Sapling](dna-sapling.png) with [one](dna-forks.png) and [two](dna-forks-twice.png) extra fork levels. Compare [Daisies](dna-daisy.png) with [the first mutation](dna-mutant.png) and [a Dewcap side branch](dna-graft.png). See the [controls](../README.md#plant-dna) for the graft choices.

**Scope.** The laboratory keeps the current program and undo history per species while switching between Plants and Garden. Reloading or entering the separate editor discards experiments. The grid retains the original portraits. Version 1 editor specimens, daily reproduction, climate, calendar and storage formats are unchanged. No push or deployment.

**Checks.** Node 22.20, lint, app type check, all 60 tests, production build and the same [100-garden results](unattended.md). Compared visible vertex positions, object transforms, instance matrices and morph weights against the checkpoint at every named stage and portrait age for all 17 variant combinations. All matched. In isolated desktop Chromium with SwiftShader, checked the tree and daisy at 390 × 844 and Dewcap at 320 × 640. An initial longer run disconnected after the tree. Separate runs passed. Undo restored the same tree image pixel for pixel. The graft remained after visiting Garden and returning. Local storage and IndexedDB were empty.

**Suggested review.** Try the two comparisons above, especially the density of the final blossom canopy. Check actual phone performance at depth three. Cross-species grafts copy growth instructions by hand. Automatic pollination and fertility rules for the new programs still need design.

## Previous growth review

**Customer feedback, 27 December.** The customer confirmed that all nine plants appeared after a reload and asked to continue. This closes the missing-portraits question. The new motions below are awaiting review.

**Item 2 in the local build.** Open [Plants](lab-plants.png) and choose Sapling. Compare the [previous shoot](sapling-earlier.png) with the [new one](sapling-leaves.png) at day 3. Leaf tips open in sequence as the [forks emerge](sapling-branches.png). Growth ends with [pink blossoms](sapling-blossom.png). Compare the [young Dewcaps](dewcap-bells.png) with [open gills](dewcap-gills.png). The [moss](moss-spreading.png) spreads out from pockets in the rock, [grass](grass-blades.png) extends blade by blade and [rosette leaves](rosette-opening.png) unfold around the centre.

The same changes appear in the 120-day Garden study. Extra headroom on [short screens](lab-short-screen.png) keeps the flowering crown below the toolbar. Daily simulation rules, genetic data and saved worlds are unchanged. The new growth of moss on the main rock, grass and rosettes is illustrative in the laboratory. The persistent garden retains its existing calendar. No deployment.

**Checks.** Node 22.20, lint, app type check, 55 tests, production build and the same [100-garden results](unattended.md). In isolated desktop Chromium with SwiftShader, checked the five individual studies at 390 × 844 and the sapling and whole garden at 320 × 640. Repeated the branch stage after flowering. The image matched exactly. Physical phone performance is still open.

**Next review.** Start with Sapling and Dewcap. Item 3 in the [agreed priorities](plan.md#current-priorities) covers genetics, mutation, hybrids and cross-pollination.

## Two laboratory views

**Customer priorities, 27 December.** Follow the [eleven items in order](plan.md#current-priorities). Item 1 simplifies the laboratory to studying individual plants and watching plants grow together. Item 2 covers the remaining plants. Web research on new plant categories belongs to item 4.

**Local build for item 1.** The app opens on [Plants](lab-plants.png). Choose a portrait for a [single plant study](lab-fronds.png). **Garden** opens a 120-day illustrative season lasting about two minutes at 1×. Compare [day 0](lab-soil.png), [day 43](lab-bloom.png) and [day 114](lab-blossom.png). Pause, scrub, rewind, change speed or jump between stages. The arrows around the garden number compare repeatable plantings at the same age. A visit to Plants pauses the garden. The editor is below the grid.

**Compatibility.** The local `?garden` route now opens this study. Use `?clearing` for the older static scene and `?edit` for the editor. The `?mornings`, `?living` and `?simulate` routes remain available. No world rules or storage formats changed. No deployment.

**Checks.** Node 22.20, lint, app type check, 49 tests and production build. The [100-garden results](unattended.md) matched the baseline. In isolated desktop Chromium with SwiftShader at 390 × 844 and 320 × 640, checked the portraits, single fern, seasonal study, time controls and returning to the same day. The garden area at day 43 matched pixel for pixel after seeking and after visiting a different planting. Both studies left storage empty in a fresh profile. Verified replay, opening the editor, mutation and undo. Reloaded the garden offline and switched between the grid, a daisy and the garden. The first offline script expected the grid on reloading the garden URL. A concurrent run timed out opening the editor. The corrected isolated run passed.

## Previous laboratory build

**Customer feedback, 27 December.** The customer approved the new meadow flowers and asked to replace the existing plants with the reviewed versions. Keep the Moonveil quarter turn for now. Focus the app on experimenting with the garden. Saving individual plants is unnecessary at this stage.

**Local build.** Compare the [laboratory](garden-lab.png), [gallery](garden-lab-gallery.png) and [clearing](garden-lab-clearing.png) at 390 × 844. Moonveil grows paired leaves before its late bud. Silverfrond unwinds from a tight coil. The 196 daisies and eight globes build leaves before their stalks rise. The garden shares the gallery motions with simpler geometry for the smaller flowers. Removed the earlier whole-plant versions and refreshed the four portraits. The separate leaf comparison remains available.

**Laboratory.** Grow is the main action. Keep mutation, siblings, traits, lighting and undo in memory. The lab no longer saves plants or offers collection management or crossing. Tap the plant name to open **Previously saved** when older specimens exist. Neither opening nor editing them rewrites those records. The living garden still saves as before. No deployment.

**Checks.** Node 22.20, lint, app type check, 47 tests, production build and the unchanged [100-garden results](unattended.md). In isolated desktop Chromium with SwiftShader, checked the lab at 390 × 844 and 320 × 640, the gallery, bud and bloom, the first three mornings and a living garden. Opened an older fern and checked that edits, undo and growth left local storage unchanged. Checked fresh storage, both earlier database layouts, same-day reloads and preservation of an unreadable garden.

**Suggested next check.** Try scrubbing the full meadow on a physical Android phone. Desktop emulation cannot confirm sustained frame rate or thermal behaviour.

## Earlier growth studies

The comparison recordings preserve the trials that led to the current models. See the [Moonveil quarter turn](moonveil-quarter-turn.webp), [fern coil](silverfrond-tight-coil.webp), [daisy rosette](daisy-leaves-first.webp) and [globe opening](globe-leaves-first.webp). The [seedling](moonveil-emergence.webp), [leaf arrangement from above](moonveil-from-above.png) and [fern at day 23](silverfrond-fronds.png) show particular stages.

**Customer feedback on the gallery.** The plants still look inflated. Moonveil needs a leafy body before a visible bud. Silverfrond should begin in a very tight coil like the supplied photographs. The daisy looks low poly and may be fine as it is. See the [review order](plan.md#leaf-motion--26-december).

**Leaf study checks.** Node 22.20, lint, app type check, 36 tests and production build. Verified attachment, sequential opening, repeatable seeking and matching mature meshes. Checked playback, replay, stage jumps, returning to the gallery and offline loading in an isolated desktop Chromium profile, with portrait views at 390 × 844 and 320 × 640. Real phone performance and the customer's impression of the motion remain open.

## Earlier gallery work

**Customer feedback, 26 December.** The globe and white flower looked like sticks, the fern did not unfurl convincingly and the small flowers never changed. After the first revision the customer preferred the earlier fern and found the other plants improved. They requested an in-app growth gallery.

**Local revision.** Restored the original fern in the lab and garden (upper plant in the [comparison](fern-comparison.webp)). Kept [Moonveil’s leafy shoot](moonveil-shoot.webp), the globe’s sheath, spreading florets and dry stalks, and the 196 staggered small flower cycles. The [fourteen-day clip](meadow-days.webp) predates the fern restoration. No world rules, genome fields or save formats changed.

**Start with the [plant gallery](plant-gallery.png).** Use the four squares in the lab or living garden, or open `?gallery` locally. Pick a portrait and use the stage buttons or slider. Compare the [purple globe opening](gallery-globe.png) with a [daisy in bloom](gallery-daisy.png). Switch forms without losing the current age. **Siblings** in the lab retains the numbered batches. The moss, grass and rosette studies are illustrations. Their daily behaviour is unchanged.

**Checks.** Node 22.20, lint, app type check, 35 tests, production build and the 100-garden observation. In isolated desktop Chromium with software WebGL, checked the nine studies at 390 × 844, the grid and fern at 320 × 640, returning to the same forecast day, and offline gallery loading. A first draw could omit meshes with reduced motion, so still frames get a second draw. Real phone performance and the customer’s gallery review are open.

**Then review the quieter mornings.** Compare [day 25](world-25.png) with [day 57](world-57.png) of the same reference clearing. Would the customer enjoy finding those seed capsules after several days of flowers? The answer is still open. In [100 simulated gardens](unattended.md) the longest stretch without an open Moonveil was 18 days. A curl, a mushroom flush or a change in the canopy might carry a day. Check at normal portrait size with hints closed. If a day feels empty, check whether a change was hidden before increasing the population or speeding up every plant.

**Possible next experiments** depend on that feedback. Fix a phone bottleneck first if one appears. Otherwise try a small timing comparison or a longer-lived neighbour from [stage 6](plan.md#earlier-milestones). Elderwood and the Ambercoil climber could eventually make pruning a branch change the light beneath it. The current sapling is a simpler study. Watering and pruning in the living garden are still proposals.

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
