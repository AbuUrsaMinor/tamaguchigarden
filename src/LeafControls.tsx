import { useState } from 'react'
import { leaves, type LeafRecipe } from './botany/leafRecipe'
import Icon from './Icon'

type SurfaceTrait = 'sideVeins' | 'sheen' | 'mottling' | 'chevron'
type Trait = SurfaceTrait | 'breadth' | 'widest' | 'lobes' | 'thickness' | 'spines' | 'cup' | 'twist'
type Slider = [Trait, string, number, number, number]

function controls(g: LeafRecipe) {
  const maxWidth = g.basal ? 1 : g.spines !== undefined ? 2.45
    : g.division ? (g.division.pairs === 1 ? 1.74 : 0.9) : 3.68
  const sliders: Slider[] = [['breadth', 'Width', g.basal ? 0.16 : g.coiled ? 1.6 : 0.48, maxWidth, 0.01]]
  if (!g.fan && !g.coiled) sliders.push(['widest', 'Widest point', 0.16, 0.75, 0.01])
  if (g.spines !== undefined) sliders.push(['spines', 'Spine size', 0, 0.55, 0.01])
  else if (!g.basal && !g.wax && !g.coiled) sliders.push(['lobes', g.fan?.forks ? 'Notch depth' : 'Lobe depth', 0, g.windows ? 0.72 : 0.78, 0.01])
  if (g.basal) sliders.push(['cup', 'Fold', 0, 1.3, 0.01], ['twist', 'Twist', 0, 1.1, 0.01])
  if (!g.coiled) sliders.push(['thickness', 'Thickness', 0.008, g.wax ? 0.94 : g.basal ? 0.054 : 0.21, 0.001])
  if (g.surface) {
    sliders.push(['sideVeins', g.fan?.forks ? 'Fan veins' : g.basal || g.wax ? 'Strands' : 'Side veins', 0, 1, 0.01], ['mottling', 'Mottling', 0, 1, 0.01], ['sheen', 'Sheen', 0, 1, 0.01])
    if (g.notch) sliders.push(['chevron', 'Crescent', 0, 1, 0.01])
  }
  return sliders
}

function surfaceTrait(trait: Trait): trait is SurfaceTrait {
  return trait === 'sideVeins' || trait === 'mottling' || trait === 'sheen' || trait === 'chevron'
}

export default function LeafControls({ leaf, change, silhouette, toggle, reset }: {
  leaf: LeafRecipe, change: (next: LeafRecipe) => void, silhouette: boolean, toggle: () => void, reset: () => void
}) {
  const [editing, setEditing] = useState(false)
  const [index, setIndex] = useState(0)
  const options = controls(leaf)
  const [trait, label, min, max, step] = options[index]
  const value = surfaceTrait(trait) ? leaf.surface?.[trait] : leaf[trait]
  function adjust(next: number) {
    if (surfaceTrait(trait) && leaf.surface) {
      change({ ...leaf, surface: { ...leaf.surface, [trait]: next } })
    } else change({ ...leaf, [trait]: next })
  }
  const toothed = !!leaf.margin.count
  return <>
    <button className="glass" aria-pressed={silhouette} onClick={toggle}>Silhouette</button>
    <button className="glass" aria-expanded={editing} onClick={() => setEditing(!editing)}>Shape</button>
    {editing && <div className="blade-traits">
      {!leaf.basal && !leaf.coiled && <button className="glass" aria-pressed={toothed}
        onClick={() => change({ ...leaf, margin: toothed ? leaves.Lilac.margin : leaves.Willow.margin })}>Willow teeth</button>}
      {options.length === 1 ? <span>{label}</span> :
        <select aria-label="Leaf trait" value={trait} onChange={e => setIndex(e.target.selectedIndex)}>
          {options.map(([key, title]) => <option key={key} value={key}>{title}</option>)}
        </select>}
      <button className="glass" title="Reset leaf" onClick={reset}><Icon name="reset"/></button>
      <input type="range" min={min} max={max} step={step} aria-label={label} value={value}
        onChange={e => adjust(Number(e.target.value))}/>
    </div>}
  </>
}
