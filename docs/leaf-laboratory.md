# The leaf laboratory

[Project plan](plan.md#one-growing-leaf) · [Existing growth studies](speculative-botany.md#growth-programs-in-the-laboratory) · [Moonveil comparison](leaf-study.webp)

The first question is whether one set of instructions can grow three recognisably different leaves. The second is whether we can change one of those instructions and predict what will stay familiar about the offspring.

## Local review

Choose **Leaves** above the plant portraits or open `?gallery=leaf`. Pause at **Mature**. All twelve styles keep the same camera and age. See [the nine new examples](#nine-more-leaves). **Moonveil** returns to the original two-leaf comparison, facing the camera.

### Surface study

Compare [the first clover](leaf-review/clover-before.png) with [the revised leaflets](leaf-review/clover.png). The customer's photographs guide the proportions, colours and surface detail. The app builds its own markings and veins from the recipe. No photograph is used as a texture.

| Subject | What to inspect | Try under **Shape** |
| --- | --- | --- |
| [Clover](leaf-review/clover.png) | [Fine veins and a broken pale band](leaf-review/clover-detail.png) on each leaflet | Adjust **Crescent** and **Side veins** separately. Rewind to check that each marking stays on its leaflet. |
| [White oak](leaf-review/oak.png) | A golden midrib with [fine branching veins](leaf-review/oak-detail.png) across uneven olive lobes | Lower **Side veins**. Follow the main rib all the way to the tip. |
| [Maple](leaf-review/maple.png) | Five darker rays on a yellow-green blade with [patches between veins](leaf-review/maple-detail.png) | Change **Mottling** without changing the lobes or their vein origins. |
| [Holly](leaf-review/holly.png) | Dark, cupped tissue with a highlight that [moves as the blade turns](leaf-review/holly-turn.png) | Adjust **Sheen**, then rotate the leaf and check the spines. |

### Willow, lilac, walnut and ginkgo

| Willow | Lilac | Walnut | Ginkgo |
| --- | --- | --- | --- |
| ![Willow with fine teeth](leaf-review/willow.png) | ![Olive lilac with rounded shoulders](leaf-review/lilac.png) | ![Nine pale folded leaflets](leaf-review/walnut.png) | ![A yellow-green fan with a shallow notch](leaf-review/ginkgo.png) |
| [Fine veins near the edge](leaf-review/willow-detail.png) | [Larger spaces between veins](leaf-review/lilac-detail.png) | [Paired joints](leaf-review/walnut-detail.png) | [Forking veins](leaf-review/ginkgo-detail.png) |

Willow and lilac share a network of small irregular cells, finer on willow. The side veins curve towards the tip from fixed points on the midrib. Adjust **Side veins** to see how much of the network remains visible at normal size. The willow study isolates one blade from the twig in the photograph.

Walnut follows the nine-leaflet example in the reference. Its last pair sits closer to the terminal leaflet. A shallow fold catches light on one half of each leaflet. Compare [walnut unfolding](leaf-review/walnut-unfold.png) with [ginkgo opening](leaf-review/ginkgo-unfold.png). Ginkgo branches repeatedly from the stalk with no central rib. Try **Fan veins** and **Notch depth** independently.

### Fern, grass, Monstera and succulent

![Four studies in desktop Chromium at 320 × 640 each](leaf-review/fern-to-succulent.png)

| Subject | What the reference changed | Try in the laboratory |
| --- | --- | --- |
| [Fern](leaf-review/fern.png) | Twelve pairs and a terminal leaflet. [Each leaflet](leaf-review/fern-detail.png) has a continuous strip of tissue along the rib and deep cuts on either side. | Rewind from [Unfold](leaf-review/fern-unfold.png) to [Shoot](leaf-review/fern-start.png). Look for the upper leaflets tucked into the coil while the lower ones spread. |
| [Grass](leaf-review/grass.png) | A single narrow blade with a pale stripe along the fold, fine parallel strands and a long taper. | Follow the [tip](leaf-review/grass-start.png) as the blade [extends from below](leaf-review/grass-unfold.png). Change **Strands** and **Twist** independently. |
| [Monstera](leaf-review/monstera.png) | Curved splits and [three unequal openings](leaf-review/monstera-detail.png) on one side of the central rib. The study puts the tip at the top, rotating the reference half a turn. | Look through the blade [from behind](leaf-review/monstera-back.png) and in [silhouette](leaf-review/monstera-outline.png). Reduce **Lobe depth** and check the openings still pass through both skins. |
| [Succulent](leaf-review/succulent.png) | One rounded, waxy leaf from the rosette with [fine strands](leaf-review/succulent-detail.png), a pale margin and a short point. | Compare [Unfold](leaf-review/succulent-unfold.png) with [Mature](leaf-review/succulent.png), then turn it [edge-on](leaf-review/succulent-side.png) and change **Thickness**. |

All fourteen recipes have separate values for vein colour, contrast, relief, pigment variation and sheen. Pear and birch were added with the [stem study](plan.md#one-growing-stem) as data-only recipes. The [surface shader](../src/rendering/leafSurface.ts) follows the coordinates of the growing tissue. A stable offset varies the markings between leaflets. **Reset leaf** restores the current recipe.

### Outline and folding

| Willow | Lilac | White oak |
| --- | --- | --- |
| ![Narrow blade with fine teeth](leaf-review/willow.png) | ![Smooth blade with a heart-shaped base](leaf-review/lilac.png) | ![Rounded lobes around four pairs of side veins](leaf-review/oak.png) |
| [Silhouette](leaf-review/willow-outline.png) | [Silhouette](leaf-review/lilac-outline.png) | [Silhouette](leaf-review/oak-outline.png) |
| [Emerging](leaf-review/willow-start.png) · [Halfway](leaf-review/willow-half.png) | [Emerging](leaf-review/lilac-start.png) · [Halfway](leaf-review/lilac-half.png) | [Emerging](leaf-review/oak-start.png) · [Halfway](leaf-review/oak-half.png) |

**Earlier vein junction study at 4× zoom.** These close-ups predate the material changes. Compare the mature white oak [before](leaf-review/oak-veins-before.png) and [after](leaf-review/oak-veins.png) the correction. Each pair of side veins now meets at one point on the midrib. Their paths diverge towards the slightly uneven edges. See the same junctions on [lilac](leaf-review/lilac-veins.png) and [willow](leaf-review/willow-veins.png).

**Watch the oak.** At [40%](leaf-review/oak-opening.png) the lowest lobes have started to open. At [50%](leaf-review/oak-half.png) the tip is still folded. At [70%](leaf-review/oak-settling.png) the upper lobes are spreading while the base has settled. Rewind slowly to judge whether each lobe feels attached to its vein. Compare [the standard oak](leaf-review/oak-small.png) with [the same ribs and filled bays](leaf-review/oak-filled.png) at 320 × 640.

**Change one thing.** At maturity, open **Lilac → Shape** and toggle **Willow teeth**. Compare [smooth](leaf-review/lilac.png) and [toothed](leaf-review/lilac-teeth.png). Both use the same lilac recipe. Only the outermost points receive the willow edge pattern. Try the **Thickness** slider from [the side](leaf-review/lilac-side.png) and compare [a thicker blade](leaf-review/lilac-thick.png). The reset arrow restores the current leaf. Edits last until you leave the study.

**How to repeat the captures.** Desktop Chromium with software WebGL at 390 × 844, forest light, default front camera and 1× zoom. The side pair uses the same horizontal drag of 172 CSS pixels, about 89°, at thickness 0.024 and 0.17 model units. Ages 0, 0.5 and 1 mark emergence, halfway and maturity. Each [recipe](../src/botany/leafRecipe.ts) fixes the asymmetry. The fine vein texture uses seed 4. No garden seed or date enters this study. [Small-screen check](leaf-review/oak-small.png) at 320 × 640. Physical phone performance is still open.

**Scope.** The [blade](../src/botany/bladeStudy.ts) has one central rib, two joined surfaces and a travelling fold. The clock illustrates the order of growth. A transfer is a manual edit to one trait. The extended study below adds separate leaflets. Inheritance and adoption in the garden come later.

## Nine more leaves

The study now covers all twelve planned leaf forms. To compare motion, pause at **Unfold** and use the arrows around the leaf name. Open the name to jump to any style. **Shape** shows the traits available for that construction. Edits follow each style until you leave the study. All examples below use the default recipes, forest light, front view and 1× zoom in isolated desktop Chromium at 390 × 844. These illustrative poses use the same deterministic inputs on every replay.

### Veins and outlines

| Maple | Holly | Ginkgo |
| --- | --- | --- |
| ![Five pointed lobes with radiating veins](leaf-review/maple.png) | ![Curved margins between pointed vein endings](leaf-review/holly.png) | ![Gently scalloped fan with an off-centre notch](leaf-review/ginkgo.png) |

Start with [the folded maple](leaf-review/maple-start.png). At [40%](leaf-review/maple-unfold.png), follow the five primary veins back to the stalk. Adjust **Lobe depth** and check whether the main rays still reach the tips. Ginkgo uses the same radial layout with successive vein forks and a notch. Holly uses the central rib of the first three studies. Changing **Spine size** should leave its vein origins in place.

### Separate leaflets

| Clover | Walnut | Fern |
| --- | --- | --- |
| ![Three marked leaflets at one joint](leaf-review/clover.png) | ![Four pairs and one terminal leaflet](leaf-review/walnut.png) | ![Frond with lobed leaflets](leaf-review/fern.png) |

Compare [clover](leaf-review/clover-unfold.png) and [walnut](leaf-review/walnut-unfold.png) at 40%. Each leaflet has a short stalk and its own opening time. The fern uses the same winding motion as Silverfrond. Compare [the coil](leaf-review/fern-start.png) and [the opening frond](leaf-review/fern-unfold.png). Changing **Width** moves the side branches while the central axis stays put.

### Growth, openings and depth

| Grass | Monstera | Succulent |
| --- | --- | --- |
| ![Arched blade with parallel veins](leaf-review/grass.png) | ![A broad leaf with openings in the blade and splits in its margin](leaf-review/monstera.png) | ![A fleshy blue-green blade with a cream rim](leaf-review/succulent.png) |

On grass, track the same [young tip](leaf-review/grass-start.png) as the blade [extends from below](leaf-review/grass-unfold.png). Try **Fold** and **Twist**. Monstera has three openings with joined rims. They begin as narrow slots and [widen during opening](leaf-review/monstera-unfold.png). Switch to [silhouette](leaf-review/monstera-outline.png) to distinguish them from the cuts along the outside edge. Rotate the succulent [nearly sideways](leaf-review/succulent-side.png) and adjust **Thickness**.

**Review scope.** The new forms are close-up experiments. Fern controls cover width, side veins, mottling and sheen. The number of openings in Monstera stays fixed during growth. The 320 × 640 checks include [maple](leaf-review/maple-small.png) and [grass](leaf-review/grass-small.png) with the controls expanded. The next review should cover the timing of the fans, the attachment of leaflets through the roll and the legibility of the openings on a physical phone.

## First comparison

Use the customer's leaf charts as a guide to variety. Look at real leaves for proportion, attachment and weight. These three subjects isolate different problems while sharing a single blade.

| Photo reference | What to look for | First experiment |
| --- | --- | --- |
| [Silver willow · NC State](https://plants.ces.ncsu.edu/plants/salix-alba-var-sericea/) | Long, narrow blade, fine teeth, pale underside | Keep the length. Broaden the blade while the tooth spacing stays fixed. |
| [Common lilac · NC State](https://plants.ces.ncsu.edu/plants/syringa-vulgaris/) | Two rounded shoulders at the base, smooth sides and a pointed tip | Move the widest part towards the stalk. Let the shoulders extend back on either side of the attachment. |
| [White oak · NC State](https://plants.ces.ncsu.edu/plants/quercus-alba/) | Round lobes separated by deep bays, with a vein leading into each lobe | Keep the same vein layout. Vary how much tissue fills the gaps. The blade should remain connected. |

**Try a fourth leaf without writing a fourth recipe.** Give the lilac the willow's teeth, retain its shoulders and open it on the same timeline. Compare the parent and the result against the same background. If the veins, stalk or opening motion jump when the edge changes, we have found a dependency to fix.

## What to keep from our garden

| Existing comparison | What we learned | What to reuse |
| --- | --- | --- |
| [One growing leaf](leaf-study.webp) | A change of scale alone reads as inflation. | Keep the matched camera, stalk and rewindable clock in [leafStudy.ts](../src/botany/leafStudy.ts). Use the lower example's travelling fold in [unfoldLeaf.ts](../src/botany/unfoldLeaf.ts) as the motion baseline. |
| [Moonveil detail](moonveil-leaf.png) and [grafted foliage](moonveil-foliage.png) | A tactile midrib, fine relief and small asymmetries make a leaf worth inspecting. A foliage swap should leave the flower familiar. | Carry forward [blade construction](../src/botany/foliage.ts), [matte materials](../src/rendering/tissue.ts) and the [seeded growth programs](../src/botany/program.ts). Keep the original Moonveil as a control. |
| [Tight coil](silverfrond-tight-coil.webp) and [unrolling](silverfrond-unrolling.webp) | A fern pays out a wound tip while its lower leaflets open. | Preserve [the coiled path](../src/botany/unfurl.ts) and [leaflet attachments](../src/botany/fern.ts). Give a broad leaf a fold of its own. |
| [Sapling](sapling-leaves.png), [grass](grass-blades.png) and [rosette](rosette-opening.png) | Each attachment has a position and a birthday. Younger organs can be folded while older ones are already open. | Keep the staged releases and reuse sampled poses for repeated leaves at garden distance. |

## What a leaf inherits

These are proposed controls for the simulation. A species supplies the starting values. The renderer should be able to draw a new combination without checking its species name.

| Instruction | What it controls | Keep separate |
| --- | --- | --- |
| Attach | Stalk length and thickness, blade base, direction and hinge | The stem decides where the next leaf grows. The leaf decides how it sits at that joint. |
| Lay out veins | One main rib, a fan of ribs or parallel veins, with lateral spacing and direction | A vein can support a lobe without becoming a new leaflet. |
| Fill the blade | Length, width along the rib, base shape, tip and tissue between adjacent ribs | A wider leaf need not be thicker. A notch at the base needs room behind the stalk tip. |
| Shape the edge | Smooth, wavy, rounded or toothed, with adjustable spacing, depth, sharpness and direction | A maple can have large lobes and small teeth at the same time. |
| Divide | One continuous blade, several leaflets at one point or pairs along a shared axis | Each leaflet gets its own base and opening time. Repeat on smaller axes only while the result is visible and affordable. |
| Give the tissue weight | Thickness, stiffness, cupping, puckering, vein relief, translucency and surface texture | Check the side view and backlighting. A fleshy edge should have visible volume even in silhouette. |
| Develop | When the rib extends, where the blade opens, when the tip relaxes and how it sags | Preserve the individual's vein layout and asymmetry throughout growth. Age and water stress belong to the individual. |

The first experiment can use explicit recipes. Keep inheritance for phase D. For example, a future seed could inherit the lilac's broad base and the willow's edge pattern while carrying an unexpressed variant for a smooth margin. A manual laboratory graft lets us test whether those parts work together before breeding is introduced.

## What the research suggests

- **Separate overall growth from local growth.** Kierzkowski and colleagues followed development in two related plants with different leaf forms. They describe a broad pattern of expansion and local differences around the edge. For our oak study, give each future lobe a position and let adjacent regions expand at different rates. [Live imaging and modelling in *Cell*](https://www.sciencedirect.com/science/article/pii/S0092867419305094).
- **Develop the veins and outline together.** Runions, Tsiantis and Prusinkiewicz demonstrated a model in which variations of shared rules generate simple, lobed and compound leaves. In [their illustrated paper](https://algorithmicbotany.org/papers/leaves.nph.2017.pdf), compare figures 6–7 for blade and edge, 8–9 for lobes and timing, and 12 for compound leaves. The [authors' project page](https://algorithmicbotany.org/papers/leaves2017.html) also links to model animations. This is a useful starting point for broad leaves. Grass, fern coils and succulent volume deserve separate tests.
- **Let lobes bend around their own supports.** Figures 1 and 2 of [*Modeling lobed leaves*](https://algorithmicbotany.org/papers/leaves.cgi2003.pdf) trace a white oak from outline to branching support and surface. Try constructing that support from our recipe. Check the valleys between lobes for cracks and overlapping surfaces when the leaf twists.
- **Watch the order of movement.** Indiana University's [tulip tree time-lapse](https://plantsinmotion.bio.indiana.edu/movies-categories/general-growth/leaf-bud-growth.html) separates the opening scales, expanding leaves and extending shoot. Use it to judge relative timing when we put leaves back on a stem. It shows a woody shoot, so keep the fern and grass references alongside it.
- **Choose where growth happens.** [Oregon State's account of grass growth](https://forages.oregonstate.edu/regrowth/how-does-grass-grow/grass-structures/mechanisms-growth) locates a growth zone at the blade base. A [study of *Monstera obliqua*](https://pubmed.ncbi.nlm.nih.gov/15931501/) describes perforations forming inside the young blade. In our models, let the grass tip ride upwards as the base extends, and test a hole that opens inside a continuous outline.
- **Use the drawings to diagnose a mismatch.** In [NC State's illustrated botany handbook](https://content.ces.ncsu.edu/extension-gardener-handbook/3-botany), compare figures 3–31, 3–33, 3–34 and 3–37. They separate leaflet arrangement, veins, overall silhouette and the edge. A clover has three leaflets. A three-lobed blade can have a similar outline with continuous tissue.

## Lessons from games

| Developer source | What the developer describes | Experiment for our garden |
| --- | --- | --- |
| [Antegods · procedural plant generation](https://www.gamedeveloper.com/design/antegods-code-update-growing-procedural-plants) | The team combined interchangeable trunks, branches, leaves and flowers, recorded branch tips for attachment and found that merged foliage moved too uniformly. | Define the stalk joint explicitly. Keep each leaf's age, hinge and motion when grouping geometry. Test two neighbours opening at different times. |
| [The Sapling · simulation performance](https://thesaplinggame.com/devlogs/optimization.html) | The developer reused 3D organisms and explored how much variation players could see at ecosystem scale. Frequent mutation made reuse harder. | Keep a precise seeded individual. Share repeated geometry at a distance and restore the same teeth and veins when inspecting it. Compare in the meadow as well as in isolation. |
| [Mendel · Owen Bell's design notes and images](https://owenthebell.me/mendel) | Bell made plant breeding a creative experiment in which players discover new forms by combining and mutating parent plants. | Show the two parents beside a small set of siblings at the same age. Ask which visible trait seems to come from which parent before revealing the genes. |

These are design lessons. The proposed growth rules are ours. The linked photographs, diagrams and game images are references and stay on their publishers' sites.

## Study sequence and review

1. **Blade and outline.** Willow, lilac and white oak. Compare silhouettes first, then restore the material. Change one rule at a time.
2. **Veins and lobes.** Maple and holly. Separate a fan of large lobes from sharp marginal points. Check the bases of the lobes in a curled pose.
3. **Leaflets and recursion.** Clover, walnut and fern. Compare a shared point, a shared axis and repeated division. Each joint remains attached when the leaf opens and when time runs backwards.
4. **Other growth habits.** Grass, ginkgo, Monstera and a succulent. Test a blade emerging from its base, a fan with branching veins, real openings through a blade and a thick water-storing cross-section. Allow different construction methods behind the same controls.

**Review format.** Use the quiet portrait view at 390 × 844 and check 320 × 640. Start with three matched mature portraits. Follow the most informative example through emergence, unfolding and settling. Include a side view for thickness. Record the seed, age, light and camera. Save comparable captures under `docs/`. Label desktop emulation separately from physical phone checks.

**Before adoption.** Seek forward, back and directly to the same age. Check geometry, attachments and surface orientation. Swap just the margin and verify that the rest of the plant keeps its place. Compare close and distant views. Cap recursive work per leaf and measure a dense scene on a phone. Keep the simulation deterministic and independent of the renderer. Preserve existing worlds, specimens and older database layouts.
