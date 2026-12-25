# Tamaguchi Garden project plan

Updated 25 December 2026 · A living garden published for phone testing

See the [session handoff](handoff.md) for the latest review and the [engineering guide](engineering.md) for the published build, tests and saves.

**The moment we are designing for** — You open the garden after six months. You recognise the bend in an old root and the clearing beneath a fern. A flower you have never seen before has opened there.

Our first big test is whether that moment works in one small patch of forest. Compare [the morning before](daylight-bud.png) with [the first bloom](daylight.png). The rock, roots and neighbouring plants stay in place.

## What we have decided

- **[Speculative botany](speculative-botany.md).** Keep the physics familiar and let unusual forms emerge through development and inheritance. Bring a reversible growth study forward into the laboratory to test the first two families before building the habitat.

- **A familiar view.** The garden opens at the same portrait viewpoint. Pinch to inspect details, peek around nearby leaves and return home easily. Roots, rocks and long-lived plants anchor the composition. Branches extending beyond the screen suggest a larger forest.
- **Natural materials, imaginary organisms.** Start with convincing joints, surface relief, weight, soft shadows and restrained colour. Reserve strong glow, glass-like tissue and iridescence for occasional discoveries. Judge the silhouette at phone size and the craftsmanship up close.
- **A garden that can live without us.** Time passes while the app is closed. Watering, pruning and encouraging a lineage are optional. No streaks, rewards for attendance or penalties for absence. Decay, dormancy and regeneration belong in the artwork.
- **A private, offline world.** Target an installable PWA on Firefox for Android with WebGL 2. Keep the world on the device. No account, server or continuous background process is needed.
- **Two ways to look.** The garden is the quiet home screen of the finished app. Keep the laboratory available for close inspection, experiments and breeding. Free rotation, trait sliders and accelerated time belong there.

## Where we are

**Garden → Living garden** opens a clearing that survives between visits. A daily simulation drives two inherited families, soil conditions, a tree and mushroom flushes. Preview the next 100 days or up to three years without changing the saved garden. See [results from 100 unattended gardens](unattended.md).

[Moonveil](moonveil.png) is our first **candidate** founder. The laboratory can generate a seeded 3D specimen, edit 21 traits, mutate and cross plants, and save favourites locally. We have [a family comparison](moonveil-family.png), [leaf detail](moonveil-leaf.png) and [night lighting](moonveil-night.png) as visual references.

[Silverfrond](silverfrond.png) is the second candidate, with 13 controls including a manual preview of [a fiddlehead unfurling](silverfrond-opening.png). The [two founders together](founders.png) are a composition study. Both families now have a playable **Grow** study. Choose **Garden** to see them in the first 3D clearing. The distant canopy is painted. The sprout button switches Moonveil between two ages. Saved specimens stay the same age. Sustained performance on a physical Android phone remains unverified.

## Roadmap

The order below is proposed. Each stage ends with something we can actually look at or test.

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

## Growth study · first review

We brought part of stage 4 forward to test development before adding more families. Open **Grow** on a founder, mutant or cross. Each family has a distinct [development algorithm](../src/botany/growth.ts). See the [design and remaining work](speculative-botany.md).

**Customer review, 23 December** — Keep the [opening bud](moonveil-bud.png), [flowers of different ages](moonveil-growth.png) and [ripe capsule](moonveil-capsule.png) together as the Moonveil reference sequence. For the [fern](silverfrond-growth.png), check the timing of the central curl against the new fronds at the sides.

**Moonveil follow-up** — The first version stretched the mature stem too early and let flowers intersect leaves. Watch the [seed leaves](moonveil-seed.png), [second pair](moonveil-pair.png), [emerging stem](moonveil-stem.png) and [open bloom](moonveil-bloom.png). The stem now grows past fixed pairs. Reserve room for the flower to nod and turn the upper leaves at their joints. Keep the approved opening motion. Measured vertical separation between attached petals and foliage in 950 sampled poses across 19 specimens. Falling petals and collisions with neighbouring plants still need their own treatment.

**Silverfrond follow-up** — The first spiral held tiny leaflets that grew as they came free. That still looked like growth. The [revised animation](silverfrond-unrolling.webp) winds the whole blade into the roll. Choose **Grow → Follow curl** to follow the same leaflets around the spiral and see the outer layer peel away. **Whole fern** restores the surrounding fronds at the same age. The manual opening control and the clock use the same deformation. Check that points in the wound section maintain their spacing as they turn and that fully released leaflets stay in place.

**Verified** — Checked the built PWA in desktop Chrome with software WebGL at a 390 × 844 viewport. Tested playback, pause, scrubbing, replay, drought, watering, the four-flower form, all three fern forms, offline reload and preservation of the current genome. Age and water adjustments are temporary. The [living garden](unattended.md) now handles pollination, reproduction, competition and time away separately.

The earlier fern study has stills at days [14](silverfrond-day14.png), [23](silverfrond-day23.png), [34](silverfrond-day34.png), [44](silverfrond-day44.png) and [53](silverfrond-day53.png). Use the [revised animation](silverfrond-unrolling.webp) as the motion reference.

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

The [meadow](../src/botany/meadow.ts) is a repeatable 3D planting study. In the living garden the globe heads now cycle through flowering, while the small flowers remain scenery. Neither has a heritable genome yet. The more distant plants are painted into the background. Garden starts in Daylight and the laboratory starts in Forest. Both views keep independent lighting for the session.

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
