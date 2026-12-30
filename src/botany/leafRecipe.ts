// Distances are in the same model units as the stalk. Fractions along the
// midrib describe the material, so vein identities survive a change of pose.
// Pigment and vein colours use the tissue shader's RGB space. Contrast,
// relief and sheen are independent of where the veins attach.
export type LeafSurface = {
  pigment: [number, number, number]
  vein: [number, number, number]
  midrib: number
  sideVeins: number
  relief: number
  mottling: number
  sheen: number
  chevron: number
  network?: number
}

export type LeafRecipe = {
  outline?: (t: number, samples: number) => number
  surface?: LeafSurface
  petiole?: number
  asymmetry?: number
  fold?: number
  fan?: { spread: number, rays: number, forks: boolean }
  division?: { pairs: number, angle: number, axis: number }
  basal?: boolean
  coiled?: boolean
  wax?: boolean
  spines?: number
  // Signed gaps between consecutive veins, counting out from the base.
  windows?: readonly { gap: number, size: number }[]
  notch?: number
  length: number
  breadth: number
  widest: number
  base: number
  tip: number
  shoulder: number
  rake: number
  veins: readonly number[]
  lobes: number
  margin: { count: number, depth: number, peak: number }
  thickness: number
  cup: number
  twist: number
}

const smooth = { count: 0, depth: 0, peak: 0.5 }
export const leaves = {
  Willow: {
    surface: {
      pigment: [0.247, 0.443, 0.15], vein: [0.82, 0.88, 0.44],
      midrib: 0.93, sideVeins: 0.52, relief: 0.18, mottling: 0.39, sheen: 0.21, chevron: 0, network: 10,
    },
    length: 4.12, breadth: 1.06, widest: 0.37, base: 0.72, tip: 1.32, shoulder: 0,
    veins: Array.from({ length: 14 }, (_, i) => 0.048 + i * 0.064 + 0.009*Math.sin(i*1.6)), rake: 0.88, lobes: 0,
    margin: { count: 44, depth: 0.023, peak: 0.78 }, thickness: 0.013, cup: 0.19, twist: 0.26,
  },
  Lilac: {
    surface: {
      pigment: [0.255, 0.346, 0.105], vein: [0.785, 0.819, 0.426],
      midrib: 0.76, sideVeins: 0.67, relief: 0.18, mottling: 0.36, sheen: 0.10, chevron: 0, network: 5.4,
    },
    length: 3.48, breadth: 2.92, widest: 0.245, base: 0.26, tip: 1.49, shoulder: 1.18,
    veins: [0.021, 0.066, 0.135, 0.295, 0.46, 0.632, 0.76], rake: 0.78, lobes: 0,
    margin: smooth, thickness: 0.024, cup: 0.13, twist: 0.11,
  },
  'White oak': {
    surface: {
      pigment: [0.285, 0.375, 0.105], vein: [0.89, 0.76, 0.34],
      midrib: 0.92, sideVeins: 0.54, relief: 0.35, mottling: 0.71, sheen: 0.13, chevron: 0,
    },
    length: 4.12, breadth: 2.47, widest: 0.58, base: 0.58, tip: 0.67, shoulder: 0, petiole: 0.69, asymmetry: 1.76,
    veins: [0.111, 0.313, 0.565, 0.772], rake: 0.49, lobes: 0.505,
    margin: smooth, thickness: 0.033, cup: 0.16, twist: 0.17,
  },
  Maple: {
    surface: {
      pigment: [0.59, 0.66, 0.095], vein: [0.24, 0.28, 0.048],
      midrib: 0.91, sideVeins: 0.63, relief: 0.91, mottling: 0.85, sheen: 0.14, chevron: 0,
    },
    length: 2.98, breadth: 3.60, widest: 0.48, base: 0.3, tip: 1, shoulder: 0,
    veins: [], rake: 0, lobes: 0.36, fan: { spread: 2.43, rays: 2, forks: false },
    margin: smooth, thickness: 0.022, cup: 0.14, twist: 0.1,
  },
  Holly: {
    surface: {
      pigment: [0.062, 0.245, 0.126], vein: [0.55, 0.67, 0.25],
      midrib: 0.73, sideVeins: 0.17, relief: 0.37, mottling: 0.36, sheen: 0.79, chevron: 0,
    },
    length: 4.12, breadth: 1.98, widest: 0.415, base: 0.69, tip: 1.15, shoulder: 0, petiole: 0.65,
    veins: [0.143, 0.284, 0.443, 0.626, 0.76], rake: 0.72, lobes: 0, spines: 0.36,
    margin: smooth, thickness: 0.059, cup: 0.22, twist: 0.23,
  },
  Clover: {
    surface: {
      pigment: [0.458, 0.629, 0.221], vein: [0.82, 0.88, 0.47],
      midrib: 0.32, sideVeins: 0.26, relief: 0.105, mottling: 0.37, sheen: 0.045, chevron: 0.56,
    },
    length: 1.56, breadth: 1.48, widest: 0.61, base: 0.68, tip: 0.44, shoulder: 0,
    veins: [0.13, 0.27, 0.39, 0.5, 0.61, 0.72, 0.83], rake: 0.49, lobes: 0,
    division: { pairs: 1, angle: 1.68, axis: 2.29 }, notch: 0.16,
    margin: smooth, thickness: 0.017, cup: 0.23, twist: 0.06,
  },
  Walnut: {
    surface: {
      pigment: [0.53, 0.694, 0.285], vein: [0.83, 0.829, 0.462],
      midrib: 0.67, sideVeins: 0.41, relief: 0.32, mottling: 0.37, sheen: 0.26, chevron: 0,
    },
    length: 1.54, breadth: 0.68, widest: 0.43, base: 0.62, tip: 1.18, shoulder: 0, fold: 0.245,
    veins: [0.08, 0.22, 0.36, 0.52, 0.69, 0.82], rake: 0.91, lobes: 0,
    division: { pairs: 4, angle: 1.11, axis: 3.13 },
    margin: smooth, thickness: 0.018, cup: 0.12, twist: 0.125,
  },
  Fern: {
    surface: {
      pigment: [0.285, 0.474, 0.142], vein: [0.67, 0.703, 0.337],
      midrib: 0.78, sideVeins: 0.39, relief: 0.36, mottling: 0.65, sheen: 0.12, chevron: 0,
    },
    length: 4.63, breadth: 2.87, widest: 0.39, base: 0.55, tip: 0.93, shoulder: 0,
    veins: [], rake: 0.44, lobes: 0.55, coiled: true,
    margin: smooth, thickness: 0.018, cup: 0.06, twist: 0.14,
  },
  Grass: {
    surface: {
      pigment: [0.31, 0.612, 0.206], vein: [0.78, 0.886, 0.45],
      midrib: 0.65, sideVeins: 0.36, relief: 0.23, mottling: 0.28, sheen: 0.29, chevron: 0,
    },
    length: 4.94, breadth: 0.255, widest: 0.22, base: 0.06, tip: 0.91, shoulder: 0,
    veins: [], rake: 0, lobes: 0, basal: true,
    margin: smooth, thickness: 0.014, cup: 0.51, twist: 0.69,
  },
  Ginkgo: {
    surface: {
      pigment: [0.584, 0.681, 0.211], vein: [0.91, 0.91, 0.43],
      midrib: 0, sideVeins: 0.23, relief: 0.08, mottling: 0.30, sheen: 0.06, chevron: 0,
    },
    length: 2.51, breadth: 3.66, widest: 0.52, base: 0.3, tip: 1, shoulder: 0,
    veins: [], rake: 0, lobes: 0.21, fan: { spread: 1.06, rays: 4, forks: true },
    margin: smooth, thickness: 0.029, cup: 0.21, twist: 0.14,
  },
  Monstera: {
    surface: {
      pigment: [0.2, 0.424, 0.057], vein: [0.66, 0.826, 0.29],
      midrib: 0.96, sideVeins: 0.59, relief: 0.7, mottling: 0.57, sheen: 0.46, chevron: 0,
    },
    length: 3.43, breadth: 3.58, widest: 0.27, base: 0.245, tip: 1.025, shoulder: 0.97,
    veins: [0.022, 0.094, 0.188, 0.31, 0.45, 0.594, 0.722, 0.874], rake: 1.29, lobes: 0.68,
    windows: [{ gap: 2, size: 0.72 }, { gap: 3, size: 1.08 }, { gap: 4, size: 0.78 }],
    margin: smooth, thickness: 0.034, cup: 0.123, twist: 0.18,
  },
  Succulent: {
    surface: {
      pigment: [0.422, 0.611, 0.518], vein: [0.947, 0.938, 0.78],
      midrib: 0.31, sideVeins: 0.41, relief: 0.105, mottling: 0.23, sheen: 0.14, chevron: 0, network: 17,
    },
    length: 4.18, breadth: 2.13, widest: 0.64, base: 0.94, tip: 0.49, shoulder: 0,
    veins: [], rake: 0.06, lobes: 0, wax: true,
    margin: smooth, thickness: 0.62, cup: 0.355, twist: 0.105,
  },
  Pear: {
    surface: {
      pigment: [0.29, 0.52, 0.1], vein: [0.74, 0.85, 0.38],
      midrib: 0.8, sideVeins: 0.55, relief: 0.24, mottling: 0.32, sheen: 0.46, chevron: 0, network: 7,
    },
    length: 3.6, breadth: 2.0, widest: 0.42, base: 0.6, tip: 1.22, shoulder: 0, petiole: 0.75,
    veins: [0.07, 0.19, 0.32, 0.46, 0.6, 0.73], rake: 0.75, lobes: 0,
    margin: smooth, thickness: 0.022, cup: 0.18, twist: 0.1,
  },
  Birch: {
    surface: {
      pigment: [0.37, 0.59, 0.085], vein: [0.82, 0.9, 0.42],
      midrib: 0.76, sideVeins: 0.66, relief: 0.32, mottling: 0.3, sheen: 0.2, chevron: 0,
    },
    length: 3.3, breadth: 2.6, widest: 0.27, base: 0.48, tip: 1.45, shoulder: 0, petiole: 1.4,
    veins: [0.04, 0.16, 0.3, 0.45, 0.61], rake: 0.82, lobes: 0,
    margin: { count: 22, depth: 0.105, peak: 0.76 }, thickness: 0.016, cup: 0.12, twist: 0.15,
  },
} satisfies Record<string, LeafRecipe>

export const leafNames = Object.keys(leaves) as (keyof typeof leaves)[]
export const leafReference = leafNames.length

// Every integer is a side vein. Both halves share the same origins on the
// midrib, even when the lobes they feed lie at slightly different heights.
export function veinPhase(g: LeafRecipe, station: number) {
  const i = g.veins.findIndex(v => v > station)
  const next = i < 0 ? g.veins.length : i
  const a = g.veins[next - 1] ?? 0
  const b = g.veins[next] ?? 1
  return next + (station - a) / (b - a)
}

export function bladeSection(g: LeafRecipe, t: number, side: number) {
  const below = t < g.widest
  const u = below ? t / g.widest : (1 - t) / (1 - g.widest)
  const envelope = (u * (2 - u)) ** (below ? g.base : g.tip)
  const variation = g.asymmetry ?? 1
  const station = t + side * variation * 0.023 * Math.sin(11 * t + 0.7) * Math.sin(Math.PI * t)
  const phase = veinPhase(g, station)
  const bay = Math.abs(Math.sin(Math.PI * Math.max(1, phase))) ** 3.05
    * (0.9 + 0.14 * Math.sin(11 * t + side))
  const asymmetry = 1 + variation * (side * 0.036 * Math.sin(13 * t + 1) + 0.013 * Math.sin(33 * t + side))
    + (variation - 1) * (0.068*Math.sin(52*t + side) + 0.033*Math.sin(85*t - side))
  // A spine is a narrow peak at a vein ending, independent of lobe depth.
  const spike = g.spines && phase >= 0.5
    ? g.spines * (1 - 2 * Math.abs(phase - Math.round(phase))) ** 5 : 0
  // A short projecting tip beyond the rounded shoulders of a fleshy leaf.
  const beak = g.wax ? 1 - 0.87*Math.exp(-((1-t)**2)/0.00094) : 1
  const base = g.windows ? 1 - Math.exp(-((t*76)**1.55)) : 1
  const radius = 0.5 * g.breadth * envelope * asymmetry * (1 + spike) * beak * base * (g.outline?.(t, 52) ?? 1)
  const { count, depth, peak } = g.margin
  const tooth = (t * count + 0.16 * side + 1) % 1
  const edge = Math.min(tooth / peak, (1 - tooth) / (1 - peak)) * depth * envelope
  return { radius, phase, bay, edge }
}
