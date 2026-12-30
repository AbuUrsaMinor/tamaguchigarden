import type { LeafRecipe } from './leafRecipe.ts'
import type { Expression } from './program.ts'

// Keep the host's veins, joints and folding method. Apply the same inherited
// outline to every section, including the leaflets of divided leaves.
export function inheritedLeaf(leaf: LeafRecipe, form: Expression): LeafRecipe {
  const { foliage, width, length, lift, outline } = form
  return {
    ...leaf,
    length: leaf.length * (1 + foliage.length + 0.35*(length - 1)),
    breadth: leaf.breadth * Math.max(0.52, 1 + foliage.width + 0.48*(width - 1)),
    lobes: Math.max(0, Math.min(0.82, leaf.lobes + foliage.cut)),
    cup: leaf.cup + 0.18*lift,
    outline,
  }
}
