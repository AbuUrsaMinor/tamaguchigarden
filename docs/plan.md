# Tamaguchi Garden project plan

Updated 2 January 2027 · [Garden sandbox plan](sandbox.md) · Proposed build order

See the [session handoff](handoff.md) for the latest review and the [engineering guide](engineering.md) for the published build, tests and saves.

**The moment we are designing for** — You open the garden after six months. You recognise the bend in an old root and the clearing beneath a fern. A flower you have never seen before has opened there.

Our first big test is whether that moment works in one small patch of forest. Compare [the morning before](daylight-bud.png) with [the first bloom](daylight.png). The rock, roots and neighbouring plants stay in place.

## Current priorities

**Published 2 January.** [Sandbox](https://abuursaminor.github.io/tamaguchigarden/?sandbox) includes the four landscapes, expanding gardens, reflections and the complete seed collection. [Garden](https://abuursaminor.github.io/tamaguchigarden/?garden) includes all 24 plants, the time dial and weather controls.

**Seed collection, 2 January, in review.** The customer chose to expand the collection before further environment work. The [tray](seed-tray.webp) now offers all 24 gallery plants. Review [mixed plantings](seed-gardens.webp) for spacing, legibility and the suggested habitats. Next come planting rules and environment refinements, followed by seasons and spread. Defer genetics and sharing until then.

**Pond framing, in review.** The customer liked the new joins and wanted a little less water in view. [Compare the two heights](pond-height.webp). At the default angle the far bank now sits about 70% down the pond view. Check the balance between the flowers and their reflections on a phone.

**Pond transitions, in review.** The customer liked the [reflections and ripples](pond-ripple.webp) and asked for smoother transitions to neighbouring land. Compare [the old and new lawn edge](pond-shore-compare.webp) and [the same pond beside lawn, woodland and flowerbed](pond-transitions.webp). Check how the bank looks while panning through each join on a phone.

**Sandbox step 2, in review.** Choose a starting landscape or expand at either end. [Compare three stretches of shore](pond-views.webp), [the continuous pond](pond-wide.png) and [planting on the far bank](pond-planting.webp). The customer wants water to fill the foreground, with a layered bank above it. Water lilies and other aquatic plants are a later possibility. Review the shoreline, available planting space and ease of navigation before adding raised beds.

**Sandbox step 1.** [The flowerbed](https://abuursaminor.github.io/tamaguchigarden/?sandbox) starts with ferns, moss, grass, rocks and open soil. Compare [the empty bed, three seeds and ten days ahead](sandbox-first.webp), then [a blocked site and two overlapping daisies](sandbox-pick.webp). Check whether the available soil is obvious and the selected plant is easy to identify. Placement, inspection, removal, undo and local saves are working in this first screen.

**Natural start, 1 January.** The customer chose option 2. Each biome starts with established scenery and open planting space. The gardener plants the first flowers.

**Garden sandbox, 1 January.** The customer wants a garden that begins on one screen. Choose a biome, plant by hand and extend the landscape in either direction. Nearby offspring can gradually fill gaps. Pick an individual to inspect, remove or save and share with a friend by text. Further genetics work waits until the rest is finished.

The [sandbox plan](sandbox.md) starts with one flowerbed and three individually selectable plants. The first landscape test is [one pond across three screens](sandbox.md#how-several-screens-become-one-place). The [build order](sandbox.md#proposed-build-order) is a proposal for review. The earlier lab studies and original priority list below provide background.

### Laboratory reviews

**Plant placement, 1 January.** The customer spotted repeated positions for clematis, lilac, rose and dandelion. The numbered garden rearranges all 15 recently added plants by garden number. Compare Nos. 1 through 3 at the same age on [the left bank](garden-bank.webp) and [the right side](garden-layouts.webp).

**Full planting, 1 January.** The customer asked to bring all gallery plants into the garden and discuss evolution. All 24 are in the local numbered gardens. Compare the [first bloom](garden-stock-bloom.webp) and [seed heads and roses](garden-stock.webp).

**Garden clock, 1 January.** The customer asked for a 24-hour dial with fading light and a choice of weather. Compare [dawn, midday and twilight](garden-clock.webp) with the garden paused at Bloom. The same planting at 08:00 shows [Dew, Rain and Fog](garden-weather.webp) and [Overcast, Clear and Scorcher](garden-sun.webp). Review the dial on a phone and check whether the dew looks natural.

**Atmosphere review, 31 December.** The customer liked the first lighting pass and asked to continue after the handoff. Compare [clear air, mist alone, then mist with shafts of sunlight](garden-mist.webp). The third is in the local build. The [full border](garden-morning.webp) shows how the light changes along the bed. The canopy is fixed. Check the effect at phone size and test physical phone performance before considering more leaf transmission or moving patches of light.

**First lighting pass, 31 December.** Compare [the original view, cast shadows and added ambient occlusion](garden-light.webp) from left to right. [Fern and moss detail](garden-contacts.webp) shows the change up close.

**Garden direction, 31 December.** The customer paused further cross-breeding and approved bringing item 8 forward. The local lab now has a [continuous mixed border](garden-border.webp) with a shared season. Horizontal swipes pan with a slight turn and [vertical drags tilt the view](garden-angles.webp). Review movement, scale and the amount of open ground. The next planting pass added both supported climbers and a rose.

**Previous experiment, 31 December.** The customer asked to extend Rose breeding to every other plant. All 24 stock entries now support two-parent crosses within a species. [Compare flower and frond families](stock-families.webp) or [follow ivory through two generations](rose-cross.webp). Review the differences between siblings during growth. Cross-species hybrids and automatic pollination remain open.

**Stock direction, 30 December.** The customer likes the roster, including Rose. Keep it fixed while checking that all 24 use the same genetic algorithm and have comparable structure and detail. The [Rose comparison](stock-dna.webp) and [Forget-me-not controls](stock-petals.png) show the local update.

**Gallery direction, 30 December.** Gather existing stock in one quiet lab gallery. Open growth, flower details and available edits on the plant itself. Keep individual experiments behind development links. The stock gallery may become the shop under item 10. [Gallery and rose](stock-gallery.png) · [Trait controls](stock-traits.png)

### Original priorities

The customer set this order on 27 December 2026. Items 1 and 2 are in the local build. The customer deferred the rest of item 3 until the other work is complete. The earlier milestones below record development history.

1. **Simplify the laboratory.** Offer two choices, study one plant or watch plants grow together. Start with a sparse clearing, play through growth and decay, pause, rewind, change speed and try another planting.
2. **Improve the remaining plants.** Review the sapling, moss, grass, rosettes and Dewcaps. Check how each adds new parts and ages.
3. **Explore inheritance.** Start with [one growing leaf](#one-growing-leaf). Build a shared way to describe how organs develop, then use it to explore variation, mutation, hybrids and cross-pollination. All 24 plants now use [the same laboratory growth program](speculative-botany.md#growth-programs-in-the-laboratory).
4. **Expand the plant catalogue.** Research plant categories and growth references on the web when this stage begins. Rose, Dandelion, Lilac, Forget-me-not and Clematis already have stock entries. Camellia, rhubarb and raspberry remain future candidates. Refine the existing approach with each new growth habit.
5. **Improve rendering in groups.** Focus on the shadows that plants cast on one another.
6. **Design biomes.** Keep woodland, pond, sunny, dry and volcanic settings in mind for later.
7. **Bring in small animals.** Include insects, worms, beetles and fireflies.
8. **Widen the garden.** The numbered lab gardens now scroll horizontally. Review the [first border](garden-border.webp) on a phone.
9. **Support multiple gardens.** Create separate gardens in different biomes.
10. **Add a seed bank and shop.** Find seeds and choose what to plant.
11. **Collect and share seeds.** Harvest seeds from a garden and send a seed to a friend.

## One growing leaf

**Agreed direction, 27 December.** Start with leaves and carry forward the work on beautiful materials and believable growth. Pause individual species upgrades. A simple set of inherited instructions should explain how very different leaves take shape. The customer's two reference sheets show the range we want, from thin blades to broad, lobed and divided leaves.

**Customer feedback.** The customer liked the first three leaves, flagged the side veins where they joined the central rib and approved the corrected junctions. They asked to continue methodically with maple, grass and other styles.

**Local experiment, 28 December.** Under **Plants → Leaf study**, the name picker and arrows switch among [willow, lilac and white oak](leaf-laboratory.md#local-review), [nine additional forms](leaf-laboratory.md#nine-more-leaves) and the [Moonveil comparison](leaf-study.webp). All share an illustrative clock. The nine plants in the garden retain their existing growth programs.

**Surface review, 28 December.** The customer found the veins too prominent on clover and supplied clover, oak, maple, holly and mixed foliage photographs. [Compare the first four surfaces](leaf-laboratory.md#surface-study) and their vein contrast, pigment and sheen under the same light. The customer liked this revision and supplied four more references.

**Second surface study.** Compare [willow, lilac, walnut and ginkgo](leaf-laboratory.md#willow-lilac-walnut-and-ginkgo) at the same age. Check the density of the fine veins on willow and lilac, the spacing on walnut and the much lighter folds in ginkgo.

**Final four references, 28 December.** The customer supplied fern, grass, Monstera and succulent photographs. [Compare the four studies](leaf-laboratory.md#fern-grass-monstera-and-succulent) under the same light. All twelve leaf recipes now have an initial surface study. The last two sets still await customer review.

**Next review.** Start at **Unfold** and follow a maple vein from the stalk to its lobe. Compare the three clover leaflets with the nine on walnut and the much smaller divisions of a fern. Rewind the grass to follow its tip, inspect the openings in Monstera from both sides and turn the succulent edge-on. Judge the growth timing at phone size before using these forms on stems.

See the [leaf laboratory research and study sequence](leaf-laboratory.md) for botanical photographs, development studies, game examples, the full twelve-leaf set and the parts of our code to reuse.

### Roadmap for item 3

| Phase | What to build | What to show before moving on |
| --- | --- | --- |
| A · Leaves · in review | Develop the outline, veins, surface, individual leaflets and opening motion from a shared recipe. Start with the three silhouettes above, then cover the full reference set. | A single rule change that can be followed from the folded leaf to maturity. A new combination that works without adding a species-specific drawing. |
| B · Stems · expanding | Grow successive nodes and attach leaves and side shoots. Vary taper, thickness, stiffness, texture and branching across the stem studies below. | The same leaf on contrasting stems. Old joints stay put on tip-growing shoots. Stems that extend from below lift the material already above the growing section. |
| C · Flowers · in review | Reuse the blade and fold controls for petals. Separate petal count, rings, symmetry and opening order from the arrangement of many flowers on a stem. | Four, five, six and twenty petals, then a cluster of small flowers. Keep Moonveil's late bud and opening motion as the benchmark. |
| D · Inheritance | Try paired variants, linked traits, blending, dominance and hidden traits. Distinguish mutation, a deliberate laboratory graft and pollination between compatible parents. | Related siblings with visible differences, a hidden trait returning in a later generation and a foliage swap that preserves the bloom. |
| E · Existing families | Express the nine studies with the shared instructions, one family at a time. Keep specialised motions and life cycles where needed. | Compare old and new at the same seed and ages, alone and in the garden. Check earlier saves and deterministic replay before switching over. |

Keep the two laboratory views, the existing plants and the saved daily garden working throughout. The original eleven priorities still apply. The leaf references are studies of form within item 3. Adding whole new species remains item 4.

## One growing stem

**Local experiment, 28 December.** **Plants → Stem study** grows a [soft, woody and twining stem](stem-habits.png) from one set of rules. Young leaves ride the growing tip and settle at their joints. Side shoots rise from a leaf joint. All are illustrative studies with no change to garden plants or saves.

**Reference revision, 28 December.** The customer supplied five pictures, of a spreading woody branch, birch twigs, a young plant, a hairy vine with a hooked tip and a spray of small flowers. The first [three habits](stem-habits-first.png) were revised towards the first four.

- **Woody** has slender grey-brown limbs, leaf tufts at the twig ends and [drops leaves from older wood](stem-growth.png).
- **Soft** is one smooth stem with alternate leaves and clear gaps between joints.
- **Twining** has hairs, coiling tendrils and a [hooked tip with folded young leaves](stem-vine-tip.png).
- Pear and birch join the leaf recipes. The stem study also offers lilac, willow, white oak and maple.

The flower spray is held for Phase C. It shows several upright spikes, each crowded with small cream bells which open from the base while the tips stay in bud.

The [original twining stem](stem-habits.png) grew without a support. The revision below adds a stake.

### Stem types to study

The customer asked to broaden the stem studies beyond Soft, Woody and Twining. Their eight suggestions lead the list. Use each example to isolate a growth motion, branching pattern or material that reads clearly in the gallery.

**First set in the lab.** Grass, Shrub, Runner and Tulip are in the stem picker. Compare the [four mature plants](stem-forms.png) with the [earlier poses](stem-forms-growth.png). Grass extends below existing joints, the shrub branches from four main stems, the runner adds two rooted crowns, and the first tulip study ended with a closed bud. The picker retains the current age when changing stems.

**Tulip review.** The customer noticed the leaves crossed through the stem. The leaf base now clasps the outer surface as it opens. See the [early, mature and side views](stem-tulip-clasp.png).

**Rose cane in the lab.** Compare [three stages of the original leafy cane](stem-rose.png). The lower cane rises first. Four side shoots emerge in succession from established leaf joints as the top arches over. Each leaf opens two pairs of toothed leaflets and a terminal leaflet. Check that the hooks stay in place as the cane thickens. See Phase C below for the flowering cane.

**Fern crown in the lab.** Compare [Early, Halfway and Mature](stem-fern.png). Each of the five fronds has a separate coil. The first stretch of stalk emerges before the lobed leaflets begin to open. The central frond opens last. Turn the mature fern sideways to see the shorter fronds arch forward.

**Twining revision in the lab.** Compare [Early, Halfway and Mature](stem-twining.png). The tip sweeps sideways, then climbs around a wooden stake. Three tendrils grow towards the wood and coil around it. The side shoots and the tip above the stake have free curls. The illustration uses a fixed stake. A climbing vine finding its own way through a neighbouring plant remains a garden experiment. The customer called the vine gorgeous.

**Flower stalks in the lab.** Compare [Delicate and Posy](stem-flower-stalks.png) at Halfway, Late and Mature. The delicate stalk rises upright, then the swelling bud bends the slender top over while the lower joints stay put. The posy sends up five short stalks in turn, with room between them to see each one. This early comparison shows the buds before the opening studies.

**Studies in the lab, 29 December.** [Leaves, Stems and Flowers](lab-studies.png) share a row above the portraits. Compare a [close view of the tulip](flower-study.png) with the whole plant under Stems. Both use the same petal motion.

**First Phase C flower, 29 December.** Compare [Tulip at Bud, Opening and Bloom](tulip-opening.png) and the [petals up close](tulip-petals.png). Three outer petals loosen before the three inner petals. The foot of each blade stays on the stem. Review the pause between rings and how much of the cup opens.

**Second Phase C flower, 29 December.** Compare [Delicate up close](delicate-opening.png) and [on its stalk](delicate-stalk.png). A pleated tube opens into a five-pointed bell. The flower picker keeps the current opening stage when comparing the bell and the two rings of the tulip.

**Third Phase C flower, 29 December.** Compare [one Posy bloom](posy-opening.png) and [five stalks opening in succession](posy-stalks.png). The same petal model can form Tulip’s two cups or Posy’s single ring of notched fans. The stalks control the order of flowering. At Opening, the first two are open, the third is unfolding and the final two are in bud.

**Fourth Phase C flower, 29 December.** Compare [one Forget-me-not](forget-me-not-opening.png) and the [whole spray](forget-me-not-stem.png). A moving curl carries pink buds at the tip. Lower flowers open first as the stem straightens behind the curl. Check how the sequence reads alongside Posy’s five separate stalks.

**Fifth Phase C flower, 29 December.** Compare [Daisy at Bud, Opening and Bloom](daisy-opening.png). The outer rays unfold first. Look down at the [disc](daisy-disc.png) to see the opening move from the outer spiral towards the centre. The customer liked the close-up. The whole plant and meadow still use their earlier models.

**Sixth Phase C flower, revised 30 December.** Compare [Rose at Bud, Reveal, Opening and Bloom](rose-opening.png). The customer’s six photos show pink between the upright sepals before the green tips turn out. Follow [the revised sequence](rose-reveal.png) from those first narrow gaps through a rounded cup to the bloom. View [the spiral from above](rose-spiral.png) to judge how much of the centre stays wrapped when the outer petals roll back.

**Rose on the cane, 30 December.** The customer approved the revised reveal. Compare [Buds, Opening and Bloom](rose-cane.png) in Stems. The leafy arch stays intact while the four side shoots carry roses at different angles and ages. Check the transition from the first two lower roses to the younger pair above them.

**Seventh Phase C flower, 30 December.** Compare [one Lilac flower](lilac-opening.png) with [the whole cluster](lilac-stem.png). The [University of Minnesota description](https://trees.umn.edu/common-lilac-syringa-vulgaris) informed the opposite leaves, tubular flowers and tapering cluster. [Oregon State](https://landscapeplants.oregonstate.edu/syringa) describes four lobes and two stamens. The lower branches open first in this illustration. Check how well the darker buds stand out against the pale flowers when turning the plant.

**Eighth Phase C flower, 30 December.** Compare [one Clematis opening](clematis-opening.png) with [the climbing shoot](clematis-stem.png). The [RHS description of ‘Nelly Moser’](https://www.rhs.org.uk/plants/57420/clematis-nelly-moser-el/details) informed the eight striped sepals and reddish stamens. [Kwantlen Polytechnic University](https://plantdatabase.kpu.ca/Plant/clnm) describes paired leaves with three leaflets and the use of leaf stalks for climbing. Check the grip during Climb and the three angles at Bloom.

**Ninth Phase C flower, 30 December.** Compare [the yellow head and seed globe](dandelion-flower.png), [the opening tufts](dandelion-seeds.png) and [the stalk lifting the seeds](dandelion-stem.png). The [University of Maine description](https://extension.umaine.edu/signs-of-the-seasons/indicator-species/dandelion-fact-sheet/) informed the rosette and cluster of ray florets. The [Wisconsin guide](https://fruit.webhosting.cals.wisc.edu/wp-content/uploads/sites/36/2016/02/Weeds-of-the-Cranberry-Marsh-Colquhoun-et-al-2009-WCB.pdf#page=30) describes the green bracts closing over the developing fruits. The lab stops at the intact globe.

**Suggested next study.** Revisit inheritance with the nine flower forms as references. Start with a visible comparison of two parents and their offspring at matching ages. Vary one inherited group at a time, beginning with the leaf outline and how it unfolds. Keep the existing studies as comparisons while adding stem and flower traits.

| Study | What to watch as it grows |
| --- | --- |
| Grass-like | A tuft sends up slim shoots from the base. Leaf sheaths wrap the stalk and new length pushes the older blade upward. |
| Vine | A searching tip reaches a support. Compare a stem that wraps around it with tendrils that curl after making contact. |
| Bushy shrub | Several stems start low and branch again, filling out a broad crown from the inside. |
| Delicate flower | A fine stalk rises and bends gently under a single flower or a few airy buds. Use it to compare flexibility and weight. |
| Small flower | Several short stems rise in succession from a compact leafy base. Keep the stalks visible between the leaves. |
| Tulip-like | One smooth, upright stem lifts a terminal bud above a few large leaves that clasp the stem. |
| Rose or bramble | Long canes arch and send up shorter leafy shoots. Curved prickles follow the cane as it extends. |
| Fern | Separate fiddleheads rise from a shared crown at staggered times. Each frond retains its own coil and unrolls along its stalk. |
| Bamboo-like cane | Segments extend between prominent rings. Short leafy branches emerge at selected joints. |
| Tree trunk and crown | A main trunk persists and thickens while branches divide into finer twigs. Compare its growth with the shrub's multiple stems. |
| Ground runner | A strawberry-like stem creeps sideways, takes root at a joint and raises a new leafy crown. |
| Underground runner | An iris-like rhizome travels sideways below the surface. New fans emerge at intervals. A soil cutaway makes the connection visible. |
| Rosette and bare stalk | A compact dandelion-like crown keeps its leaves at ground level. A separate stalk rises through the centre. |
| Flower spike or spray | An upright spike carries a sequence of short flower attachments. Repeating the spike on side branches gives the cream-bell spray from the reference. |
| Succulent stem | Thick, fleshy segments extend between ribs or constrictions. A new segment starts as a small bud on an existing one. |
| Arching or trailing stem | Long shoots spill over an edge. Compare how young tips rise while the older lengths hang under their own weight. |
| Aquatic stem | A long submerged stem carries leaves towards the surface. Use it to study support from water and how the stem follows the current. |

Use the shared recipe for spacing between joints, direction, branching depth, taper, stiffness and surface details. The growth point is a separate choice. A soft shoot can extend at the tip, a grass study can extend in short zones near the base, and a runner can make a new growing point where it roots. For botanical terms and reference diagrams, see the [NC State Extension guide to stems](https://content.ces.ncsu.edu/extension-gardener-handbook/3-botany) and [Washington State University's guide to stem forms](https://extension.wsu.edu/pnw-gardeners-handbook/basic-botany/). A fern frond's stalk is called a stipe. [Flora of Australia](https://www.dcceew.gov.au/sites/default/files/env/pages/c9f4fdbc-04a8-4929-84b1-62787e75362d/files/flora-australia-48-ferns-gymnosperrms-allies.pdf#page=30)

## What we have decided

- **[Speculative botany](speculative-botany.md).** Keep the physics familiar and let unusual forms emerge through development and inheritance. Use the reversible growth studies to compare each new rule with the plants we know.

- **A familiar view.** The garden opens at the same portrait viewpoint. Pinch to inspect details, peek around nearby leaves and return home easily. Roots, rocks and long-lived plants anchor the composition. Branches extending beyond the screen suggest a larger forest.
- **Natural materials, imaginary organisms.** Start with convincing joints, surface relief, weight, soft shadows and restrained colour. Reserve strong glow, glass-like tissue and iridescence for occasional discoveries. Judge the silhouette at phone size and the craftsmanship up close.
- **A garden that can live without us.** Time passes while the app is closed. Watering, pruning and encouraging a lineage are optional. No streaks, rewards for attendance or penalties for absence. Decay, dormancy and regeneration belong in the artwork.
- **A private, offline world.** Target an installable PWA on Firefox for Android with WebGL 2. Keep the world on the device. No account, server or continuous background process is needed.
- **Two ways to look.** The garden is the quiet home screen of the finished app. Keep the laboratory available for close inspection, experiments and breeding. Free rotation, trait sliders and accelerated time belong there.

## Where we are

The **Garden** tab plays a [reversible season](lab-blossom.png). The separate `?living` view opens a clearing that survives between visits. A daily simulation drives two inherited families, soil conditions, a tree and mushroom flushes. Preview the next 100 days or up to three years without changing the saved garden. See [results from 100 unattended gardens](unattended.md).

[Moonveil](moonveil.png) is our first **candidate** founder. The laboratory can generate a seeded 3D specimen, edit 21 traits and mutate plants during a session. We have [a family comparison](moonveil-family.png), [leaf detail](moonveil-leaf.png) and [night lighting](moonveil-night.png) as visual references.

[Silverfrond](silverfrond.png) is the second candidate, with 13 controls including a manual preview of [a fiddlehead unfurling](silverfrond-opening.png). The [two founders together](founders.png) are a composition study. Both families now have a playable **Grow** study. Open `?clearing` to see them in the first 3D clearing. The distant canopy is painted. The sprout button switches Moonveil between two ages. Earlier saved plants can still be opened. Sustained performance on a physical Android phone remains unverified.

## Earlier milestones

Use the [current priorities](#current-priorities) for the next steps. This table preserves the original review criteria.

| Stage | What we will build | How we will judge it |
| --- | --- | --- |
| 1 · Silverfrond and gallery ✓ | A fern, a family selector and a numbered gallery for both families. | Pick a favourite by its silhouette, open it in 3D and recover the same specimen after a reload. |
| 2 · Forest floor ✓ | Velvetmoss on rocks and roots, Whispergrass in irregular clumps and Dewcap mushrooms with gills and varied caps. | Each reads clearly at its intended scale. Dense patches stay responsive and show no obvious repeating grid. |
| 3 · First habitat · in review | One static, layered porthole with all five families, uneven ground, an old root, a light gap and a distant canopy. | Compare the clearing before and after a flower opens. Can we spot the change without a prompt? Can we still see into the scene after adding dense foliage? |
| 4 · Growth and time ✓ | Two lab timelines, a fourteen-morning preview, saved state and a daily clock. | Advance the same garden by a month in one jump and in daily visits. Both runs reach the same state. |
| 5 · A living garden · in review | Four planting sites, local light, moisture, nutrients, reproduction, inheritance, competition, decomposition and a dormant seed bank. | Run several unattended years. Shade changes what grows, lineages reappear, and a completely empty patch can recover. Review snapshots from sparse, crowded and declining periods. |
| 6 · Longer-lived neighbours and tending | Elderwood trees, Ambercoil climbers and optional touch controls for inspecting, pruning and watering. | A vine follows a branch. Pruning opens a light gap and changes what germinates. Its untended counterpart remains worth visiting. |
| 7 · First release | Open directly into the garden. Refine day and night, subtle motion, touch navigation, offline recovery and adaptive detail. | Install on Android, reopen offline after a simulated long absence, upgrade an existing save and inspect a dense garden comfortably. |

**First habitat scope.** Try a visible area roughly 40 cm wide by 80 cm tall with up to 4× inspection. Treat these as framing experiments. Use a fixed root and canopy for the first composition, then introduce living trees once we know what should remain visible. Use the two-founder portrait as a scale reference.

## Sapling and forest floor · 27 December

**Customer feedback.** The nine portraits appeared after reloading. The customer asked to continue with the agreed priorities.

**Local review of item 2.** Compare day 3 in the [earlier](sapling-earlier.png) and [revised](sapling-leaves.png) studies. New leaves travel with the tip, settle at their attachment points and unfold. The lower stem turns woody. Watch the [first forks](sapling-branches.png) and [pink flowers](sapling-blossom.png). The same tree can flower again without restarting growth in the living garden.

Dewcap rims open from [bells](dewcap-bells.png) to show their [gills](dewcap-gills.png). Velvetmoss spreads in patches before the upright tufts emerge. Whispergrass extends individual blades before raising stalks and seeds. Each rosette opens new leaves at the centre. These motions appear both in Plants and in the 120-day Garden study.

**Review suggestion.** Check the sapling from the first leaves through the forks, then watch the clearing fill in. Genetic variation, mutation, hybrids and cross-pollination are next in the agreed order.

## Two laboratory views · 27 December

**Customer feedback.** Make the two main choices studying one plant and watching a garden grow together. Keep the [eleven priorities](#current-priorities) in the agreed order.

**Local implementation of item 1.** The app opens on [three studies and nine portraits](lab-studies.png). Choose a plant for a [close-up](lab-fronds.png), or watch the [first bloom](lab-bloom.png) give way to a [second flower and tree blossom](lab-blossom.png). The numbered plantings are repeatable experiments. They use 120 illustrative days, a common viewpoint and a reversible clock. The editor remains available below the portraits. The persistent garden retains its separate calendar.

**Next review.** Watch the first planting at normal speed and check whether the quieter transitions are readable before starting item 2.

## Garden laboratory · 27 December

**Customer feedback.** Use the approved growth throughout the app. Focus on the garden laboratory for now and drop the need to save plants.

**Local changes.** Compare the [lab](garden-lab.png), [nine portraits](garden-lab-gallery.png) and [clearing](garden-lab-clearing.png). Grow leads the lab. Experiments last for the session. Earlier saved specimens remain available through the plant name. Removed the collection, crossing controls and alternate whole-plant growth paths. The living garden keeps its own storage and daily rules.

Moonveil now grows alternating pairs of leaves before budding, and Silverfrond releases its tightly coiled tip as each frond extends. Daisies and purple globes share the close-up growth sequence across the meadow. The field versions have fewer vertices and share repeated parts to limit rendering cost.

**Suggested check.** Test the full meadow on a physical phone during the fourteen mornings and a longer forecast.

## Meadow flowers · 27 December

**Customer feedback.** The customer found the revised Silverfrond much better and asked to continue. Earlier feedback concerned the angular daisies, the globe head appearing and shrinking on a bare stalk, and plants that inflated as a whole.

**Local experiment.** In [Daisies](daisy-leaves-first.webp), ten leaves form a low rosette. A curved stalk lifts a closed bud. Two layers of rounded petals open at different times around the disc and shed as the flower dries. The same motion works in all four colours. The [purple globe](globe-leaves-first.webp) starts with arching strap leaves. A green sheath parts as the upper flowers start to spread. Individual stalks carry the remaining flowers outward and stay extended as the petals dry.

**Review suggestion.** Compare the bud emerging from the leaves and the transition from sheath to flowers. The detailed models are for close inspection. Check the cost and legibility of any later garden changes with the full meadow on a phone.

## Silverfrond curl · 27 December

**Customer feedback.** Leave Moonveil as it stands for now. Apply the lessons from its growth study to other plants. The earlier request for Silverfrond was a tightly wound, almost round fiddlehead like the supplied photographs.

**Local experiment.** In the [comparison](silverfrond-tight-coil.webp), the lower fern starts just above the crown. The rib coils through more than three turns. The divided blades tuck along it, then open from the base toward the tip. On the [whole fern](silverfrond-fronds.png) each outer frond rises through the soil and unwinds on its own schedule. The same study is available for all three forms.

**Review outcome.** The customer preferred this tighter coil. It remains the gallery default for all three fern forms.

## Moonveil leaf arrangement · 27 December

**Customer feedback.** The [fuller leaves](moonveil-fuller-leaves.webp) felt closer, but the leaves seemed to appear in the same positions each time. The customer asked whether leaves often grow on different sides around the stem.

**Local experiment.** Moonveil already has paired leaves, so the [new version](moonveil-quarter-turn.webp) tries a [decussate arrangement](https://woodyplantstutorial.nres.illinois.edu/arrangement/arr-opposite.html). Each pair of true leaves lies across the stem at right angles to the pair below. The upper leaves continue this pattern. Their blades tilt up slightly, and the flower stalk leans forward above the last pair to clear the petals. The seedling, blade sizes and timing of the bloom carry over from the previous trial.

**Review outcome.** The customer chose to leave the [quarter turn](moonveil-from-above.png) in place for now. The change remains limited to Moonveil in the gallery.

## Moonveil leaf sizes · 26 December

**Customer feedback.** The opening moments still felt odd. The later growth looked good, with one exception. Each pair of leaves should reach at least the size of the pair below it.

**Local experiment.** The [revised seedling](moonveil-emergence.webp) lengthens as the hook straightens. The folded seed leaves open after they clear the soil and fall intact when spent. In the [comparison](moonveil-fuller-leaves.webp), the lower plant has longer and wider blades at successive levels. The stem curves farther behind the bloom to make space. The timing of the bud and flower is unchanged.

**Open question.** Do the first few days and the density of the upper leaves look right on the full plant?

## Leaves at the tip · 26 December

**Customer feedback.** The exposed stem looked like a worm moving ahead of the leaves. New leaves should appear at the top as the stem lengthens beneath them. The bud should come last. The customer especially liked the flower opening and wants that preserved.

**References.** The customer's seedling photographs show a bent shoot emerging and a folded pair of leaves above the open ones. See the [seedling emergence photos](https://propg.ifas.ufl.edu/04-seeds/03-germination/05-seedsgermination-patterns.html) and this [sunflower time-lapse](https://www.youtube.com/watch?v=ilo8Y02t6RA).

**Local experiment.** The [close-up](moonveil-sprout.webp) shows the first eight illustrative days. The [comparison](moonveil-leaves-first.webp) shows the previous shoot above the new one. The new leaves form together at the tip, separate as the stem below lengthens, then settle at their final positions. The last pair cups the bud before its stalk lifts it. From day 34 onward the flower motion is unchanged.

**Review outcome.** The customer liked the later motion and requested fuller leaves and a refinement to the start.

## Whole Moonveil · 26 December

**Customer feedback.** The customer found the second version of [the leaf study](leaf-study.webp) much better.

**Local experiment.** Both Moonveil forms in the gallery now have a [current and unfolding comparison](moonveil-comparison.webp). Leaves start at fixed nodes, with a slight delay between opposite blades. A short fourth pair of bracts breaks up the bare stretch below the flower. The bud begins after day 28, once the shoot and leaves have finished extending. The flower opens from day 34 and reaches the original bloom by day 43.

**Review outcome.** The flower opening worked well. The exposed growing tip led to the next experiment above.

## Leaf motion · 26 December

**Customer feedback.** Growth still looks like inflation. Moonveil's visible bud comes up while new leaves are appearing. The customer wants the leafy body established first. Silverfrond should start tightly wound into an almost spherical fiddlehead, as in the supplied photographs. The daisy looks angular, though that may suit it.

**Agreed order of review.** Start with [one Moonveil leaf](leaf-study.webp). The upper example uses the existing scaling and tilt. The lower one extends its central vein, opens the two sides in sequence along the blade and lets the tip relax last. The time scale is illustrative.

**Later work.** After the whole Moonveil review, study Silverfrond's winding and release, then the remaining species. Revisit the daisy's silhouette at garden scale.

## Gallery review · 26 December

**Customer feedback.** The customer preferred the earlier fern and found the other plants improved. They asked to inspect all current plants and their growth in an app gallery.

**Local change.** Restored the upper sequence in the [fern comparison](fern-comparison.webp), including its original stem, blades, winding and timing. Kept the new Moonveil, globe and small flowers. The [plant gallery](plant-gallery.png) opens nine growth studies with seventeen forms in total. The [opening globe](gallery-globe.png) and [cream daisy](gallery-daisy.png) use the same camera and Forest light in a 390 × 844 desktop browser viewport.

**Open question.** Do the isolated studies make it clear which transitions still look mechanical? The three illustrative ground cover sequences have no new daily simulation rules.

## Plant growth · 26 December

**Customer feedback.** The globe appeared on a stick and shrank away. The white flower started with convincing leaf pairs and then grew like a stick too. The fern still did not roll out like a leaf. The daisies and other small flowers never changed.

**Earlier comparison.** All three use a 390 × 844 desktop Chromium viewport. The lab clips crop empty space. The garden clip shows the full portrait.

1. [Silverfrond, earlier and revised](fern-comparison.webp) follows the same founder in Forest light at lab ages 0–48. The lower frond hinges each pinna at its base. Watch the first pairs turn out of the coil while the tip is still wound.
2. [Moonveil, from leaves to flower](moonveil-shoot.webp) follows the founder in Forest light. Smaller blades part in pairs under the lifting bud. Low forks take the place of the higher pairs on multi-headed plants.
3. [Living garden, days 1–14](meadow-days.webp) uses Daylight and seed 873312. Follow the green bud above the small cream flowers on day 3 into the purple globe on day 6, then the dry spokes on day 11. Watch the daisies below the old root through the same mornings.

## Growth study · first review

We brought part of stage 4 forward to test development before adding more families. Open **Grow** on a founder, mutant or cross. Each family has a distinct [development algorithm](../src/botany/growth.ts). See the [design and remaining work](speculative-botany.md).

**Customer review, 23 December** — Keep the [opening bud](moonveil-bud.png), [flowers of different ages](moonveil-growth.png) and [ripe capsule](moonveil-capsule.png) together as the Moonveil reference sequence. For the [fern](silverfrond-growth.png), check the timing of the central curl against the new fronds at the sides.

**Moonveil follow-up** — The first version stretched the mature stem too early and let flowers intersect leaves. Watch the [seed leaves](moonveil-seed.png), [second pair](moonveil-pair.png), [emerging stem](moonveil-stem.png) and [open bloom](moonveil-bloom.png). The stem now grows past fixed pairs. Reserve room for the flower to nod and turn the upper leaves at their joints. Keep the approved opening motion. Measured vertical separation between attached petals and foliage in 950 sampled poses across 19 specimens. Falling petals and collisions with neighbouring plants still need their own treatment.

**Silverfrond follow-up** — The first spiral held tiny leaflets that grew as they came free. That still looked like growth. The [revised animation](silverfrond-unrolling.webp) winds the whole blade into the roll. Choose **Grow → Follow curl** to follow the same leaflets around the spiral and see the outer layer peel away. **Whole fern** restores the surrounding fronds at the same age. The manual opening control and the clock use the same deformation. Check that points in the wound section maintain their spacing as they turn and that fully released leaflets stay in place.

**Verified** — Checked the built PWA in desktop Chrome with software WebGL at a 390 × 844 viewport. Tested playback, pause, scrubbing, replay, drought, watering, the four-flower form, all three fern forms, offline reload and preservation of the current genome. Age and water adjustments are temporary. The [living garden](unattended.md) now handles pollination, reproduction, competition and time away separately.

The earlier fern study has stills at days [14](silverfrond-day14.png), [23](silverfrond-day23.png), [34](silverfrond-day34.png), [44](silverfrond-day44.png) and [53](silverfrond-day53.png). The [December 23 animation](silverfrond-unrolling.webp) documents the previous motion.

## First habitat · in review

Open **Garden** or load the app with `?garden`. Inspect the rock, grass and mushrooms by name. Tap **Garden** to return to the original view. The sprout toggles Moonveil between days 29 and 43. The scene uses the two founders and keeps the background fixed so we can judge the change. The three new neighbours have repeatable shapes and positions. They still need genomes and life cycles.

- [x] **Velvetmoss.** The customer chose [Tufts](velvetmoss-Tufts.png) on 23 December. Keep this as the default. The taller shoots leave exposed rock between patches. Keep [Carpet](velvetmoss-Carpet.png) and [Cushions](velvetmoss-Cushions.png) as alternatives under the same light. Surface slope and pockets of moisture influence where the shoots cluster.
- [x] **[Whispergrass](whispergrass.png).** Clumps vary in height and lean. A slight breeze moves the blades and seed heads unless reduced motion is enabled.
- [x] **[Dewcap](dewcap.png).** Two groups of mushrooms have individual stems, caps and ridged undersides. The main cluster sits on raised ground behind the root.
- [x] Checked the production preview in headless desktop Chrome with software WebGL. Compared the three moss forms and two flower stages at 390 × 844, checked desktop framing at 1220 × 800, returned to Grow and reloaded the garden offline at 320 × 640.
- [ ] Review the composition on the target phone. Can we recognise this patch by the rock and root while the flower is closed? Check sustained frame times, rotation and shadow quality on Firefox for Android.

**Rendering check before adding the meadow** — The full clearing at 390 × 844 drew 391,288 triangles with Tufts, 412,092 with Cushions and 454,204 with Carpet. In a desktop Chrome development run, building the scene took about 424 ms before the first frame. Across 12 small zoom changes per form, the median interval between animation callbacks was about 17 ms with cached shadows. One interval reached 384 ms. This measures browser scheduling and excludes a physical phone's display and thermal limits.

For the composition before the meadow was added, compare the [early clearing with a bud](forest-floor-bud.png) and [the open flower](forest-floor.png) against the daylight study below.

## Colour and light · winter garden study

The four reference photos suggest a garden that feels like stepping into summer on a dark winter morning. Keep the greens varied and make the strongest colours local. Leave enough shade for sunlit edges to stand out.

- On the fern, let new green catch warm daylight above the cooler mature leaves. Keep the surface matte.
- Give [Dewcap](daylight-dewcap.png) a slender russet stem, a pleated bell and cream gills that catch light beneath the rim.
- Repeat purple globes at different heights. Build each from six-pointed florets along radial stalks. Scatter smaller honey, cream, rose and cornflower blue flowers in drifts around the edges.
- Keep the centre clear for Moonveil to open. Compare [Daylight](daylight.png), [Forest](meadow-forest.png) and the [wide view](daylight-wide.png). Leave the camera still while the grass moves.

The [meadow](../src/botany/meadow.ts) is a repeatable 3D planting study. In the local living garden the globe heads respond to moisture and the small flowers follow staggered 10–13 day cycles. Neither has a heritable genome yet. The more distant plants are painted into the background. Garden starts in Daylight and the laboratory starts in Forest. Both views keep independent lighting for the session.

At 390 × 844 in desktop Chrome with software WebGL, the meadow adds six instanced meshes. The clearing now draws 527,728 triangles with Tufts and 590,644 with Carpet. Revisit detail levels after measuring real Android hardware.

## Fourteen mornings · visual review complete

Choose **Garden → 14 mornings** or open `?mornings`. Look for a change before opening each hint. The [first morning](first-morning.png) is the baseline. Compare the [whole sequence](mornings.png) after the first pass.

The [timing model](../src/botany/mornings.ts) samples a fixed starting population by elapsed day. [The preview](../src/botany/fortnight.ts) reuses the laboratory poses, stages two mushroom flushes and opens the globe heads at different times. The second Moonveil is an existing seed generated by the mutation algorithm. The [sapling](../src/botany/sapling.ts) grows from fixed nodes and blossoms towards the end. This preview stays repeatable. The [daily simulation](../src/botany/world.ts) handles environmental feedback and reproduction in the saved garden.

**Daily discovery.** Each morning the player should be able to spot at least one interesting change from the usual phone view. Even a tree should reach its full garden size within about two real weeks. It can then stay familiar for months as it branches, flowers and changes the shade beneath it.

These were the first timing targets in the player's time. Conditions can alter development in the living garden. The laboratory's 72 illustrative days remain a way to describe development.

| What the player sees | First timing to try |
| --- | --- |
| A group of Dewcaps appears beside the root | Emerge overnight and stay visible for 2–3 days |
| A Silverfrond curl opens | Unroll over 1–2 days, with neighbouring fronds starting at different times |
| Moonveil flowers | Open 3–4 days after sprouting and hold the bloom for 2–3 days |
| A tree changes the clearing | Form a young crown in the first week and reach full size by day 14 |

Start with several ages already present. Stagger changes across the clearing so an opening flower, spreading frond or new cluster is easy to see while other plants rest. Keep the clock running between visits. Reopening the app should never cause an event or reroll the garden.

- [x] Preview fourteen consecutive mornings at phone size. Keep the light, grass and camera fixed between steps. Test stepping, jumping, replay, hidden controls, hints, returning to the laboratory and offline reload in desktop Chrome. Check backward seeking against the same morning reached in sequence.
- [x] The customer liked the appearance of the fourteen mornings and wanted to move on to the persistent garden.
- [ ] Review the rhythm in the living garden. If a day feels empty, check both timing and whether the change is hidden behind another plant.

## Returning to the clearing

- [x] Save the clearing and local date in IndexedDB independently of laboratory specimens.
- [x] Let Moonveil and Silverfrond age while the app is closed. Verify one month away and a month of daily visits produce the same result.
- [x] Verify offline return, a second reload on the same day and forecast isolation. Keep incompatible saves untouched and display a temporary garden when storage fails.
- [x] Publish the [phone build](https://abuursaminor.github.io/tamaguchigarden/?living). Upgrade IndexedDB to schema 2 while preserving both earlier layouts. Verify fresh storage, legacy plants and existing gardens in desktop Chrome.
- [ ] Complete the [Firefox for Android checks](engineering.md#phone-check) on a physical device.
- [ ] Before changing the version 1 world payload, add and test a migration. The database upgrade left that payload unchanged.
- [ ] Review the quieter days, recovery after drought and overlapping flowers before expanding the number of planting sites.

## Completed milestone — Silverfrond and gallery

### 1A · Make room for a second family

- [x] Preserve the current Moonveil screenshots and example genomes for comparison. Add a family identifier and data version. Load existing untagged specimens as Moonveil, including saved parents.
- [x] Separate shared seed, lineage and generation data from family-specific traits in [the genome model](../src/botany/genome.ts). Let each family supply its founder, controls, growth rules and inheritance groups.
- [x] Reuse curved stalks, attachment points, blade surfaces and lighting from [foliage](../src/botany/foliage.ts), [specimen construction](../src/botany/specimen.ts) and [tissue materials](../src/rendering/tissue.ts). Extract each part when both families need it.

### 1B · Grow Silverfrond

- [x] Start with one arched frond. Place paired, tapered leaflets along its central stalk. Vary their spacing, angle and size from base to tip.
- [x] Allow the same rule to subdivide a leaflet again. Cap subdivision depth and total geometry. Compare a broad blade, a feathered frond and a lace-like frond at the same scale.
- [x] Grow several fronds from a crown. Include a curled young tip, mature green fronds and subtle bronze ageing. Use a controllable stage for now so we can inspect the unfurling before building the clock.
- [x] Check the underside, leaflet joints, shadows and silhouette against Moonveil. Record frame times and geometry counts for a typical fern and the densest allowed fern.

### 1C · Put the family in the customer's hands

- [x] Switch families without losing the current specimen. Generate 16 numbered siblings from a repeatable batch seed. Render thumbnails in batches and open only the selected specimen in the live viewer.
- [x] Let the customer bookmark, mutate, reopen and cross compatible specimens. Start with crosses within a family. Keep the parents intact and explain unavailable crosses.
- [x] Test repeatability, trait bounds, older saves and offline reload. Confirm that Moonveil still looks familiar and that the busiest fern fits the phone view.

**Customer review, 23 December** — The customer chose 03, Lace, from the [three studies](silverfrond-studies.png) and wanted to keep all 16 [first-batch siblings](silverfrond-gallery.png). The group looked realistic but too glossy. We reduced the highlights and treated silver as a band of pigment. The curled tip stood out as a favourite detail, so we kept it prominent and put its opening control first. The [reference genomes](founders.json) preserve both founders and all 16 choices independently of browser storage.

**Material follow-up** — Keep [all three forms](silverfrond-matte.png). The first reduction still looked glossy, so the fern now uses diffuse light and cast shadows, with softer silver bands and less contrast on the smallest veins. Lace remains the founder.

**Rendering check** — At 390 × 844 in desktop headless Chrome with software WebGL, the founder used 65,580 triangles, a dense lace form with 9 fronds and 22 pairs used 72,300, and the maximum feathered form with 9 fronds and 23 pairs used 85,220. Across 20 zoom updates per specimen the median interval was about 17 ms, including browser scheduling. One cold update took 951 ms. These measurements cover a single specimen with cached shadows. Test rotation, initial load and sustained performance on physical Firefox Android separately.

## How we grow the collection

Design families around differences in how organisms grow. Use inheritance to explore hundreds of related forms. A new family earns its place by adding a distinctive silhouette, a reusable growth rule or a new role in the habitat.

| Later candidate | What it lets us explore |
| --- | --- |
| Frostspire · conifer | Needle clusters, cones and layered branches |
| Jadeheart · succulent | Fleshy volumes and water storage |
| Ghostwing · orchid | Bilateral symmetry and specialised petals |
| Suncrest · rosette | Spiral packing and overlapping leaves |
| Unnamed imaginary organisms | New combinations of membranes, branching and unusual materials |

Revisit this order after the habitat review. A missing ground layer or a weak silhouette is a better reason to choose the next family than a target species count.

## Engineering checks throughout

- **Reproducibility.** Keep the genome, individual seed and growth history separate. Lab mutations deliberately make large changes. Natural offspring should usually resemble their parents, with occasional structural surprises. Test dormant traits separately from dormant seeds.
- **Time and persistence.** Keep simulation independent of React, Three.js and frame rate. Advance in fixed simulation steps with seeded events. Save the world, clock and pending events in IndexedDB. Migrate the current local collection before retiring its storage format. Compare short visits with long absences using identical seeds and interventions.
- **Performance.** Aim for sustained 30 fps on a representative Android phone. Measure frame times, memory and battery behaviour in dense scenes. Reuse geometry, reduce distant detail and pause hidden rendering. Changing visual quality must leave evolution unchanged.
- **Review and testing.** Use the [development checks](../README.md#development), build and lint throughout. Keep comparable portrait screenshots and record device, seed, lighting and elapsed time. After each review, update this plan with decisions, remaining uncertainties and the next visible result.
