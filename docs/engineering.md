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

The local laboratory build has 81 passing tests. The observation script runs 100 repeatable gardens for up to 1,095 days. Compare [these statistics](unattended.md) after changing the simulation. Reference screenshots use world seed `873312`. In a model test use `advance(startWorld(873312), day - 1)` for a numbered day. New browser gardens choose their own seed.

## Entry points and clocks

| URL at the project base | State and time |
| --- | --- |
| No query or `?gallery` | [Plants](lab-plants.png) is the local PWA start. Choose a portrait for an individual study or switch to Garden. |
| `?garden` | [Garden](lab-bloom.png) runs 120 illustrative days. [Planting and timing](../src/botany/gardenStudy.ts) use a zero-based seed displayed as No. 1 onward. Playback uses absolute age independently of the date. |
| `?edit` | Plant editor. **Grow** samples ages 0–72 in roughly 36 seconds for Moonveil or 24 for Silverfrond. Edits are temporary. |
| `?gallery=…` | The [catalogue](../src/botany/catalogue.ts) defines the forms and age ranges. The [portraits](../public/plants/) are 240 px WebP captures from the detached viewer using `showPlant(name, 0, profile(name).portrait, 0)` and `thumbnail()`. |
| `?gallery=moonveil` (local) | [Seedling](../src/botany/seedling.ts) hands off to the main stem at day 4. [Foliage](../src/botany/foliage.ts) sets the quarter turns and curved flower stalk for both still and moving [specimens](../src/botany/specimen.ts). |
| `?gallery=silverfrond` (local) | [Fern](../src/botany/fern.ts) uses the [tight spiral](../src/botany/unfurl.ts) in all views. The rib keeps its length as the frond unrolls. |
| `?gallery=daisies` and `?gallery=globe` (local) | [Meadow study](../src/botany/meadowStudy.ts) builds the close-ups and lightweight field versions. [Meadow](../src/botany/meadow.ts) batches the flexible leaves and stalks and instances repeated flower parts across the clearing. |
| `?gallery=sapling` and `?gallery=rosette` | [Sapling](../src/botany/sapling.ts) and [meadow](../src/botany/meadow.ts) share [unfolding poses](../src/botany/unfoldLeaf.ts) through instanced morph targets. Check the texture weights as well as the instance matrices on rewind. |
| `?gallery=dewcap`, `?gallery=whispergrass` and `?gallery=velvetmoss` | [Undergrowth](../src/botany/undergrowth.ts) handles bell opening and grass development. [Forest floor](../src/botany/forestFloor.ts) prepares a growth function for the main rock after selecting a moss habit. |
| `?gallery=leaf` (local) | [Leaf study](leaf-laboratory.md#local-review) uses [twelve recipes](../src/botany/leafRecipe.ts). Append `&leaf=maple` or `&leaf=grass` to select an initial style. The [closed blade grid](../src/botany/bladeStudy.ts) supports central ribs, [radial fans](../src/botany/fanBlade.ts), [basal growth](../src/botany/grassBlade.ts) and [openings](../src/botany/leafWindows.ts). [Compound leaves](../src/botany/compoundLeaf.ts) reuse individual blades and the fern coil. **Moonveil** opens the [paired study](../src/botany/leafStudy.ts). The selector keeps the illustrative age on changes. All twelve recipes use [surface traits](../src/rendering/leafSurface.ts) in the shared tissue shader. Willow, lilac and succulent use the optional fine vein network. Monstera window positions are signed gaps between adjacent lateral veins. Build a fresh grid if changing the window list. Pigment and network coordinates stay fixed during a seek. No storage or world clock is involved. |
| `?clearing` (local) | Repeatable clearing with the founders. Toggle the bud and bloom, inspect the forest floor or compare lights. |
| [?mornings](https://abuursaminor.github.io/tamaguchigarden/?mornings) | Fourteen authored mornings with a fixed population. Starts over on entry. The second Moonveil comes from mutation seed `699604986`. |
| [?living](https://abuursaminor.github.io/tamaguchigarden/?living) | Persistent day 1 onward. **Field notes** shows the current state. One step per new local date, including missed dates. |
| [?simulate](https://abuursaminor.github.io/tamaguchigarden/?simulate) | Opens or resumes today's actual garden first. **Fast-forward** then explores a copy. **Today** returns without committing forecast days. |

The date is computed from local year, month and day via `Date.UTC` divided by 86,400,000. This counts calendar boundaries across daylight saving changes. A backward clock leaves the existing save alone. Refresh on entry, visibility return and local midnight while visible. Nothing runs in the background when closed.

The forecast includes today at offset zero. Playback advances the display by 1, 5 or 14 days for spans of 100, 365 or 1,095 days, with checkpoints every 30 days. Every simulation day still runs. Keep random draws independent of rendering, scrolling, reloads and visit frequency. A change to the order of random draws can change a whole lineage.

## Where to make changes

| Concern | Files and responsibilities |
| --- | --- |
| App and controls | [App](../src/App.tsx) keeps the editor and older garden modes. [Laboratory](../src/Laboratory.tsx) switches between individual plants and a numbered garden. [Plant gallery](../src/PlantGallery.tsx), [Siblings](../src/Gallery.tsx), [Growth](../src/Growth.tsx) and [LivingGarden](../src/LivingGarden.tsx) handle the studies, field notes, clock refresh and playback. |
| Laboratory DNA | [program](../src/botany/program.ts) defines the nine growth programs and their interpreter. [DNA controls](../src/Dna.tsx) edit copies in the laboratory. [The growth program notes](speculative-botany.md#growth-programs-in-the-laboratory) describe the graft slots. |
| Inheritance and development | [genome](../src/botany/genome.ts) defines families, traits, seeded variation and crosses. [growth](../src/botany/growth.ts) samples organ poses. [unfurl](../src/botany/unfurl.ts) winds fern geometry. See [the design notes](speculative-botany.md). |
| Plant geometry | [specimen](../src/botany/specimen.ts), [fern](../src/botany/fern.ts), [foliage](../src/botany/foliage.ts) and [surfaces](../src/botany/surfaces.ts) build stems, blades and flowers. |
| Habitat and preview | [forestFloor](../src/botany/forestFloor.ts), [undergrowth](../src/botany/undergrowth.ts), [meadow](../src/botany/meadow.ts) and [sapling](../src/botany/sapling.ts) build the setting. [mornings](../src/botany/mornings.ts) supplies study timing and [fortnight](../src/botany/fortnight.ts) applies either the fourteen mornings or the lab season to a shared scene. |
| Daily life | [world](../src/botany/world.ts) owns the population, weather, competition, reproduction, decay, validation and mapping from development to lab poses. [calendar](../src/botany/calendar.ts) resumes and forecasts. Both run without WebGL. [gardenStore](../src/gardenStore.ts) handles IndexedDB. |
| Rendering | [viewer](../src/rendering/viewer.ts) manages cameras, input, lighting and rendering. [living](../src/rendering/living.ts) updates the scene from a world and disposes meshes. [tissue](../src/rendering/tissue.ts), [soil](../src/rendering/soil.ts) and [atmosphere](../src/rendering/atmosphere.ts) handle appearance. |
| Offline app | [main](../src/main.tsx) registers the production worker. [Vite config](../vite.config.ts) sets the base, manifest, Workbox precache and navigation fallback. |

## Protect existing gardens

Saves belong to a browser profile and origin. Changing protocol, host or port changes storage. Query modes on the same origin share storage. There is no account, cloud sync or built-in save export. Clearing site data can destroy the only copy. Use throwaway profiles for destructive tests, never a customer's garden.

| Storage | Contract |
| --- | --- |
| Laboratory localStorage | Read-only legacy keys include `tamaguchi:current:1`, `tamaguchi:current:1:Moonveil`, `tamaguchi:current:1:Silverfrond` and `tamaguchi:specimens:1`. Edits and undo are in memory. The family menu can open older specimens. Genome format 1 accepts legacy untagged Moonveils via `readGenome`. [founders.json](founders.json) preserves the chosen references independently. |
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
