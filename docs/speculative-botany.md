# Speculative botany

**Design decision, 23 December 2026.** A visitor should be able to follow a stem, recognise where a leaf joins it and feel the weight of a bloom, even when the species could only exist in this garden. Let surprise come from development, ancestry and the places where plants meet. Keep convincing materials, gravity, light and scale. A rare oddity should still make sense up close.

## Growth programs in the laboratory

The studies below are our working baseline. The [next experiment](leaf-laboratory.md) takes a single leaf through development before we revisit the rest of the plant. See the [five phases of priority 3](plan.md#roadmap-for-item-3).

### Moonveil

| Founder | First mutation | Silverfrond foliage graft |
| --- | --- | --- |
| ![One pale flower](moonveil-founder.png) | ![Three pink blooms with four main leaves](moonveil-mutation.png) | ![The same blossoms with ten more deeply divided leaves](moonveil-foliage.png) |

**Mutation** changes leaf number, width, reach, rise, lobing and the turn between successive pairs. It also changes bloom count, pigment and petal pattern. The seed leaves stay on the original sprouting schedule.

**Foliage** copies the donor's leaf instructions into Moonveil. The [grafted stem](moonveil-grafted-stem.png) already looks different at day 22. The [full Silverfrond pattern](moonveil-pattern.png) also transfers flower colour, branching, petal form and opening pace. These cross-species traits are creative interpretations of each donor's growth habit. The foliage slot is currently available on Moonveil.

**Fractal +** adds pairs of flowering shoots. A single bloom becomes three, then seven. A three-flowered mutation grows five, then seven. Each shoot extends from a joint its parent has already reached. Compare [buds](moonveil-fork-buds.png) with [open flowers](moonveil-forks.png). The extra growth follows the laboratory clock. The stored genomes retain their original limits.

### Shared growth instructions

Start with Daisies. Tap DNA, mutate once, choose Dewcap and select Side branch. The shorter inner rays come from the donor's proportions. The seed head, rosette and timing of the bud belong to the daisy.

| Founder | Mutation | Dewcap side branch |
| --- | --- | --- |
| ![Daisy with 26 rays](dna-daisy.png) | ![Twenty broader rays](dna-mutant.png) | ![Shorter rays inside longer rays](dna-graft.png) |

[Version 2](../src/botany/program.ts) is a small tree of data. A grow instruction sets spread and lift. Its repeat instruction sets density and opening pace. Its shape instruction gives breadth, reach and a scalloped edge. A shape may carry another shape, which can mutate separately. Copying any subtree preserves its descendants. Selection is manual. The gardener decides which results to keep and which to undo.

A host maps density to its own safe organ count. A globe can support hundreds of florets. A tree has at most nine main branches. Opening pace changes progress inside an organ's growth window, keeping the same attachment time and final pose. The two numbers after **Shape** are inherited proportions in the program's units, independent of world size.

With each subdivision the shape repeats at a smaller scale. Alternating organs receive the shorter form. The next level repeats the same rule within each group. Edges repeat with less relief down to the resolution of the surface. Sapling grows two shoots at each additional fork, with angles and lengths inherited from the nested shape. Depth stops at three. The most elaborate tree has 108 terminal twigs and 324 blossom sockets.

| Founder | One subdivision | Two subdivisions |
| --- | --- | --- |
| ![Original flowering tree](dna-sapling.png) | ![One additional fork](dna-forks.png) | ![Two additional forks](dna-forks-twice.png) |

All 24 stock plants use this interpreter. A graft carries proportions relative to the host. A rose has a spiral of petals, a bell has lobes on a joined tube and a dandelion keeps one site per floret through seed formation. The largest frond sets the leaflet pair count for a fern crown. On a runner the count is fans per crown, on a shrub it is main stem nodes. The same program also supplies the detailed flower view. Compare [Rose before and after mutation](stock-dna.webp).

The laboratory reads one program per species. To add a species, define its repeated organ, founder values and safe limits in the recipe table. Apply the expressed instructions where the plant makes its organs and opens them. Share that implementation between the single study and the garden. Keep the existing attachment paths, local shape, colour and life cycle specific to the host. The [program tests](../tests/program.test.mjs) exercise every catalogue entry.

The persistent garden and separate editor still use the version 1 genomes. Open questions include which plants can pollinate each other, which combinations are fertile and how the environment should select among their offspring.

## Two-parent crosses in the laboratory

[Compare Tulip and Silverfrond](stock-families.webp). Each of the 24 stock plants has three named mates of its own species. Use the same version 2 program for the lab specimen, its mate, and all four offspring. This simplified game model also applies to moss and Dewcap. It makes no prediction about how particular real organisms reproduce.

The family shares the selected gallery variant, including daisy colour, stem leaf choice and any Moonveil or Silverfrond variant sliders. These set the starting appearance for the whole comparison. The inherited program changes that appearance in each individual. A daisy can change shade within its selected colour. A broad Silverfrond shows lobes in place of leaflet pairs.

Each parent contributes one copy of each instruction. Stock parents start with paired values on either side of the visible value. A descendant keeps the two actual copies it received. Their average sets dimensions, density and opening pace. Hue follows the shorter arc around the colour wheel. The more deeply cut edge supplies the rim and its nested shape together. A direct edit to a trait replaces its inherited value for the next cross. Unchanged traits still draw from the paired copies.

The first mate expresses a recessive trait. Depending on the species, two copies widen or narrow the repeated organ, shorten it, or reveal ivory in Rose. One copy remains hidden. Choosing two carriers gives the trait a chance to return in the next generation.

[Compare two generations of roses](rose-cross.webp). One copy leaves the flower coloured, while two copies mask its pigment. The original pink rose and Ivory give four coloured carriers. Cross the first two and inspect [the fourth grandchild](rose-child.webp). **Use rose** returns its expressed program and both copies to the lab. Session experiments do not change the stored world.

## What survives a generation

Keep three records separate.

* **Genotype** records inherited instructions. How often does a shoot make a node? Which buds can branch? When is the plant ready to flower?
* **Phenotype** describes what these instructions produce under local light, water, nutrients and crowding. Identical seedlings under a fern and in a clearing should grow differently.
* **History** records individual identity, parents, birth, the shape of established growth, lost organs, damage, fruit set and environmental exposure. New growth can reach towards a gap. An old trunk keeps its bend.

The separate plant editor groups numeric traits during a cross. Its seed makes small variations repeatable and its generation number tracks depth. It does not yet retain a full pedigree. Keep old saves readable. Treat Silverfrond’s opening percentage as a legacy portrait setting when simulating growth. A descendant can inherit the speed of opening independently of its parent's present age.

| Proposed inherited traits | Examples |
| --- | --- |
| Architecture | Growth points, symmetry, branching angles, internode spacing, runners, climbing and attachment |
| Stem and support | Thickness, taper, bend, ridges, stiffness and weight tolerance |
| Foliage | Leaf arrangement, division, veins, serration, folds and twist |
| Reproductive organs | Number, geometry, symmetry, opening time, fruit shape and spore structures |
| Pigment and surface | Gradients, stripes, spots, hairs, wax, roughness and transmission of light |
| Metabolism and behaviour | Growth rate, water storage, shade tolerance, response to neighbours and gravity |
| Life history | Longevity, dormancy, flowering interval, reproductive compatibility, fertility and dispersal |

## Growing one organ at a time

Keep age and condition per organ. A single Moonveil can carry buds, an open flower, a fading one and a swelling capsule. A Silverfrond can lose an old frond while its crown produces a tightly wound fiddlehead. Ages overlap. Preserve each attachment, vein pattern and individual asymmetry as the organ changes.

| Growth habit | How to build it | What a visitor might spot |
| --- | --- | --- |
| Moonveil | Raise a shoot, expand leaves in node order, extend side shoots, swell the buds and open outer petals first. Age each head independently. | A dash of pigment between green sepals before the flower opens. After successful fertilisation, the petals fall and a capsule ripens. |
| Silverfrond | Add fronds from a crown at intervals. Release each coiled tip, spread leaflets from base to tip, arch outwards and retire old fronds. | A fresh curl pushing up between bronze fronds. |
| Velvetmoss | Spread across connected damp surface patches. Grow short shoots into cushions where water persists. | Separate islands meet along a crack and retreat on an exposed ridge. |
| Whispergrass | Add blades at the base, bend them under their weight and send new shoots out beside the clump. | Green blades emerge through old straw. |
| Dewcap | Track a hidden fungal colony feeding on litter. Trigger a flush of fruiting bodies when moisture permits. Elongate stems and open caps. | A cluster appears overnight and collapses while the colony survives. |
| Tree or climber | Extend selected buds towards light or a reachable support. Retain the old framework and add thickness or wrapping growth. | A vine follows a branch, then finds a gap after pruning. |

## Wilting, ageing and return

| Cause | Visual response | What can recover |
| --- | --- | --- |
| Water shortage | Soft leaf stalks sag, tips curl, flower heads nod | Restore posture with water before permanent injury |
| Poor nutrition | Pale foliage and slower expansion | New growth responds to better conditions |
| Age | Lower leaves yellow first, then develop dry edges, wrinkles and brittle folds | Spent tissue stays spent |
| Flower senescence | Pigment fades, edges buckle and petals fall individually | Other buds may still open |
| Dormancy | Above-ground growth dies back into a bulb, root or rhizome | Stored reserves support a later flush |
| Death and decay | Stems collapse, fragments darken, fungi colonise litter and nutrients return to the soil | A light gap opens for neighbours or a dormant seed |

Make decline worth looking at. Leave a few fallen petals where the bloom was. Avoid synchronised death, instant disappearance and any penalty for absence. A garden should sustain its own moisture cycle and recover without tending.

## Inheritance and compatibility

**Today** the separate plant editor permits crosses within the same family. It copies linked groups such as floral structure, pigment or foliage. The laboratory's manual graft can transfer a selected growth rule across species. Lab mutation deliberately explores large differences. The [living garden](unattended.md) uses overlapping Moonveil flowers, distance, stored pollen and a seed and spore bank. The following ideas describe the longer-term genetics.

1. Check reproductive strategy first. Flowering lineages exchange pollen. Ferns and mosses have their own spore-based cycles. Fungal reproduction belongs to the fungal colony. Ordinary pollination cannot create a fern–flower hybrid.
2. Among plausible partners, consider overlapping flowering windows, pollen transport and distance. Estimate compatibility from shared developmental structure and reproductive traits. A close Moonveil relative should be easier to cross than a flowering climber. A distant succulent might rarely succeed. Track viable seeds and offspring fertility separately from pollen arrival.
3. Give heritable traits paired variants. Pass a copy from each parent, keeping related instructions together where necessary. Allow dominance, recessive expression and interactions. Two purple flowers carrying a hidden white variant can produce a white descendant. Keep the parent identities so this discovery can be traced.
4. Recombine viable modules. A blue night-blooming bell crossed with a golden creeping plant might give rise to a creeping vine with spiral leaves and blue bells that open after dark. Test whether the resulting stems can carry the flowers and whether the plant can reproduce.
5. Most wild offspring should be recognisable relatives. Expect frequent small variations, occasional changes in leaf arrangement, rare double flowers or striking patterns and very rare viable changes of growth habit. Tune frequencies over simulated generations. Let competition determine which lineages persist.

There are two kinds of memory. A hidden variant can reappear in a descendant. A dormant seed can bring back an older lineage when a clearing opens. Keep these records separate. Dry ground, deep shade and successful climbers should gradually favour different populations without a predetermined goal.

## From a laboratory clock to a garden

The first experiment uses a reversible age slider with illustrative day counts. Use the same plant and fixed viewpoint to compare stages. Drying the specimen tests posture at that age. The preview assumes a successful seed set for the capsule. It cannot change a saved specimen, simulate competition or produce actual seeds.

### Implemented growth rules

The [development functions](../src/botany/growth.ts) sample days 0–72, starting with a sprout or an established crown. Each event has a start and end day. Clamp the fraction of that interval elapsed to 0–1, then use the smooth curve `u²(3 − 2u)` to ease into and out of growth. The renderer can seek directly to any day without replaying intermediate frames. Days are provisional and have no real-world time conversion.

* **Moonveil.** Start with two small rounded seed leaves. Add pairs of true leaves with progressively longer stalks and larger blades. These leaves count towards the inherited total. An odd count leaves a single final blade. The seed leaves fade as the flowering stem extends above the rosette from day 17. Grow the stem from its tip, leaving earlier joints in place. Delay each lateral flower by four days and let the number of petal rings affect opening time. Blend closed, open, curled and fallen petal shapes. The last flowers catch up during ripening so that no falling petals freeze in midair at the end of playback.
* **Silverfrond.** The central frond starts fully wound and unrolls over days 0–48. Alternate new fronds from the outer edges of the fan towards the centre. Each side frond emerges as a coil over two days, then spends sixteen days unrolling. After 45 days of individual growth an outer frond begins to bronze, leaving younger neighbours green.

  The [unfurling algorithm](../src/botany/unfurl.ts) winds the entire mature blade onto a spiral. Each vertex has a distance along the rib, a position across the blade and a height above its surface. The whole wound section rotates and translates together. At the point where the outer layer peels away, the spiral meets the tangent of the exposed stalk. The blade relaxes into its final shape over a short distance. A leaflet can have its base exposed while its tip is still wound inside. This is a geometric approximation without contact forces between layers.
* **Water response.** Add a temporary bend proportional to thirst and the fraction of living tissue. Restore the pose as moisture returns. The age-dependent pigment and permanent bend persist. This tests the visual distinction between drought and senescence in isolation.

For another family, start with the organ that makes its growth distinctive, choose where new organs originate and derive their timing from the specimen and conditions. Check the first, overlapping and last stages using the same viewpoint. Add a test that seeking backwards reproduces the earlier pose. For a history-dependent garden, use stored development and exposure in place of the lab's assumed schedule.

The [persistent garden](unattended.md) advances on local dates independently of rendering. It stores the population, development, soil, pollen, dormant seeds and spores locally. A single month away agrees with thirty daily visits in automated tests. Stored reserves for individual organs and testing on a physical phone remain open.

**Review together.** Does the bud seem to contain the flower that follows? Can we recognise the same fern through its changes? Does a thirsty plant look different from a dying one? Is the last day still beautiful?
