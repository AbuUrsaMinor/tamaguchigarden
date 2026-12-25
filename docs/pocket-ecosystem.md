> **Original design brief, archived.** The text below records the starting ideas. Read the [session handoff](handoff.md) for subsequent decisions on light, movement, growth and time, and the [plan](plan.md) for implementation status.

# Project: Pocket Ecosystem
Working title, open to suggestions.

## Background

I previously started developing a mobile PWA featuring a procedurally
generated 3D garden that continues growing while the phone is in my
pocket. I would like to revisit the idea using modern browser technology.

The original inspiration was a Tamagotchi-like garden, combined with
those large, sealed glass terrariums that develop their own ecosystems
over many years.

The concept has evolved into a piece of living, interactive generative
art. A small, autonomous ecosystem that you carry around on your phone,
observe, influence and occasionally tend.

## Core philosophy

- Beauty takes priority over biological realism.
- The ecosystem should be capable of surviving and evolving independently.
- There should be absolutely no pressure to visit every day.
- No streaks, currencies, achievements, experience points or obligations.
- An unattended ecosystem should be just as interesting and beautiful
  as a carefully cultivated one.
- The reward is curiosity, discovery, attachment and aesthetic pleasure.
- Death and decay are natural parts of the experience.
- If the entire garden dies, a new ecosystem emerges with new plants.
- Every user's ecosystem should become increasingly unique over time.

The experience should remain interesting for years.

## Visual direction

The preferred visual reference from our previous discussion was a
fantasy botanical 3D rendering featuring translucent, luminous flowers,
organic forms, intricate foliage and atmospheric lighting.

The reference image was found using the following search description:

"Fantasy botanical 3D render translucent bioluminescent flowers luminous
organic fractal fern plants enchanted forest macro"

I preferred this open ecosystem aesthetic over the enclosed glass jar
reference.

The terrarium is the conceptual inspiration for the ecosystem, but
there should be no requirement to render a literal glass container.

Imagine the phone screen as a window into a small, densely populated
three-dimensional slice of an imaginary natural environment.

- Portrait-first composition.
- Edge-to-edge organic scenery.
- No neatly planted crops, farming grids or artificial arrangements.
- Dense, overlapping vegetation at different depths.
- An organic, uneven terrain with moss, rocks, roots and decaying matter.
- Delicate foreground vegetation.
- Larger plants and branching structures in the middle distance.
- Mysterious, atmospheric depths behind them.
- Little pockets of light penetrating through the canopy.
- Plants growing around, between and on top of each other.

The composition should feel intimate, lush, magical and alive.

Avoid conventional farming-game aesthetics, cartoon graphics, excessive
low-poly styling and obvious game interfaces.

## Art direction

Explore an imaginary botanical world with forms that could never
quite exist in reality.

- Translucent petals
- Iridescent leaves
- Bioluminescence
- Spiral and fractal growth
- Delicate membranes
- Glass-like and silk-like organic materials
- Unusual branching patterns
- Flowers resembling underwater organisms
- Soft colour gradients
- Intricate leaf veins
- Glowing pollen and floating spores
- Subtle organic movement

Lighting is extremely important.

Consider soft shadows, atmospheric depth, backlit leaves, simulated
subsurface scattering, subtle bloom, ambient occlusion, dew and
occasional shafts of light.

The ecosystem should have a coherent artistic colour palette that
can gradually evolve. Randomness should be constrained by aesthetic
principles to avoid visual chaos.

## Procedural botany

Plants should ideally be generated procedurally as actual 3D geometry.

Each plant has a genome describing its appearance, growth and behaviour.

Potential genetic parameters include:

- Stem height, thickness and curvature
- Branching probability and angles
- Growth direction
- Leaf arrangement and distribution
- Leaf shape, curvature and size
- Flower structure
- Petal count, shape and arrangement
- Symmetry
- Colour and colour gradients
- Surface properties and translucency
- Bioluminescence
- Growth speed
- Lifespan
- Preferred environmental conditions
- Reproductive behaviour
- Response to light and neighbouring plants

Explore appropriate procedural techniques such as:

- Parametric surfaces
- Bézier curves and splines
- L-systems
- Phyllotaxis
- Space colonization algorithms
- Recursive branching
- Mathematical flower and leaf generation
- Shader-based geometry deformation

The goal is for the system to generate genuinely different plant
structures, beyond simply recolouring predefined models.

## Genetics and evolution

Plants should be able to:

- Flower
- Produce pollen
- Cross-pollinate
- Hybridize
- Produce seeds
- Inherit characteristics from their parents
- Mutate
- Develop new visual characteristics
- Carry dormant traits that reappear generations later

For example, a tall plant with translucent blue bell-shaped flowers
might cross-pollinate with a low creeping plant with golden spiral
leaves, producing a creeping vine with luminous blue spiral flowers.

Mutations should occasionally produce something genuinely surprising.

Two users starting with identical ecosystems should eventually have
very different gardens.

Consider a persistent genetic memory or dormant seed bank that allows
traits from previous generations to reappear long after their original
plants have died.

## Ecosystem simulation

The environment should be a shared three-dimensional volume with
limited space and resources.

Potential environmental properties:

- Light availability
- Moisture
- Nutrients
- Temperature
- Humidity
- Soil composition
- Available growing space
- Local vegetation density
- Organic matter

Plants should influence their surroundings and each other.

Examples:

- A large leaf creates shade that encourages shade-loving plants.
- A climbing plant discovers and follows another plant's stem.
- Roots compete for resources.
- Fallen leaves decompose and enrich the soil.
- A dying plant opens up a previously shaded area.
- Dormant seeds germinate when conditions become favourable.
- Moss colonizes exposed surfaces.
- Different plant populations gradually become dominant.

The ecosystem should naturally progress through periods of growth,
maturity, overcrowding, decline, decay and regeneration.

A simplified ecological simulation is sufficient. Emergent behaviour
and visual interest are more important than scientific accuracy.

## Time

The ecosystem evolves according to real-world elapsed time.

When the application is closed, no continuous background processing
should be required.

Save the simulation state and timestamp locally. When the application
is reopened, calculate the elapsed time and advance the simulation
accordingly.

The simulation should handle anything from a few minutes to several
months of absence efficiently.

Consider deterministic, seeded randomness and a simulation architecture
that produces consistent results regardless of how often the user
opens the application.

Possible features:

- Real local day and night cycle
- Morning dew
- Changing light direction and colour
- Flowers opening and closing
- Nocturnal bioluminescence
- Seasonal changes
- Occasional environmental events
- Optional accelerated visualization of changes since the last visit

The simulation should be independent of rendering and frame rate.

## User interaction

The user is an occasional gardener and observer.

Possible interactions include:

- Watering a particular area
- Applying fertilizer
- Pruning leaves, branches or entire plants
- Encouraging certain plants to spread
- Influencing environmental conditions
- Inspecting individual flowers and leaves
- Zooming in to discover small details

Gardening should influence the trajectory of the ecosystem.

For example, pruning a large leaf might allow light to reach the
forest floor, triggering entirely different growth over the following
days.

Watering and fertilizing are optional interventions. The ecosystem
should have its own natural moisture and nutrient cycles.

The interface should be minimal, tactile and unobtrusive.

Consider:

- Direct touch interaction
- Pinch to zoom
- Subtle camera movement
- Device orientation-based parallax
- Limited orbiting or looking around
- Contextual controls that disappear when unused
- Optional subtle environmental audio

The default screen should be almost entirely occupied by the ecosystem.

## Death and regeneration

There is no conventional game-over state.

When plants die, their remains gradually dry, fade, decompose or
become colonized by other organisms.

A dying ecosystem should have its own visual beauty.

If an entire generation disappears, new and potentially very different
plants should eventually emerge.

Returning after a long absence should always be an opportunity for
discovery, never a punishment.

## Technical direction

Primary target:

- Mobile-first Progressive Web App
- Android
- Firefox for Android
- Portrait orientation
- Fully functional offline after initial loading

Suggested technology stack:

- TypeScript
- Three.js
- WebGL 2
- Custom GLSL vertex and fragment shaders
- IndexedDB for persistence
- Service worker for offline operation
- Vite for development and bundling

WebGL 2 should be the baseline. Do not depend on WebGPU availability
in Firefox for Android.

No backend, account or internet connection should be required for
the core experience.

## Rendering and performance

Aim for beautiful real-time graphics at a sustainable 30 fps on
reasonably modern Android hardware, with adaptive quality settings.

Possible optimization techniques:

- Instanced rendering for leaves, petals, moss and repeated geometry
- Procedurally generated and batched geometry
- Shared materials
- Per-instance genetic and visual attributes
- Vertex shader-based growth and movement
- Texture atlases
- Level of detail based on camera distance
- Adaptive internal rendering resolution
- Cached lighting and environmental calculations
- Simplified shadow maps
- Efficient approximations of translucency
- Depth-based atmospheric effects
- Selective bloom
- Reduced rendering when the ecosystem is idle
- Pausing rendering when the application is hidden

Pay particular attention to mobile GPU limitations, transparency
overdraw, memory consumption, battery usage and thermal throttling.

The ecosystem is a relatively small, constrained volume, which should
allow significant visual detail without requiring a large open-world
rendering engine.

## Suggested architecture

Keep the following systems reasonably independent:

1. Ecosystem simulation
2. Environmental simulation
3. Genetics and inheritance
4. Procedural plant geometry generation
5. Rendering and shaders
6. Animation
7. User interaction
8. Persistence and elapsed-time simulation
9. PWA infrastructure

The simulation should be capable of running independently of the
renderer, allowing accelerated testing of months or years of evolution.

## Suggested development approach

This is still a concept under discussion. The following is a proposed
development order, not a finalized specification.

Phase 1 — Visual proof of concept

Create a small, exceptionally beautiful 3D botanical scene that
establishes the artistic direction, lighting, atmosphere, materials
and performance on Firefox Android.

Focus on visual quality before implementing extensive game mechanics.

Phase 2 — Procedural plant generation

Develop a flexible procedural botanical system capable of generating
a wide variety of beautiful, genetically parameterized plants.

Phase 3 — Growth and lifecycle

Implement germination, growth, flowering, wilting, death and decay.

Phase 4 — Ecosystem and evolution

Implement environmental interactions, reproduction, inheritance,
hybridization, mutation and natural regeneration.

Phase 5 — Persistent world

Implement offline persistence, elapsed-time simulation, long-term
evolution and PWA installation.

Phase 6 — Interaction and polish

Implement gardening interactions, camera controls, atmospheric
effects, sound and performance optimization.

## Guiding principle

The most important question throughout development is:

Would I enjoy opening this application simply to look at what has
grown since the last time I visited?

The result should feel like a small, beautiful, autonomous living
world that happens to exist inside my phone.
