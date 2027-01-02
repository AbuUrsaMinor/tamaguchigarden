# Engineering guide

Start with the [handoff](handoff.md) for product decisions and the [README](../README.md) for controls. These notes describe the December 2026 build.

## Run and verify

Use Node 22.20 (the tested version) and npm. On a fresh checkout run `npm ci`, then `npm run dev`. Use the printed URL including `/tamaguchigarden/`. The project is a client-side React, TypeScript, Vite, Tailwind v4 and Three.js app. WebGL 2 is the rendering baseline. No server credentials or external data are required for gameplay.

Run these from the repository root. The root TypeScript project uses references, so check the application explicitly too. The [Tailwind migration notes](installation_tailwind.md) are historical.

```sh
npm run lint
node node_modules/typescript/bin/tsc -p tsconfig.app.json --noEmit
node --experimental-strip-types --test tests/*.test.mjs
node --experimental-strip-types tests/observe.mjs
npm run build
npm run preview -- --host 127.0.0.1 --port 4183 --strictPort
```

Open [the local production preview](http://127.0.0.1:4183/tamaguchigarden/?living) while preview is running. Use a disposable browser profile for migration, clock and cache experiments. Let the service worker activate online before testing an offline reload.

The sandbox build has 174 passing tests. The observation script runs 100 repeatable gardens for up to 1,095 days. Compare [these statistics](unattended.md) after changing the simulation. Reference screenshots use world seed `873312`. In a model test use `advance(startWorld(873312), day - 1)` for a numbered day. New browser gardens choose their own seed.

## Entry points and clocks

| URL at the project base | State and time |
| --- | --- |
| No query or `?gallery` | [Plants](stock-gallery.png) opens the 24 stock portraits. Choose a plant or switch to Garden. |
| Sandbox seed tray | [Packets](../src/botany/seedTray.ts) link persistent keys to gallery entries, stages, terminal poses, sizes and suggested settings. [Sandbox rendering](../src/rendering/flowerbed.ts) runs a separate gallery clock per individual. Keep the existing keys when changing labels, order or presentation. [Tray tests](../tests/seedTray.test.mjs) check stock coverage, save round trips, stages and root positions. |
| Mixed pond banks | The [landscape](../src/botany/landscape.ts) derives a shared curve from the two adjacent sections. Its signed distance drives the water mask, [terrain height](../src/rendering/terrain.ts), taps and placement. The pond mesh extends by up to `pondReach` into adjoining land. Keep the camera margin in sync. [Landscape tests](../tests/landscape.test.mjs) compare mesh edges and dry sites after expansion. |
| Sandbox reflections | [Pond renderer](../src/rendering/pond.ts) mirrors the camera across the tilted water plane, clips submerged geometry and excludes controls. [Garden lighting](../src/rendering/gardenLight.ts) caches the shaded scene with openings at the waterline. The renderer reuses that image and the reflected bank for surface animation until a scene or view change. Touch coordinates stay in garden space. Reduced motion keeps a static reflection. [Tests](../tests/pond.test.mjs) cover alignment, clipping and depth order. |
| [?sandbox](https://abuursaminor.github.io/tamaguchigarden/?sandbox) | [Sandbox](../src/Sandbox.tsx) uses [placement and growth](../src/botany/flowerbed.ts) and [individual picking](../src/rendering/flowerbed.ts). [Landscape](../src/botany/landscape.ts) assigns signed addresses around the original screen and defines the shoreline and rock sites shared by placement and [terrain](../src/rendering/terrain.ts). The viewer keeps a window around the camera, with a margin for neighbouring scenery. [Landscape tests](../tests/landscape.test.mjs) cover joins, expansion order, dry banks, migration and undo. Each plant stores the local calendar day it was sown. A preview shifts the viewing date by 0–10 days without writing. [Tests](../tests/flowerbed.test.mjs) cover persistence, placement, growth and overlapping plants. |
| `?garden` | [Garden](garden-border.webp) runs 120 illustrative days. [Planting and timing](../src/botany/gardenStudy.ts) use a zero-based seed displayed as No. 1 onward. Playback uses absolute age independently of the date. |
| `?edit` | Plant editor. **Grow** samples ages 0–72 in roughly 36 seconds for Moonveil or 24 for Silverfrond. Edits are temporary. |
| `?gallery=…` | The [stock list](../src/botany/stock.ts) links portrait slugs to models, stem variants and flower close-ups. The [catalogue](../src/botany/catalogue.ts) defines the forms and age ranges. The [portraits](../public/plants/) are 240 px WebP captures from the detached viewer using `showPlant` and `thumbnail()`. Stem portraits use the selected stem index at age 1, except Dandelion at 0.64. For the new captures the square camera spans 5.38 units around y = 0.27, or −0.5 for Runner. |
| `?gallery=moonveil` (local) | [Seedling](../src/botany/seedling.ts) hands off to the main stem at day 4. [Foliage](../src/botany/foliage.ts) sets the quarter turns and curved flower stalk for both still and moving [specimens](../src/botany/specimen.ts). |
| `?gallery=silverfrond` (local) | [Fern](../src/botany/fern.ts) uses the [tight spiral](../src/botany/unfurl.ts) in all views. The rib keeps its length as the frond unrolls. |
| `?gallery=daisies` and `?gallery=globe` (local) | [Meadow study](../src/botany/meadowStudy.ts) builds the close-ups and lightweight field versions. [Meadow](../src/botany/meadow.ts) batches the flexible leaves and stalks and instances repeated flower parts across the clearing. |
| `?gallery=breeding` | [Families](../src/Breeding.tsx) default to Rose. Append `&plant=tulip` or another stock slug. [Breeding](../src/botany/breeding.ts) pairs the current lab program with one of three same-species parents. [Stock checks](../tests/breeding.test.mjs) cover all 72 starting crosses and rewind. [Rose checks](../tests/roseInheritance.test.mjs) cover paired edits and ivory. |
| `?gallery=sapling` and `?gallery=rosette` | [Sapling](../src/botany/sapling.ts) and [meadow](../src/botany/meadow.ts) share [unfolding poses](../src/botany/unfoldLeaf.ts) through instanced morph targets. Check the texture weights as well as the instance matrices on rewind. |
| `?gallery=dewcap`, `?gallery=whispergrass` and `?gallery=velvetmoss` | [Undergrowth](../src/botany/undergrowth.ts) handles bell opening and grass development. [Forest floor](../src/botany/forestFloor.ts) prepares a growth function for the main rock after selecting a moss habit. |
| `?gallery=leaf` (local) | Choose among fourteen recipes and the Moonveil comparison. Append `&leaf=maple` for a starting form. See [Organ studies](#organ-studies). |
| `?gallery=stem` (local) | Compare 15 forms from shoot to maturity. Append `&stem=runner` for a starting form. See [Organ studies](#organ-studies). |
| `?gallery=flower` (local) | Compare nine close views. Append `&flower=dandelion` for a starting form. See [Organ studies](#organ-studies). |
| `?clearing` (local) | Repeatable clearing with the founders. Toggle the bud and bloom, inspect the forest floor or compare lights. |
| [?mornings](https://abuursaminor.github.io/tamaguchigarden/?mornings) | Fourteen authored mornings with a fixed population. Starts over on entry. The second Moonveil comes from mutation seed `699604986`. |
| [?living](https://abuursaminor.github.io/tamaguchigarden/?living) | Persistent day 1 onward. **Field notes** shows the current state. One step per new local date, including missed dates. |
| [?simulate](https://abuursaminor.github.io/tamaguchigarden/?simulate) | Opens or resumes today's actual garden first. **Fast-forward** then explores a copy. **Today** returns without committing forecast days. |

The lab uses one [border layout](../src/botany/border.ts) and one [camera](../src/rendering/gardenCamera.ts). The view clamps to the soil and shifts the wider canopy at 18% of the foreground speed. Each drag locks to its first clear axis after five pixels. The camera turns inwards with horizontal position and tilts independently from a level view to about 49 degrees. The season, terrain and shadows remain in world coordinates. Keep the wide layout specific to the numbered lab gardens. [Border tests](../tests/border.test.mjs) cover sky and soil at both limits, moss growth, grass placement and the two ends of the planting.

[Garden lighting](../src/rendering/gardenLight.ts) uses one fixed 1024 × 1024 shadow map with percentage-closer filtering for the whole border. Growth updates the map. A camera move reuses it. The garden renders into a multisampled colour and depth buffer capped at 1.35 million pixels. One screen-space ambient occlusion pass samples eight opposing pairs at two distances, scaled by the orthographic view height. It discounts distant layers and preserves the alpha needed by the painted canopy. The tissue shader converts its display-space pigments to linear light for this pass. [Light tests](../tests/gardenLight.test.mjs) check projection coverage and restoration of the previous settings. Compare [the three lighting stages](garden-light.webp) and [fern detail](garden-contacts.webp). Check memory use, fine grass edges and frame times on a phone.

[Morning mist](../src/rendering/gardenMist.ts) shares the ambient occlusion pass. It reconstructs viewing rays in bed coordinates and samples the air eight times up to the visible surface. Each sample checks the existing packed sunlight depth map and a 320 × 96 canopy mask. The same mask projects patches of light onto visible surfaces. The sun uses the Three.js PCF shadow map format. A change to the shadow filter or storage format needs a matching change to the depth lookup. [Compare clear, mist and sunbeams](garden-mist.webp) at day 43. The light test also projects a stem through each camera pose and checks the corresponding shadow lookup.

The date is computed from local year, month and day via `Date.UTC` divided by 86,400,000. This counts calendar boundaries across daylight saving changes. A backward clock leaves the existing save alone. Refresh on entry, visibility return and local midnight while visible. Nothing runs in the background when closed.

The forecast includes today at offset zero. Playback advances the display by 1, 5 or 14 days for spans of 100, 365 or 1,095 days, with checkpoints every 30 days. Every simulation day still runs. Keep random draws independent of rendering, scrolling, reloads and visit frequency. A change to the order of random draws can change a whole lineage.

## Where to make changes

| Concern | Files and responsibilities |
| --- | --- |
| App and controls | [App](../src/App.tsx) keeps the editor and older garden modes. [Laboratory](../src/Laboratory.tsx) switches between individual plants and a numbered garden. [Plant gallery](../src/PlantGallery.tsx), [Siblings](../src/Gallery.tsx), [Growth](../src/Growth.tsx) and [LivingGarden](../src/LivingGarden.tsx) handle the studies, field notes, clock refresh and playback. |
| Organ studies | [Organ study definitions](../src/botany/organStudies.ts) assign builders, stage overrides and display settings to stems and flowers. [Catalogue](../src/botany/catalogue.ts) provides default timelines and exhibit construction. [Leaf recipes](../src/botany/leafRecipe.ts) specify leaf forms. |
| Laboratory DNA | [program](../src/botany/program.ts) defines all 24 stock recipes and the common interpreter. Each entry has a species key. The stem and flower builders use the same expression for the whole plant and its close-up. [Inherited leaves](../src/botany/inheritedLeaf.ts) apply the expression to the local blade recipe. [Stock tests](../tests/stock.test.mjs) compare organ counts between views. [DNA controls](../src/Dna.tsx) edit copies in the laboratory. [The growth program notes](speculative-botany.md#growth-programs-in-the-laboratory) describe the graft slots. |
| Inheritance and development | [genome](../src/botany/genome.ts) defines families, traits, seeded variation and crosses. [growth](../src/botany/growth.ts) samples organ poses. [unfurl](../src/botany/unfurl.ts) winds fern geometry. See [the design notes](speculative-botany.md). |
| Plant geometry | [specimen](../src/botany/specimen.ts), [fern](../src/botany/fern.ts), [foliage](../src/botany/foliage.ts) and [surfaces](../src/botany/surfaces.ts) build stems, blades and flowers. |
| Habitat and preview | [forestFloor](../src/botany/forestFloor.ts), [undergrowth](../src/botany/undergrowth.ts), [meadow](../src/botany/meadow.ts) and [sapling](../src/botany/sapling.ts) build the setting. [mornings](../src/botany/mornings.ts) supplies study timing and [fortnight](../src/botany/fortnight.ts) applies either the fourteen mornings or the lab season to a shared scene. |
| Numbered border | [Border plants](../src/botany/borderPlants.ts) places the 15 stock stems in addition to the original nine plants. No. 1 uses the reference layout. Other numbers use a dedicated seed drawn after the existing planting values. Each row has an even number of compatible sites. Adjacent garden numbers swap the two pools of sites, and the runner has its own two strips of soil. The season day maps onto each stem’s normalised age. The border flag on nested study clocks allows smaller leaf, stem and petal grids. The [border test](../tests/border.test.mjs) checks the stock list, ground, DNA and replay. |
| Daily life | [world](../src/botany/world.ts) owns the population, weather, competition, reproduction, decay, validation and mapping from development to lab poses. [calendar](../src/botany/calendar.ts) resumes and forecasts. Both run without WebGL. [gardenStore](../src/gardenStore.ts) handles IndexedDB. |
| Rendering | [viewer](../src/rendering/viewer.ts) manages cameras, input, lighting and rendering. [living](../src/rendering/living.ts) updates the scene from a world and disposes meshes. [tissue](../src/rendering/tissue.ts), [soil](../src/rendering/soil.ts) and [atmosphere](../src/rendering/atmosphere.ts) handle appearance. |
| Offline app | [main](../src/main.tsx) registers the production worker. [Vite config](../vite.config.ts) sets the base, manifest, Workbox precache and navigation fallback. |

## Organ studies

The picker keeps the current illustrative age while changing forms. Pass the selected variant to `profile` to read its timeline.

### Leaf study

[Leaf study](leaf-laboratory.md#local-review) uses [fourteen recipes](../src/botany/leafRecipe.ts). Append `&leaf=maple` or `&leaf=grass` to select an initial style. The [closed blade grid](../src/botany/bladeStudy.ts) supports central ribs, [radial fans](../src/botany/fanBlade.ts), [basal growth](../src/botany/grassBlade.ts) and [openings](../src/botany/leafWindows.ts). [Compound leaves](../src/botany/compoundLeaf.ts) reuse individual blades and the fern coil. **Moonveil** opens the [paired study](../src/botany/leafStudy.ts).

All fourteen recipes use [surface traits](../src/rendering/leafSurface.ts) in the shared tissue shader. Willow, lilac and succulent use the optional fine vein network. Monstera window positions are signed gaps between adjacent lateral veins. Build a fresh grid if changing the window list. Pigment and network coordinates stay fixed during a seek. No storage or world clock is involved.

### Stem study

[Stem plan](../src/botany/stemRecipe.ts) fixes each shoot's finished centre line, joints and timing. [Stem study](../src/botany/stemStudy.ts) reveals it from the tip, thickens older wood and attaches leaves. The shrub adds main stems at the crown. The [climber](../src/botany/climber.ts) uses the stake radius for the wrapping stem and the tangential approach of each gripping tendril. Only the searching tip sweeps away from its planned path. Nodes share pre-sampled [blade](../src/botany/bladeStudy.ts) or [compound leaf](../src/botany/compoundLeaf.ts) poses. Rose prickles follow fixed surface vertices on the arching cane and its four side shoots.

[Stem forms](../src/botany/stemForms.ts) add expanding grass internodes, a runner that roots at its joints, a tulip with clasping leaves and five fern fronds with separate [coils](../src/botany/unfurl.ts). [Flower stalks](../src/botany/flowerStems.ts) rebuild the delicate stalk's centre line on each seek so it can bend without stretching and raise the posy in turn. [Tulip](../src/botany/flower.ts) bends six petals along measured sections in two rings. [Delicate](../src/botany/bell.ts) bends the ribs of one pleated tube. Posy uses the petal model from Tulip with a single ring of five fan-shaped blades. Each stalk has its own opening time. [Forget-me-not](forget-me-not-stem.png) uses the same bending stalk as Delicate with a moving curl. Each flower grows on a short stalk attached at a fixed distance along the curve.

[Lilac](lilac-stem.png) uses opposite leaf pairs. After age 0.39 the leafy shoot stays fixed. The cluster uses two instanced meshes for 294 branch segments and 222 flowers. Allocate the morph texture at the full flower count before changing the draw count. [Clematis](clematis-stem.png) uses `petioleGrip` on a shoot alongside the stake. Each winding petiole carries one of the opposite leaves. Twining still uses `stake` for the whole stem. [Dandelion](dandelion-stem.png) uses the bending stalk and a rosette of backward-pointing lobes. Stem ages 0.4 to 1 cover the full head timeline.

### Flower study

[Flower study](flower-study.png) shares Tulip, Delicate, Posy, Forget-me-not, Rose, Lilac, Clematis and Dandelion with Stems. Append `&flower=delicate` for the [hanging bell](delicate-opening.png). The viewer reverses tilt for hanging flowers. The close view plays the opening from 0 to 1, corresponding to stem ages 0.8 to 1 for Tulip and Delicate. For `&flower=posy` the same range covers [one bloom](posy-opening.png). Each [Posy stalk](posy-stalks.png) starts opening 0.33 after it emerges and plays that motion over 0.16 of the stem timeline. For `&flower=forget-me-not` the [close view](forget-me-not-opening.png) uses the full petal grid. The spray integrates all the same bends and retains every other row and column. The youngest buds share one folded mesh.

For `&flower=daisy`, [Daisy](../src/botany/daisy.ts) unbends two rings of rays. The 144 [disc florets](daisy-disc.png) share a tube mesh with individual opening weights. The whole plant and meadow still use their earlier models. For `&flower=rose`, [Rose](../src/botany/rose.ts) opens gaps between the sepals before their tips spread. Each petal passes through a cupped shape before its rim rolls back. The [Reveal stop](rose-reveal.png) belongs to this close-up. Rose starts at a lower viewing angle. The picker preserves a manually adjusted tilt. The [flowering cane](rose-cane.png) completes its leafy growth by age 0.62. Each of four short stalks follows a quadratic curve from a side shoot. Its tangent sets the orientation of a reduced mesh with the same five sepals and 32 petals. The first rose plays the close-up motion from 0.73 to 0.99. The remaining three start at 0.805, 0.89 and 0.96.

For `&flower=lilac`, [Lilac](../src/botany/lilac.ts) samples seven poses of one tube with four folding lobes. Each flower in the cluster interpolates the same poses at lower resolution with its own colour, direction and timing. For `&flower=clematis`, [Clematis](../src/botany/clematis.ts) shares vertex positions between the differently coloured sides of each sepal. Both views integrate 48 bends along each rib. The stem version samples fewer points across each blade. For `&flower=dandelion`, [Dandelion](../src/botany/dandelion.ts) keeps one spiral index per floret. The fruit bases travel on the changing surface of the receptacle. Each tuft is a set of line segments at the tip of a slender beak. The full view uses 60 hairs per tuft and the whole plant uses 28. Both release their line buffers when switching studies. Drag down for a view along the flower axis.

## Protect existing gardens

Saves belong to a browser profile and origin. Changing protocol, host or port changes storage. Query modes on the same origin share storage. There is no account, cloud sync or built-in save export. Clearing site data can destroy the only copy. Use throwaway profiles for destructive tests, never a customer's garden.

| Storage | Contract |
| --- | --- |
| Laboratory localStorage | Read-only legacy keys include `tamaguchi:current:1`, `tamaguchi:current:1:Moonveil`, `tamaguchi:current:1:Silverfrond` and `tamaguchi:specimens:1`. Edits and undo are in memory. The family menu can open older specimens. Genome format 1 accepts legacy untagged Moonveils via `readGenome`. [founders.json](founders.json) preserves the chosen references independently. |
| Sandbox IndexedDB | [Separate database](../src/flowerbedStore.ts) `tamaguchi-sandbox`, schema 1, store `beds`, key `flowerbed`. Payload version 2 stores a generation version, garden seed, first signed address and ordered biome and variation choices. Validate generation 1 against the old pond profile before upgrading to generation 2 in memory. Keep former near-bank plant sites, including pending undo, as small dry islets in their original sections. Read a version 1 payload as a single original flowerbed at address zero. Upgrade on the next successful edit, preserving the revision, plant IDs, positions, sowing dates and any pending undo. The write transaction checks the revision before replacing a bed. Invalid records stay untouched. |
| Living IndexedDB | Database `tamaguchi-garden`, schema **2**, store `gardens`, key `home`, value `{ date, world }`. The world payload still has **version 1**. One read/write transaction reads, catches up and conditionally writes so concurrent tabs cannot seed separate worlds. |

**Why schema 2 matters.** Two old builds used database version 1. One had a `plants` store and the first living build had `gardens`. Opening the former with version 1 skipped the upgrade callback, so the app could draw a temporary garden even after a successful page load. The fix adds `gardens` only if missing and preserves both layouts. Legacy `plants` records stay intact without becoming living plants.

If an upgrade is blocked, close older tabs using this app. If opening, validation or saving fails, the UI warns **Storage unavailable** and keeps the previous view or shows a temporary world with seed 331. Check the warning, origin, worker version and store layout before diagnosing a reset. Leave unrecognised data untouched. A future change to the world payload needs its own migration before validation, plus fixtures for older versions.

For a storage change, retest a fresh profile, a version 1 database containing a sentinel record in `plants`, and a separate version 1 database with a known valid same-date `gardens/home`. Verify the original records after upgrade, forecasting, returning to Today and reloading offline. Also try an invalid payload and two open tabs. Revisit after a simulated month and compare with daily stepping. Keep private data out of fixtures.

## Phone check

Previous checks used desktop Chrome with software WebGL, including 390 × 844 and 320 × 640 portrait viewports. The live upgrade checks covered fresh storage and both version 1 layouts. Real device performance, installation and long-term retention still need verification.

1. Open the public living link online in Firefox for Android. Record model, browser version, orientation and time to the first usable frame. Check for storage warnings and inspect Field notes.
2. Drag, pinch, hide controls and rotate. Check edges, legibility, shadows, stationary stone and root, and whether a change is visible from the resting view. Aim for sustained 30 fps. Check heat, battery and pauses in a dense forecast as well as a single plant.
3. Fast-forward, scrub backwards and return with **Today**. Compare plants, generations and day. Reopen offline on the same date, then after a local date change. Expect a single catch-up and no second advance on reload. Check the installed launch separately since it currently opens the lab.
4. Record results with the build, seed if known, day, lighting and viewport. Preserve comparable images under `docs/`. Issue reports should distinguish a slow frame, a missing save and a quiet day.

## Publish and verify

Source and documentation live on `main` at [AbuUrsaMinor/tamaguchigarden](https://github.com/AbuUrsaMinor/tamaguchigarden). GitHub Pages serves the root of `gh-pages` at [the project URL](https://abuursaminor.github.io/tamaguchigarden/). A source push alone leaves the published app unchanged. Documentation-only updates need only the source push.

For an app release, verify the intended commit and a clean source tree. With publishing authorised, run `npm run deploy`. The `predeploy` script builds first, then `gh-pages -d dist` publishes the output. Keep the Vite base and service worker scope aligned with `/tamaguchigarden/`.

```sh
git ls-remote --heads origin main gh-pages
gh api repos/AbuUrsaMinor/tamaguchigarden/pages/builds/latest --jq '{status:.status,commit:.commit}'
```

Check that the built Pages commit matches the remote deployment branch. Check the script filename in the public HTML against `dist/index.html` from that build. The CDN or an existing service worker can still serve a previous bundle briefly. Recheck online, then verify the living garden, storage and offline reload in an isolated profile. The December storage fix shipped as Pages commit `57cac66`.
