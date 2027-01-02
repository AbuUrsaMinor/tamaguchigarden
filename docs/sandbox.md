# A garden you plant yourself

2 January 2027 · Full seed tray

[Try the sandbox](https://abuursaminor.github.io/tamaguchigarden/?sandbox) · [Controls](../README.md#sandbox) · [Natural start, planting and bloom](sandbox-first.webp) · [Placement and overlapping daisies](sandbox-pick.webp)

[Browse the three seed groups](seed-tray.webp) · [Compare three mature plantings](seed-gardens.webp)

[Compare the pond height before and after](pond-height.webp) · [Follow the camera from water to land](pond-lower-bank.webp)

[Compare the lawn edge before and after](pond-shore-compare.webp) · [See lawn, woodland and flowerbed beside the same pond](pond-transitions.webp)

[Watch a ripple cross a daisy’s reflection](pond-ripple.webp) · [Compare the old and new water](pond-reflections.webp)

[Compare the single pond, middle stretch and woodland end](pond-views.webp) · [See the whole pond](pond-wide.png) · [Plant a daisy along the shore](pond-planting.webp)

The sandbox starts with a flowerbed, lawn, pond or woodland. Preview another variation or add a new screen at either end. Adjacent ponds share a water level and an open channel. The camera returns to the same spot after an addition. All 24 gallery plants are available in 25 unlimited packets, including cream and pink daisies. The sandbox uses local calendar dates, a ten-day preview and one saved undo for removal. Each plant holds its mature pose. Later steps below remain proposals.

You start with a single stretch of lawn. You plant three daisies close together and leave a gap beside a stone. Later a fourth daisy appears in that gap. You extend the garden to the right, first with a pond, then twice more with water. The far bank recedes. The stone and your daisies stay exactly where you remember them. You add woodland at the far end. One day a flower catches your eye. You save its seed and send it to a friend, who plants it beside their own pond.

## What we have decided

- **Collection first.** The customer chose to add the full stock before further environment work. Each packet has its own spacing, growth timeline and suggested landscape. All can grow on open soil. The runner’s crowns stay part of one individual and the moss brings a small stone.
- The garden is a sandbox. The gardener chooses the first biome, plants individual seeds and can add one screen to either end.
- **Natural start.** Each biome opens with established scenery such as grass, moss, rocks and trees, with open ground for planting. The first flower to bloom comes from a seed the gardener planted.
- Neighbouring screens form a continuous landscape. Three adjacent pond screens make one pond. The starting palette is woodland, pond, lawn, flowerbed and raised flower bed.
- Pond water fills the foreground. Layer the far bank with rocks, exposed roots, soil and moss, then taller grasses and leafy bushes. Leave open water for future water lilies and other aquatic plants.
- Plants can come back and spread near where they grew. The long-term idea includes occasional inherited differences such as a new flower colour.
- Select an individual to inspect it, remove it or save its seed. A friend can receive that plant through a text message.
- **Leave new genetics work until the rest is finished.** We can prove planting, return, spread and sharing with faithful copies of existing plants.

The following design and build order are proposals. The [current numbered gardens](garden-layouts.webp) remain useful studies of composition and growth. Their complete 24-plant display belongs in the lab. In the sandbox the gardener decides what grows.

## The first few minutes

1. **Choose a place.** Preview a screen of each biome. Try another variation before committing. Start with a finished landscape and room to plant. A pond always has a usable bank.
2. **Plant.** Open a small seed tray, choose a plant and tap the ground. Show a faint outline of its mature footprint and mark its root. If the spot is unsuitable, give a short reason such as “Too deep” and show the closest suitable place. Let the gardener accept or move the preview. Never quietly relocate a seed.
3. **Watch.** A small mark identifies a newly planted seed until it emerges. Close the tray to return to the quiet portrait view. Drag to pan or tilt and pinch to look closely, as in the lab. A drag must never sow a seed.
4. **Choose an individual.** Tap a flower, leaf or stem to highlight the whole plant down to its root. If several overlap, let the gardener cycle through the nearby plants. Inspect shows the name, age, origin and what is happening now. Offer **Save seed**, **Share** and **Remove**. Removal affects just that individual and offers undo.
5. **Expand.** At either end, preview the next screen against the actual edge. Change its biome or variation, then confirm. Keep the camera anchored until the gardener pans into the new space.

I would start with unlimited starter seeds and no cost for expanding. That makes trying an arrangement and changing your mind part of play. A shop can wait until we know what people enjoy collecting.

## How several screens become one place

**Save the gardener's choices in screens. Generate the landscape in continuous stretches of the same biome.** A screen means a fixed length of ground, roughly one portrait view at the default zoom. A tablet, a rotated phone and a close-up all show the same garden.

| Screen from left | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Saved address | −1 | 0 | +1 | +2 | +3 |
| Choice | Lawn | Pond | Pond | Pond | Woodland |
| Seen from the garden | Grass slopes down | Sunny shallows | Open water | Shaded shallows | Roots over the bank |

This garden began at 0. The gardener added a lawn on the left and two more pond screens and woodland on the right. There are five saved choices, three continuous habitats, two transitions and **one body of water**. Put lawn between two ponds and there really are two bodies of water.

| 1 · Three adjoining pond screens | 2 · Lawn in the middle |
| --- | --- |
| ![One body of water between lawn and woodland](sandbox-pond.png) | ![Two smaller ponds separated by a stretch of lawn](sandbox-two-ponds.png) |

These cross-sections compare two layouts at phone width. The underline marks the screen that differs. They show how the water connects. The in-game view would keep the [existing portrait perspective](garden-bank.webp).

### A practical generation rule

1. Give the first screen address 0. Grow left with −1, −2 and right with +1, +2. Keep the original coordinates and plant IDs forever. Save the garden's random seed, generation version, biome and chosen variation for each address.
2. Read the screens in spatial order. Group consecutive identical biomes. Use the group to decide whether there is an end bank, a retaining wall or an uninterrupted surface. Never use a group's current length or leftmost address to randomise its interior. Both can change tomorrow.
3. Draw broad features in world coordinates. Sample one continuous terrain profile, shoreline and shade pattern across boundaries. Give rocks, tufts and other local details separate repeatable choices tied to their address. Vary density in patches and leave deliberate gaps. A new clump of grass must never reroll a tree or a planted seed.
4. Where unlike neighbours meet, generate **one shared edge** from their common boundary and both biome choices. Both sides use the same heights, slope, water level and material transition. Keep the transition narrow enough that one screen between two neighbours still has a recognisable middle.
5. Keep a small strip at each expandable end for the temporary landscape edge. Show its planting limit in placement mode. When expanding, rebuild only that strip and the new ground. Protect every existing root, saved seed location and established landmark. Show any changed ground in the preview before committing.

For water, keep a continuous surface through every pond screen at one level. Follow a curving far bank and let the water extend down to the bottom of the view. Only the two outer ends turn towards dry land. Adding another pond opens the temporary end. Leave planting pockets between rocks and grasses above the waterline. Old gardens keep plants from the former near bank on small islets. Reflections of the actual bank, ripples and water colour continue across the join. Tap the water to start a spreading ring. With reduced motion the surface holds still.

At a pond end, both screens use one curve seeded by their shared address and chosen variations. The waterline stays inside the reserved margins alongside the planting area. Beyond the closest possible roots, it swings farther inland. The pond supplies stones, rushes and roots along that curve. A single lawn between ponds keeps a dry middle.

### What varies within each biome

| Biome | Randomise in broad patches | Preserve as the garden grows |
| --- | --- | --- |
| Woodland | Trunk spacing, canopy gaps, root direction, leaf litter and moss | A few recognisable trees and stones, with sheltered pockets of open soil |
| Pond | Shore curves, mossy rock groups, forked roots, sedges, shrubs and patches of reflected sky | One water level, connected open water and accessible shallows |
| Lawn | Gentle rises, short grass density, worn patches and scattered stones | Open sight lines and enough clear space to start a colony |
| Flowerbed | Curved borders, soil texture, mulch and small gaps between stones | Continuous cultivable soil and room for the gardener's planting |
| Raised flower bed | Board lengths, grain, fasteners, soil depth and weathering | A common soil height and continuous rim, with end boards only at actual ends |

Ground texture, fallen leaves and grass blades can give a place character before planting. Anything that can reproduce, be inspected or yield a seed needs its own identity. Keep scenery separate from those plants.

### How unlike neighbours meet

Each pairing works in either direction. Reverse the slope and the material order when approaching from the other side. The same rules should drive the visible ground and where a seed can take root.

| Neighbours | Transition to try |
| --- | --- |
| Lawn and pond | Short grass gives way to rushes, wet stones and a low sloping bank. |
| Woodland and pond | Roots reach over a shaded bank with a gap for open water. |
| Flowerbed and pond | A gravel lip holds the cultivated soil above a damp planting shelf. |
| Raised bed and pond | A retaining face stands on a narrow dry ledge above the waterline. |
| Lawn and woodland | Grass grows taller, leaf litter gathers and shade deepens before the first trunk. |
| Lawn and flowerbed | A cut turf edge curves into loose soil. |
| Lawn and raised bed | Turf meets the outside board at ground level. |
| Woodland and flowerbed | Leaf mould blends into mulch as the canopy opens. |
| Woodland and raised bed | Roots turn along the outer wall and moss gathers at the shaded foot. |
| Flowerbed and raised bed | Ground-level soil meets a retaining board with deeper soil behind it. |

## What happens after planting

Keep three events distinct so a gardener can understand why a plant appeared.

| Event | What the gardener sees | What the garden remembers |
| --- | --- | --- |
| Return | A perennial emerges again at its old root after dormancy. | Same individual and location. |
| Spread | A seedling or a rooted runner appears nearby, possibly across a screen boundary. | A new individual, its source and where it established. |
| Variation, later | Occasionally a descendant has a recognisably different colour or shape. | The descendant's own traits. The parent stays as it was. |

For a first experiment, let a mature plant try a few nearby places at the appropriate stage. Favour short distances, give a dandelion more reach than a runner and allow a seed to cross a join if the landing spot suits it. Check soil, light, water and space there. Let some seeds wait for a gap and others expire. Limit crowding by mature footprint and local space. An empty patch should be possible, even after a year.

Removing a plant should also remove its dormant root and stop future seed production. My starting rule would keep independent offspring and seeds already shed. Explain that when removing a seeding plant. Test whether gardeners also want a way to keep a patch clear.

Use the existing daily rhythm as a starting point. Resolve each day from the previous day and settle competing seedlings in a stable order. Catch up missed days on return. A preview of rain or sunset should never advance growth. Keep accelerated time in a separate test copy while deciding how fast the real garden should grow.

## Sending someone a plant

I would make **Save seed** capture the selected plant's exact variety. The friend who admires a particular rose gets that rose. Its size, age and light can differ in the new garden. Naturally scattered offspring can vary later.

1. Save a reusable packet to a personal seed tray. Include the plant type, its specific appearance settings, the individual seed needed to reproduce its form and a format version. Keep location, garden history and personal details out.
2. **Share** opens the device's sharing choices with a short message and a portable text code. Offer **Copy** as a fallback. The gardener chooses the recipient and sends the message.
3. A friend pastes the code into **Receive seed**, sees a mature preview, then saves or plants it. Check the version, size and trait ranges before accepting. A damaged or unfamiliar packet leaves the garden untouched.
4. Test with two isolated offline gardens. Compare the same plant at the same age and light. Check that the packet survives ordinary message wrapping and still works after the original is removed. Measure the longest packet before promising a single SMS.

## Proposed build order

| Step | Build | Ready to move on when… |
| --- | --- | --- |
| 1 · One screen · playable | Start with a natural flowerbed. Plant two daisies and a tulip from the seed tray. Inspect, remove, undo and save locally. | You can pick the right daisy behind another leaf, remove it and reopen the garden with the other plants exactly where you left them. |
| 2 · One pond · in review | Expand left and right with lawn, pond and woodland. First prove the joins with simple terrain. | Build the five-screen example from either end. One pond remains continuous, and adding land on the left leaves the stone, roots and camera still. |
| 3a · Seed collection · in review | Browse all 24 plants. Show root spacing, growth time and a suggested habitat. | Plant from each group, inspect a mixed planting, preview growth and recover a removal after reloading. |
| 3b · Five biomes | Review planting suitability with the full collection, add raised flower beds and refine terrain variations. | Every biome can start a garden. Compare all ten mixed pairs in both directions, five matching pairs and a single narrow biome between two different neighbours. |
| 4 · Returning plants | Add dormancy, nearby spread and competition, initially copying each parent faithfully. | A seed crosses a suitable boundary, the pond stays clear of land plants and a long absence matches daily visits. |
| 5 · Seed gifts | Save, share, receive and preview a specific variety. | A friend can plant the same specimen from a message without importing the sender's garden. |
| 6 · Long-term play | Test large gardens, offline recovery, crowded selection, phone performance and the pace of discovery. | The garden remains familiar and responsive after months away. Review the remaining [roadmap](plan.md#current-priorities) before returning to genetics. |

### Engineering boundaries

- Reuse [plant models](../src/botany/catalogue.ts), [the portrait camera](../src/rendering/gardenCamera.ts) and [the daily simulation](../src/botany/world.ts) where useful. Replace fixed camera bounds with the actual left and right extents. Keep an individual ID even when many flowers share one drawing batch.
- Save a versioned sandbox separately from the [existing gardens and specimens](engineering.md#protect-existing-gardens). Store the layout, stable landmarks, individual plants, dormant seeds, personal packets and last simulated day. Test old database layouts and failed writes before making this the home screen.
- Draw the visible area and a margin for shadows and overhanging leaves. Simulate the whole garden independently of the camera. Test a long strip on a real phone and compare the same world after daily visits, one long absence and a different pan history.

## First review

Compare the same flowerbed at three moments. First, check that it feels alive before planting and that you can see where to sow. Then plant two daisies and a tulip. At first bloom, check that the flower stands out against the background.

Compare [the three shoreline views](pond-views.webp) with the [earlier two-bank layout](sandbox-bank.webp). Check whether the dry planting area is easy to find and the pond reads as one stretch of water when you pan towards woodland.
