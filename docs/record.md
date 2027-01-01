# Log

## 28 December 2026 · Catching up after Codex

**Asked.** Summarise the work another agent had been doing.

**Found.** Codex stopped at its usage limit after building the climbing vine, before writing its final report or adding the vine to [the handoff](handoff.md). The work since commit `6914135` is uncommitted.

**Checked.** Lint, application type check and all 96 tests pass under Node 22.20.

**Decisions.** None.

**User's opinion.** None given this session.

**Agent's opinion.** In [the vine comparison](stem-twining.png), the gripping tendrils read more like tied string than living tendrils at phone size. The customer has not reviewed the vine.

## 28 December 2026 · Flower stalks

**User's opinion.** "The vine is gorgeous." This settles the tendril concern above, so the vine is unchanged.

**Asked.** Continue.

**Decisions (agent's, open to review).**
- Built the next study in the plan as two picker entries, **Delicate** and **Posy**.
- The delicate stalk bends because its bud grows heavier. Its lower joints stay put.
- Buds stay closed: violet on the single stalk, primrose yellow on the posy.
- Deepened the green and quietened the veins on the low leaves, following the earlier clover feedback.
- Left everything uncommitted.

**Agent's opinion.** The [bowing stalk](stem-flower-stalks.png) is the stronger of the two. The posy buds are large for a "small flower" and could shrink if they feel heavy. Flowers (Phase C) are the natural next step.

## 29 December 2026 · Choosing the first flower

**User feedback.** The user said “great” and asked what comes next.

**Review.** Tulip, Delicate and Posy already share a six-part closed bud. The [stalk comparison](stem-flower-stalks.png) shows how the buds sit at different angles and heights.

**Agent recommendation.** Start Phase C with Tulip. Keep the existing late bud and open the outer three petals slightly ahead of the inner three. Compare the closed bud, first separation and open cup at phone size. Use Moonveil as the reference for the opening motion. Then try a nodding bell on Delicate and stagger the five Posy blooms. Keep petal shape and opening order separate from the timing of flowers on a stalk.

**Decision.** This is a proposal for review. No plant or gallery changes this session.

## 29 December 2026 · Tulip opening

**User decision.** The user agreed to start with Tulip. Feedback on the new opening is still pending.

**Implementation.** Kept the late bud and clasping leaves. The same six petals carry the bud into bloom. Each petal bends along measured sections, starting at its lip. Two rings control count, orientation, opening time and flare. The flower centre sits inside from the start. Only Tulip gets the new stage labels. Delicate and Posy keep their closed buds.

**Agent review.** The first close view showed a gap at the tip. Tightening the seam and seating the inner ring farther in kept the bud closed. I chose a slightly tilted coral cup so the two rings are easy to tell apart in portrait. Compare [the three stages](tulip-opening.png) and [the petals](tulip-petals.png). I would review the delay between the rings before adapting the motion for a hanging bell.

**Checks.** Lint, application type check, 100 tests and build passed. The 100-garden results matched through day 1,095. Sampled the overlaps at eleven opening ages without finding a ring crossing. Checked rewind at 390 × 844 and 320 × 640 in isolated desktop Chromium, plus close and overhead views at 390. At 320 the stem switch and earlier Delicate and Posy captures matched across the plant area. A few pixels on the replay control differed. No physical phone check or deployment.

## 29 December 2026 · Finding flower studies

**User feedback.** The user liked the tulip and asked whether the lab needs reorganising because there is no Flower study.

**Agent recommendation.** Keep Plants and Garden. Group Leaves, Stems and Flowers together under Studies, with Plant editor separate. Show the [whole tulip](tulip-opening.png) under Stems and use the same model for a [close view](tulip-petals.png) under Flowers. Give the opening its own timeline. This is a proposal only. The interface is unchanged.

## 29 December 2026 · Flower study and navigation

**User decision.** The user accepted the proposed reorganisation before adding more flower types.

**Implementation.** Kept Plants and Garden. [Leaves, Stems and Flowers](lab-studies.png) sit above Whole plants, with the editor below. [Flower study](flower-study.png) centres the existing Tulip on the cup and plays its opening over the entire slider. The whole plant remains under Stems. The flower name appears in the timeline while there is only one specimen.

**Agent review.** I chose a slightly angled initial view so the overlapping petals and some of the centre are visible at once. Dragging down gives a direct overhead view. I would add a flower picker with Delicate when there is a second flower to compare.

**Checks.** In isolated desktop Chromium at 320 × 640 and 390 × 844 the catalogue fitted without scrolling. Rotation reset and replay restored identical Bloom screenshots. The whole tulip matched its earlier 390 × 844 portrait. Lint, application type check, production build and 101 tests passed, including a new comparison of petal geometry and colour at matching stages. The 100-garden results through day 1,095 were unchanged. No physical phone check or deployment.

## 29 December 2026 · Delicate and the flower picker

**User decision.** The user called the new laboratory beautiful and asked to continue with Delicate and the flower picker.

**Implementation.** The same [five-pointed bell](delicate-opening.png) opens in Flowers and [on the bending stalk](delicate-stalk.png). The violet tube unwinds from the lip, with its shoulder seated inside five green sepals. The picker preserves the stage. Dragging down looks into both the hanging Delicate and the upright Tulip.

**Agent review.** Recesses in the first rim folded through the wall. Sampling the recesses earlier on the same curved ribs kept the five tips free to curl back. I chose a slightly turned view to reveal the centre while keeping the outline of a bell. I would try Posy next to compare one opening flower with a group at different stages.

**Checks.** Lint, application type check, 103 tests, production build and the 100-garden comparison through day 1,095 passed. Tests cover the rim, fixed attachment, rewind and matching stages across both studies. In isolated desktop Chromium at 390 × 844 and 320 × 640, checked all three stages, both picker controls and a view into the bell. Switching back restored identical flower pixels, with a small difference on the playback control. The Posy screenshot matched its previous 320 × 640 capture. No physical phone check or deployment.

## 29 December 2026 · Posy

**User decision.** The user liked Delicate and asked to continue with Posy. Review of the new studies is pending.

**Implementation.** Kept the golden colour and low rosette. [One bloom](posy-opening.png) uses Tulip’s petal model with a single ring of five notched fans. Retired the static bud. Adjusted the spacing, angles and timing of [the five stalks](posy-stalks.png) so each settles before its own petals open. The Opening stop shows two blooms, one unfolding flower and two buds.

**Agent review.** The first green cup protruded through the flower centre. I lowered the cup and shaped each notch along the changing direction of its petal. I prefer the mixed stage for reviewing the rhythm of the group. Forget-me-not could test several flowers opening along one stem next.

**Checks.** Lint, application type check, 105 tests and production build passed. The 100-garden results matched through day 1,095. New tests compare single and grouped flowers, check the opening order and verify that the heads hold their positions and sizes. In isolated desktop Chromium at 390 × 844 and 320 × 640, direct links, the picker, rotated views and rewind worked. Flower and stem specimen pixels matched after switching back and rewinding. Tulip also matched its earlier render. Small differences were confined to the controls. No physical phone check or deployment.

## 29 December 2026 · Forget-me-not

**Customer feedback.** The customer liked Posy, asked to continue and encouraged the work during the Forget-me-not study. Review of the final pair is pending.

**Implementation.** [One flower](forget-me-not-opening.png) opens from a pink bud into five rounded blue petals with pale markings and a small gold ring. On [the whole stem](forget-me-not-stem.png), the curl moves towards the tip as the oldest flowers open. I kept five buds pink beside eight open flowers at Bloom to show where growth continues. The smaller flowers use fewer vertices, reducing the mature spray from roughly 477,000 to 199,000 triangles.

**Agent review.** Gold showed through the first closed bud, and flowers crowded the inside of the arch. I reduced the ring and adjusted the spacing. Bringing the upper leaves forward and delaying the terminal bud helped cover the bare tip at Leaves. I prefer Opening for comparing the curl and flowering order with Posy. I suggest Daisy next for the ring of ray florets around a disc.

**Checks.** Lint, application type check, 107 tests and production build passed. The 100-garden results matched through day 1,095. New tests cover flowering order, attachments on rewind and agreement between the smaller flowers and the close-up at every retained petal vertex. In isolated desktop Chromium at 390 × 844 and 320 × 640, reviewed direct links, growth stages, rotated views, switching and rewind. The stem specimen matched after rewinding at both sizes. No physical phone check or deployment.

## 29 December 2026 · Forget-me-not flower angles

**Customer feedback.** The customer liked the flowers and suggested that they face slightly different directions while sharing a preference for sunlight.

**Implementation.** Kept the attachment points, opening times and petal shapes. The final bend of each short stalk now sets a different tilt and lift relative to the main arch. The shared lean is fixed in plant space and repeats on rewind. Only the Forget-me-not stem study changed.

**Agent review.** In [the comparison](forget-me-not-facing.png), the earlier flowers on the left varied mainly in petal rotation. I prefer the spray on the right. I softened the strongest sideways tilt after the first trial to keep the lowest pair of gold centres visible. The revised angles await customer review.

**Checks.** Lint, application type check, all 107 tests, production build and the 100-garden comparison through day 1,095 passed. Added checks for the range of directions, alignment with the stalks and repeatable angles on rewind. Reviewed the stages and turned views in isolated desktop Chromium at 390 × 844 and 320 × 640. Opening matched after rewind at both sizes. No physical phone check or deployment.

**Follow-up.** The customer liked the revised angles and asked what comes next. I recommend a Daisy close-up first. The current white rays already open at different times, but the golden centre expands as one piece. Try opening the tiny florets from the rim inwards and compare three stages before changing the meadow. This is a proposal.

## 29 December 2026 · Daisy close-up

**Customer feedback.** The customer agreed to continue with Daisy after approving the change to Forget-me-not angles. They described the finished Daisy close-up as “beautiful”.

**Implementation.** Added [Daisy](daisy-opening.png) to Flowers. Green bracts part under two overlapping rings of 13 white rays. Each ray bends along measured sections and keeps its attachment. On the [disc](daisy-disc.png), 144 tiny tubes share one pair of shapes and open in a spiral from the outside in. The close-up has its own illustration clock. The Daisies whole plant and meadow retain their existing models.

**Agent review.** The first inner ring hid most of the centre at Opening. I eased its timing forward, softened the grooves and adjusted the green cup to cover the underside of the disc. I prefer the overhead view for judging the later stages. The front view shows the two rings best. I suggest studying Rose next.

**Checks.** Lint, application type check, 109 tests and production build passed. The 100-garden results matched through day 1,095. Tests cover ray length, fixed attachments, flowering order and rewind. Reviewed direct links and stages in isolated desktop Chromium at 390 × 844 and 320 × 640. At 320 × 640, checked intermediate stages and side and overhead views. The specimen matched after rewind and switching to Tulip or Delicate and back. No physical phone check or deployment.

## 29 December 2026 · Rose close-up

**Customer feedback.** The customer agreed to explore Rose and described a tightly wrapped green bud opening to reveal an unexpectedly full bloom in pink or white. The new study awaits review.

**Implementation.** I chose blush pink. In [the four stages](rose-opening.png), five green sepals part before 32 petals unroll from the outside in. Reveal pauses on the still-wrapped pink bud. The petals share the same method for bending measured strips as the sepals, with a different twist and timing. The inner petals stay in [a tight spiral](rose-spiral.png). Kept the cane’s own growth stages when adding the flower with the same name.

**Agent review.** In the first render, the open sepals dominated the bloom and the outer petals left large gaps. I curled the sepals back under the flower, widened the petal overlap and corrected the briefly squared-off green tips. I prefer Reveal and the view from above for judging how much flower is hidden in the bud. After review, I suggest placing staggered blooms on the existing rose cane.

**Checks.** Lint, application type check, 111 tests and production build passed. The 100-garden results matched through day 1,095. Two new tests cover the green shell from 48 directions, pointed tips, opening order, fixed attachments, rewind and the original cane timeline. Reviewed direct links, intermediate poses, side and overhead views, switching and rewind in isolated desktop Chromium at 390 × 844 and 320 × 640. The specimen matched on return. No physical phone check or deployment.

## 30 December 2026 · Rose reveal from six photographs

**Customer feedback.** The customer liked the first pink rose but said the reveal did not look right. In their six photographs the first pink shows through narrow seams beneath upright green tips. The outer petals then peel away from a rounded, tightly wrapped cup. Review of the revised motion is pending.

**Implementation.** Kept the five sepals, 32 petals and four timeline stops. [Reveal and the intermediate poses](rose-reveal.png) now show the green seams widening before individual tips swing out and down. Added a tapered base and short stalk. A separate cupped shape lets the outer petals curl back while the centre stays wrapped. [Rose](rose-opening.png) opens at a lower viewing angle. The flower picker preserves a manually adjusted tilt. The rose cane and garden are unchanged.

**Agent review.** The original timing made the green leaves spring flat together. The first revision let some tips pass through the bud. I adjusted their curve and staggered the bend. The model also shortens the projected reach of the sepals by up to 18% as they roll aside. I prefer the lower angle for judging the early stages and [the view from above](rose-spiral.png) for checking the overlap of the inner lips. I would review these before putting the blooms on the cane.

**Checks.** All 111 tests passed, including the revised checks for narrow pink seams, upright tips, the outer petal opening before the inner cup, fixed attachments and replay. Lint, the application type check and production build passed. Results matched for 100 gardens through day 1,095. Reviewed the local build in isolated desktop Chromium at 390 × 844 and 320 × 640. At 320 × 640, the specimen matched after rewinding and switching back from Tulip and Delicate. No physical phone check or deployment.

## 30 December 2026 · Four roses on the arching cane

**Customer feedback.** The customer called the revised pink rose reveal “excellent” and asked to continue. The flowering cane awaits their review.

**Implementation.** Kept the cane’s branching order and hooked prickles. The shoots and foliage complete their growth in the first 62% of the timeline. Each side shoot then grows a short stalk carrying [a rose at its own angle and age](rose-cane.png). The main tip stays leafy. Each rose uses the close-up’s five sepals and 32 petals with fewer mesh subdivisions. The full-detail Flower study is unchanged.

**Agent review.** In the first front view a hanging leaflet touched the lower right rose and three flowers were almost fully open together. I shortened that stalk and turned it further towards the light. I delayed the upper left rose so the two younger flowers still show a cup and a narrow seam of pink at Bloom. I prefer this view for comparing ages. I suggest Lilac next to explore a branching cluster of smaller flowers.

**Checks.** Updated the early cane and prickle checks to sample the same growth before flowering. New tests cover attachment, distinct directions, the timing and shape of petals compared with the close-up, and replay. All 113 tests, lint, the application type check and production build passed. Results matched for 100 gardens through day 1,095. Checked the local build in isolated desktop Chromium at 390 × 844 and 320 × 640. The smaller view matched on rewind and after returning from Tulip and Fern. No physical phone check or deployment.

## 30 December 2026 · Lilac flower and cluster

**Customer direction.** The customer asked to continue with the next flower. Lilac followed the suggested order in the plan. There is no customer verdict yet on Lilac or the flowering rose cane.

**References and decisions.** I chose a single lavender form of common lilac. [Minnesota’s description](https://trees.umn.edu/common-lilac-syringa-vulgaris) informed the opposite heart-shaped leaves and tapered cluster. [Oregon State](https://landscapeplants.oregonstate.edu/syringa) describes the four lobes and two stamens. [Michigan Flora](https://lsa-miflora1-p.lsait.lsa.umich.edu/genus/Syringa) places the anthers inside the tube. The age sequence, palette and branch spacing are artistic choices.

**Implementation.** [The close view](lilac-opening.png) shows four lobes unfolding from a common tube. [The flowering shoot](lilac-stem.png) carries four pairs of leaves, then a cluster with 222 flowers. Short stalks carry their buds as they extend. The same seven poses drive both views. The cluster shares lower resolution geometry and uses two instanced meshes for the flowers and supporting branches. This work stays in the laboratory.

**Agent review.** The first bud looked like a ball, so I added seams to the folded tips. The first cluster left large gaps above crowded lower branches. I adjusted spacing between the flowers, softened the veins and let the buds travel with the stalks. I prefer the contrast at Opening, when the lower flowers are lavender and the top is still purple. I also moved a protruding filament inside the tube.

**Checks.** All 116 tests passed, including three Lilac tests for folding, attachment, opening order, spacing and replay. Lint, application type check and production build passed. The results for 100 gardens matched through day 1,095. Inspected both studies in isolated desktop Chromium at 390 × 844 and 320 × 640. At 320 × 640 the specimen area matched after rewind and after returning from Rose. Reviewed the final bud and filament adjustments at 390 × 844. No physical phone check or deployment.

## 30 December 2026 · Clematis and leaf-stalk climbing

**Customer direction.** The customer asked to continue after Lilac. I took the next flower in the plan, Clematis. The flowering rose cane, Lilac and Clematis await review.

**References and decisions.** I chose the large-flowered ‘Nelly Moser’ as inspiration. The [RHS description](https://www.rhs.org.uk/plants/57420/clematis-nelly-moser-el/details) informed the eight rosy sepals with carmine stripes and the reddish stamens. [Kwantlen Polytechnic University](https://plantdatabase.kpu.ca/Plant/clnm) describes paired leaves in threes and leaf stalks that act as tendrils. The stem proportions, direction and timing of the three flowers are illustrative.

**Implementation.** [The close view](clematis-opening.png) uses two faces of one folding surface for each sepal. The green ridge faces outwards in bud. A brush of 88 stamens spreads as the centre opens. [The vine](clematis-stem.png) establishes seven leaf pairs beside a stake. Three leaf stalks grip the wood and carry their folded leaves around it. The flowers open at different times and face along their individual stalks. The lab alone has these changes.

**Agent review.** The first broad sepals hid too much of the stripe at the base. I adjusted their width, the opening sequence and the viewing angle. A geometry check caught leaves intersecting the wood. Moving the support back and holding the folded blades out from the coils cleared the intersections. Matching the number of bends down each sepal also kept the close view and smaller flowers together through the opening.

**Checks.** All 120 tests passed. Four new tests cover sepal lengths, the position of each anther, the contact of the leaf stalks with the stake, clearance, staggered opening and replay. Lint, the application type check and production build passed. Results matched for 100 gardens through day 1,095. In isolated desktop Chromium at 320 × 640 the specimen area matched after rewind and switching back from Rose. I checked the final sepal timing and viewing angle at 390 × 844. No physical phone check or deployment.

## 30 December 2026 · Dandelion from bloom to seed head

**Customer feedback.** The customer called Clematis “very nice”, asked if Dandelion was the last in this series and agreed to continue. Dandelion awaits review.

**References and decisions.** The [University of Maine guide](https://extension.umaine.edu/signs-of-the-seasons/indicator-species/dandelion-fact-sheet/) informed the leaf rosette and the many small flowers in one head. The [Wisconsin guide](https://fruit.webhosting.cals.wisc.edu/wp-content/uploads/sites/36/2016/02/Weeds-of-the-Cranberry-Marsh-Colquhoun-et-al-2009-WCB.pdf#page=30) informed the second closure and reopening of the green bracts. I chose to end with the intact globe so the customer can rotate it and follow individual tufts.

**Implementation.** In [the flower study](dandelion-flower.png), 204 florets each have a corresponding fruit and tuft. The disc rounds into a globe as [the tufts spread](dandelion-seeds.png). [The whole plant](dandelion-stem.png) first grows 11 deeply cut leaves. A bare stalk raises the bud, nods after flowering and lengthens again. The close view draws 60 hairs per tuft and the whole plant draws 28. Switching studies releases the line geometry. No changes to the simulation, genetics or saves.

**Agent review.** The first 168-floret version had a regular zigzag around the seed head. Increasing the count and varying hair length and angle softened that edge and filled out the bloom. I tilted the bloom to show the centre. Checking intermediate stages caught fruits lifting off the disc. Their attachment points now follow the changing surface. I also adjusted how the bracts fold back and when the hairs become visible.

**Checks.** All 124 tests passed. Four new tests cover the opening sequence, attachment of the fruits and tufts across 33 stages, stalk growth, replay and disposal. Lint, application type check and production build passed. Results matched for 100 gardens through day 1,095. In isolated desktop Chromium at 320 × 640 the specimens matched after rewind and returning from Rose. I reviewed the final changes at 390 × 844. No physical phone check or deployment.

**Suggested next study.** Compare two parents and their offspring at the same ages, starting with leaf shape and unfolding.

## 30 December 2026 · Laboratory cleanup

**Customer direction.** The customer responded positively to Dandelion and asked for a cleanup and some reorganisation.

**Decisions.** Keep Plants and Garden as the two main views. Each stem and flower now declares its builder, optional timeline and display settings in the [organ study definitions](../src/botany/organStudies.ts). The player uses the catalogue's picker labels, including Moonveil in leaf study links. The lab index defines the three study buttons and their entry routes together.

**Agent review.** The existing index already gives each kind of study a clear place. The code and handoff benefited more from consolidation. The [handoff](handoff.md) now leads with the current build, key specimens and the inheritance proposal. The detailed [earlier reviews](study-history.md) retain their comparisons and customer feedback.

**Checks.** Lint, the application type check, all 124 tests and the production build passed. The observation script matched the previous results for 100 gardens through day 1,095.

**Browser review.** In isolated desktop Chromium at 390 × 844 and 320 × 640, the Plants screen matched pixel for pixel. Verified the three study buttons, Garden, portrait navigation, direct links, stem leaf swapping, flower picker wraparound and the Moonveil comparison link. Dandelion at Seeds matched with WebGL enabled at 390 × 844. Broader rendered comparisons hit the software WebGL time limit, so the final visual comparison focused on Dandelion. Local preview only.

## 30 December 2026 · First inheritance experiment

**Customer question.** What comes next after the cleanup?

**Agent proposal.** Checkpoint the completed studies before starting Phase D. Give two plants of one fictional family contrasting willow-like and lilac-like leaves. Compare both parents and four siblings at the same age. Start with outline, edge and unfolding. Let a hidden smooth edge return in the grandchildren. Judge whether the family resemblance reads with labels hidden. This is a proposal for review.

**Customer direction.** Push the completed laboratory to main first, then continue with the inheritance experiment.

## 30 December 2026 · One stock gallery

**Checkpoint.** Pushed [fff1fe9](https://github.com/AbuUrsaMinor/tamaguchigarden/commit/fff1fe9) to main before work on the leaf inheritance prototype. It uses paired traits in one imaginary family and a shared growth slider. The prototype remains accessible at `?gallery=inheritance`. The user paused this work to discuss simplifying the lab.

**Customer feedback.** The user wanted to tone down the UI and unify the studies, gallery and editor. They agreed to start with the gallery and clarified that it should show existing stock. It may become a shop in future.

**Decisions.** I included all 24 growing models, counting the flowering cane, flowering shoots and the two generic shoot forms as stock. I kept single organs and crosses outside the list. An alphabetical grid lets a person find a known name with no extra filters. The lab keeps its Garden switch. The new portraits come from the 3D models. I widened the framing after the first capture cropped Lilac and Rose. The top-level studies and editor links are gone. Development URLs and the older specimen reader remain available.

**Plant details.** [Rose and the gallery](stock-gallery.png) show the return from a flower to its parent plant. The detail uses its own opening timeline. The controls restore the whole plant's age on return. The [trait sliders](stock-traits.png) edit Moonveil and Silverfrond per variant, alongside their existing DNA controls. Only program edits carry through to the numbered garden. The stock portraits are stable.

**Checks.** All 129 tests, lint, type check and production build passed. The 100-garden results matched through day 1,095. Both portrait sizes loaded all 24 images in isolated desktop Chromium. At 390 × 844 I checked Rose and Dandelion, the return to a plant and paging. At 320 × 640 I changed Moonveil to five petals, reopened and reset it, switched into the daisy close-up and returned, and opened Garden. The local preview served the final build. Physical phone testing and review of the stock selection are pending.

## 30 December 2026 · Shared genetics for the existing stock

**Customer feedback.** The customer was delighted with the roster and reminded me that Rose is already present. They want one genetic algorithm and a comparable level of detail and structure for every plant before continuing.

**Assessment and decision.** My earlier suggestion to add Rose overlooked the flowering cane in the gallery. The underlying gap was that 15 of the 24 plants bypassed the DNA system. I made local checkpoint `68b61dc`, retained every entry and used the existing version 2 interpreter across the roster. A stem node, petal, leaflet pair or floret can occupy the same role in the program. The model determines how that organ grows. I kept the extra Moonveil and Silverfrond controls for their existing variant genomes.

**Review.** [Rose before and after mutation](stock-dna.webp) shows the change from 32 to 42 petals on the cane and in close-up. The [Forget-me-not slider](stock-petals.png) shows the same bloom with a sixth petal. I compared a mutation of each stock model. I refined the folded surfaces on Velvetmoss, Rosette and Whispergrass and carried the selected daisy colour into its flower. A late render check caught a stale reference in the fern's colour update. I restored the per-frond pigment and rechecked the models.

**Verification.** Lint, type checking, 132 tests and the production build passed. Observations of 100 gardens through day 1,095 matched the previous run. In isolated desktop Chromium I checked Rose mutation, close-up and grouped slider undo at 390 × 844, and Forget-me-not editing, revert and a Grass graft at 320 × 640. These were desktop viewports. Visual approval and physical phone testing are open. No push or deployment.

## 30 December 2026 · Breeding status

**Customer question.** How far do genetics, mutation and hybrids work, and what should come next?

**Review.** Confirmed the local preview is reachable and reran the focused checks. Mutation and grafting cover all 24 gallery entries. The separate leaf experiment supports successive crosses and a hidden smooth margin reappearing in grandchildren. The living garden has same-family inheritance for Moonveil and Silverfrond. The gallery has no two-parent breeding control for whole plants yet.

**Suggestion.** Start with two Rose variants and four offspring. Compare inherited traits and growth, then cross two siblings to check whether hidden traits return. This is a proposal for discussion.

## 30 December 2026 · First whole-plant Rose families

**Customer direction.** The customer agreed to cross two Rose variants, inspect four siblings and choose two for another generation. They asked to continue during verification. The results are still awaiting their review.

**Decisions.** I made local checkpoint `1be3293` for the shared genetics work. I put Breed inside Rose DNA and kept the stock list fixed. I chose three pollen parents and a simplified recessive ivory trait to make inheritance visible. A cross keeps paired instructions inside the same version 2 program. The seed makes a family reproducible. **Use rose** brings an offspring back to the lab with both copies. The experiment is temporary and restricted to roses.

**Review.** [The two generations](rose-cross.webp) show four coloured carriers and an ivory grandchild from the first two siblings. [Its whole plant and flower](rose-child.webp) use the same inherited program. I softened the ivory highlights and replaced raw shape numbers in the inspector with the inheritance result. I would compare growth before bloom as well as petal colour before extending this experiment.

**Verification.** All 136 tests passed, including four focused breeding tests. Lint, the app type check and production build passed. Observations of 100 gardens through day 1,095 matched the previous run. In isolated desktop Chromium at 390 × 844 and 320 × 640 I checked the gallery entry, the three donor options, crossing, undo, inspection, growth, adoption and restoring the prior lab rose. Physical phone testing is pending. No push or deployment.

## 31 December 2026 · Breeding across the gallery

**Customer direction.** Extend the Rose family experiment to all remaining stock. No feedback on the expanded comparison yet.

**Decisions.** I checkpointed the Rose experiment locally as `354d510`. All 24 plants now use one breeding algorithm. I kept crosses within each species, gave each three named mates and retained the laboratory’s in-memory history and undo. The first mate introduces a recessive form affecting width, length or Rose pigment. The selected plant variant, leaf choice and variant sliders provide the common starting appearance for a family. Each offspring keeps both inherited copies when it returns to the lab.

**Review.** [Tulip and Silverfrond](stock-families.webp) show how flower close-ups and whole plants compare at the same age. I adjusted the framing for tall tulips and low crowns. The overhead [Rosette comparison](rosette-family.webp) exposed an angle that stacked seven leaves into three directions. I reduced that angle variation so the individual leaves remain visible. Daisies keep their selected colour with subtle inherited shade changes. I would compare foliage differences on a real phone next.

**Verification.** All 139 tests passed, including 72 starting pairings, transmission across generations and rewind in all 24 plants and nine flower views. Lint, the app type check and production build passed. Observations of 100 gardens through day 1,095 matched the previous run. In isolated desktop Chromium I rendered all 24 grids, inspected Tulip at 390 × 844 and Rosette at 320 × 640, and exercised donor changes, crossing, generation navigation, adoption and undo for every species at 320 × 640 with drawing paused. I also checked variant retention and returning to separate family histories. Physical phone performance remains untested. No push or deployment.

## 31 December 2026 · Garden review

**Customer direction.** Pause cross-breeding. Consider an ordinary garden with stones, moss, ferns, short and tall grasses, small flowers, vines and roses. Explore the whole planting by swiping left and right. The customer asked where to start and what is missing.

**Review.** The [current lab planting](lab-bloom.png) already has stones, growing moss, Silverfrond, several grass heights, daisies and a reversible season. The camera rotates on drag. The ground and planting positions are composed around one view. The Rose cane, Clematis and twining vine need garden placement and seasonal timing.

**My suggestion.** Start with a mixed border about three phone widths across. Try the camera, continuous ground, varied grass heights and small flowers first. Use a mossy stone as a landmark and check that swiping back at a paused age restores exactly the same scene. Add the taller plants and their supports after this test. This is a proposal. I changed no app code in this review.

## 31 December 2026 · First continuous garden border

**Customer direction.** The customer agreed to begin with the landscape and camera in an ordinary garden. Further crossing work is on hold. The customer has yet to review the result.

**Decisions.** I used the numbered lab garden and its reversible 120-day season. One bed spans roughly three portrait screens, with exposed roots, spreading moss on six main stones, another fern, grass at several heights, small flower drifts and the existing sapling on the right. A horizontal drag moves the eye while the far bank moves more slowly. The pale bar under the header indicates position. The numbered arrows still change plantings. Camera position and zoom stay in the session alongside the day. The saved living garden keeps its own terrain and controls.

**Review.** [The three views on day 43](garden-border.webp) show the scale and the change in light. I moved a grass seed stalk clear of a stone, corrected a gap in the scenery at both pan limits, and adjusted desktop framing to allow dragging from the window edge. I would try the camera on a phone and review the balance of tall grass and open ground before placing a rose or climber.

**Verification.** All 142 tests passed, including three new border tests. Lint, the application type check and production build passed. Observations over 100 gardens through day 1,095 matched the baseline. In isolated desktop Chromium I checked drag and keyboard navigation at 390 × 844 and 1440 × 800. The centre screenshot was identical after moving to both ends, changing the age and rewinding. At 320 × 640 I emulated a touch swipe and pinch, changed planting numbers, and returned from Plants with the same day, zoom and position. A physical phone remains untested. No push or deployment.

## 31 December 2026 · Independent garden gestures

**Customer direction.** The customer clarified that horizontal swipes should pan and vertical drags should tilt. They also liked the idea of keeping a little of the earlier turn while moving sideways.

**Decisions.** After five pixels of movement the stronger direction determines the gesture until release. Dragging down raises the viewpoint and dragging up lowers it. The lab camera turns gently towards the middle as it travels, reaching about five degrees at either end on a phone. The turn follows position so repeated swipes leave no accumulated rotation. The saved living garden keeps its controls.

**Review.** The higher view exposed a dark edge behind the soil. I softened that edge where the bed meets the meadow. Compare the [three heights](garden-angles.webp) and [three positions](garden-border.webp) on day 43. I would check the sensitivity on a real phone before adjusting the range.

**Verification.** All 144 tests, lint, the app type check and production build passed. In an isolated desktop Chromium profile at 390 × 844 I checked emulated touch drags with deliberate drift, mouse tilt, arrow keys, Home and a round trip through Plants. Panning away and back at the highest tilt reproduced the entire screenshot pixel for pixel. A physical phone remains untested. No push or deployment.

## 31 December 2026 · Garden lighting discussion

**Customer feedback.** The customer liked the camera result and asked about volumetric fog and shadows.

**Suggestion.** I would first improve the shadows between plants and where they touch the ground, then compare a little depth haze and filtered sunlight at phone size. The lab already uses shared cast shadows and a painted distant canopy. Volumetric fog remains an idea to evaluate. No rendering changes in this discussion.

## 31 December 2026 · First garden lighting pass

**Customer direction.** The customer agreed to start the lighting work. The initial focus is on shadows cast between plants and ambient occlusion. The customer has yet to review this pass.

**Decisions.** I tried two directions for the sun and two shadow filters. The steep angle on the first attempt left Moonveil’s centre too dark. Light from the right put much of the fern in shadow. I chose an upper left position with more light from the front. A fixed shadow map covers the full bed and includes grass blades. One screen-space pass shades nearby folds, leaf overlaps and contact with soil. The numbered lab gardens have a lower pixel ceiling to limit the extra buffer size. The gallery, simulation and saved garden are unchanged.

**Review.** [The three views](garden-light.webp) show the old light, the new sun and cast shadows, then ambient occlusion. [The close view](garden-contacts.webp) compares the original and final fern and moss. I like the separation in the foliage. Moonveil’s lower petals are a little darker. I would check their brightness and performance during touch movement on a real phone before trying haze or rays.

**Verification.** Lint, the application type check, all 146 tests and the production build passed. In an isolated desktop Chromium profile using software WebGL at 390 × 844, I compared both ends, the centre, high tilt, close zoom, Blossom and Soil. Rewinding to Bloom reproduced the original frame exactly. At 320 × 640 with double pixel density I checked emulated touch, pinch zoom, planting changes, returning from Plants and landscape rotation. Both the zoomed view after returning and the portrait view after rotation matched pixel for pixel. No physical phone test, push or deployment.

## 31 December 2026 · Lighting handoff

The customer liked the first lighting pass and asked for the handoff before continuing. I recorded the local working tree, baseline images, test results and outstanding phone review. I will use the same garden, day and camera positions to evaluate mist and sunlight independently of plant growth.

## 31 December 2026 · Morning mist and filtered sunlight

**Customer direction.** The customer asked to continue after the handoff. The new comparison awaits their review.

**Decisions.** I used the existing view depth and sunlight shadow map to sample eight points along each viewing ray. Cool mist builds towards the meadow. A fixed canopy pattern lets warm light through in shafts and projects matching patches onto the leaves and stones. The first attempt spread light too evenly. Narrower gaps helped. I reduced the visible grain in the tree shadow and shrank the canopy texture to reduce setup cost. A little grain remains near the trunk.

**Review.** [The three views](garden-mist.webp) show clear air, mist alone, then mist with sunlight, from left to right. I prefer the third, especially the light above the white daisies. [The wider view](garden-morning.webp) shows the fern bank and meadow at the same age. Check on a phone before animating the light.

**Verification.** All 147 tests, lint, the app type check and production build passed. The added test checks the viewing ray, shadow lookup and sunlight direction through three camera poses. In isolated desktop Chromium with software WebGL at 390 × 844 I checked both ends, high tilt, close zoom, Blossom, Soil and rewind. The day 43 screenshot matched exactly. At 320 × 640 with double pixel density I checked simulated touch, pinch and planting changes. The image matched after a trip to Plants and back, and after rotating to landscape and back. A physical phone remains untested. No push or deployment.

## 1 January 2027 · Session restart

The customer asked whether I found the handoff. I checked it against Git and confirmed that the local work is still present at checkpoint `354d510` with uncommitted changes. The [morning light comparison](garden-mist.webp) is still awaiting review. No new visual decision.

## 1 January 2027 · GitHub Pages release

The customer asked to push the current work and publish it. I released the existing lab changes together, including the 24-plant gallery and breeding, the wider numbered garden, and the three light presets. I confirmed that the previous Pages build was `4a1d3a7`, which served source commit `fff1fe9`.

Pushed source commit `3c7cf28` to `main` and published Pages commit `4072ad7`. Lint, the app type check, all 147 tests and the production build passed. Observations across 100 gardens matched the recorded run through day 1,095. GitHub Pages reported a successful build, and the public HTML referenced the new bundle. In an isolated desktop Chromium profile at 390 × 844, a fresh living garden reopened offline with identical field notes and the same IndexedDB record. The same viewport showed all 24 stock entries and the six Tulip breeding entries. In a separate profile with continuous drawing paused, I selected Bloom and cycled through the three garden light presets. Phone performance and the customer's atmosphere review remain open.
