import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { express, founder, recipes, type Program, type Species } from './botany/program'
import { firstFamily, nextFamily, mates, inheritedTrait, traitName, type PlantFamily } from './botany/breeding'
import { profile, startingGenome } from './botany/catalogue'
import type { StockView } from './botany/stock'
import type { Genome } from './botany/genome'
import { leaves } from './botany/leafRecipe'
import { useStudyViewer } from './useStudyViewer'
import Growth from './Growth'
import Icon from './Icon'
import './Inheritance.css'
import './Breeding.css'

export type Trial = {
  source?: Program
  donor: string
  history: PlantFamily[]
}

function start(species: Species, source: Program | undefined, donor: string): Trial {
  return { source, donor, history: [firstFamily(source ?? founder(species), donor)] }
}

type Props = {
  entry: StockView
  parent?: Program
  edited?: Genome
  trial?: Trial
  change: (trial: Trial) => void
  back: () => void
  onUse: (child: Program) => void
}

export default function Breeding({ entry, parent, edited, trial, change, back, onUse }: Props) {
  const { item, choice, stemLeaf } = entry
  const { species } = item
  const donors = useMemo(() => Object.keys(mates(species)), [species])
  const { canvas, backdrop, view, unavailable } = useStudyViewer()
  const current = useMemo(() => trial && trial.source === parent ? trial :
    start(species, parent, donors[parent?.axis.repeat.recessive ? 2 : 0]), [species, donors, parent, trial])
  const { history, donor } = current
  const family = history[history.length - 1]
  const members = useMemo(() => [...family.parents, ...family.offspring], [family])
  const [chosen, choose] = useState<number[]>([])
  const [focus, inspect] = useState<number>()
  const [whole, setWhole] = useState(false)
  const plant = focus === undefined ? undefined : members[focus]
  const ages = useRef({
    flower: species === 'Dandelion' ? 0.4 : 1,
    plant: species === 'Dandelion' ? 0.64 : profile(item.model).portrait,
  })
  const kind = !whole && item.flower !== undefined ? 'flower' : 'plant'
  const variant = kind === 'flower' ? item.flower! : item.stem ?? choice
  const model = kind === 'flower' ? 'Flower study' : item.model
  const genome = edited ?? (species === 'Moonveil' || species === 'Silverfrond' ? startingGenome(species, choice) : undefined)
  const nativeCount = genome?.family === 'Moonveil' ? genome.petals : genome?.pairs
  const organ = species === 'Silverfrond' && choice === 2 ? 'lobes' : recipes[species].organ.toLowerCase()
  function count(member: Program) {
    return express(species, member, nativeCount).count + ' ' + (organ === 'leaflet pairs' ? 'pairs' : organ)
  }
  const noun = species === 'Rose' ? 'rose' : 'plant'
  const first = history.length === 1
  function label(index: number) {
    if (index >= 2) return item.label + ' ' + (index-1)
    if (first) return index === 0 ? 'Lab ' + noun : donor
    const siblings = history[history.length-2].offspring
    return 'Parent ' + (siblings.indexOf(members[index])+1)
  }

  function inheritance(member: Program) {
    if (!member.alleles) return 'Breeding parent'
    const visible = member.axis.repeat.recessive
    if (visible) return 'Both parents passed on ' + traitName(visible)
    const hidden = member.alleles.find(g => g.repeat.recessive)?.repeat.recessive
    if (hidden) return 'One hidden copy of ' + traitName(hidden)
    return species === 'Rose' ? 'No ivory copies' : 'No hidden trait'
  }

  useLayoutEffect(() => {
    const age = ages.current[kind]
    if (plant) {
      view.current?.showPlant(model, variant, age, 0, plant, { inset: true, edited, parentVariant: choice })
      if (model === 'Stem study') view.current?.shapeLeaf(leaves[stemLeaf], false, age)
    } else view.current?.showFamily(entry, members, age, edited)
  }, [view, plant, members, model, variant, kind, entry, edited, choice, stemLeaf])
  const seek = useCallback((age: number) => {
    ages.current[kind] = age
    view.current?.seek(age, 0)
  }, [kind, view])

  function select(index: number) {
    choose(previous => previous.includes(index) ? previous.filter(i => i !== index) : [...previous.slice(-1), index])
  }
  function cross() {
    const next = nextFamily(family, chosen[0], chosen[1])
    change({ ...current, history: [...history, next] })
    choose([])
  }
  function undo() {
    const previous = history[history.length-2]
    choose(family.parents.map(p => previous.offspring.indexOf(p)))
    change({ ...current, history: history.slice(0,-1) })
  }
  function compare() {
    inspect(undefined)
    setWhole(false)
  }

  const pair = [...chosen].sort().map(i => i+1).join(' × ')
  const controls = plant ? item.flower !== undefined &&
    <button className="glass secondary" onClick={() => setWhole(!whole)}>{whole ? 'Flower' : 'Whole plant'}</button> :
    <>
      {!first && <button className="glass" aria-label="Previous generation" onClick={undo}><Icon name="back"/></button>}
      <button className="glass cross-pair" disabled={chosen.length !== 2} onClick={cross}>
        {chosen.length === 2 ? 'Cross ' + pair : 'Cross'}
      </button>
    </>

  return <main className="inheritance breeding">
    <header>
      <button className="glass" onClick={back}><Icon name="chevron"/>{species === 'Rose' ? 'Rose' : 'Back'}</button>
      <h1>{item.label} family</h1>
      <button className="glass" onClick={plant ? compare : () => inspect(2+(chosen[0] ?? 0))}>
        {plant ? 'Compare' : 'Inspect'}
      </button>
    </header>
    {focus !== undefined && <div className="paging glass">
      <button aria-label={'Previous ' + noun} onClick={() => inspect((focus+5)%6)}><Icon name="chevron"/></button>
      <span aria-live="polite">{label(focus)}</span>
      <button aria-label={'Next ' + noun} onClick={() => inspect((focus+1)%6)}><Icon name="chevron"/></button>
    </div>}
    <div className="family-stage">
      <canvas ref={backdrop} aria-hidden="true"/>
      <canvas ref={canvas} className="specimen" aria-label={plant ? 'Drag to rotate and pinch to zoom' : 'Two parents and four offspring'}/>
      {unavailable ? <p className="error">This study needs WebGL 2.</p> :
        !plant && <div className="family-grid">
          {family.parents.map((p, i) => <button key={i} onClick={() => inspect(i)}
            aria-label={'Inspect ' + label(i) + ', ' + count(p)}>
            {(!first || !i) && <span>{label(i)} <small>{count(p)}</small></span>}
          </button>)}
          <span className="parent-cross">×</span>
          {family.offspring.map((p, i) => <button key={p.seed} aria-pressed={chosen.includes(i)} onClick={() => select(i)}
            aria-label={label(i+2) + ', ' + count(p) + ', ' + inheritedTrait(p)}>
            <span><b>{i+1}</b>{count(p)}</span>
          </button>)}
          {first && <div className="family-donor">
            <select aria-label={item.flower !== undefined ? 'Pollen parent' : 'Second parent'} value={donor} onChange={event => {
              change(start(species, parent, event.target.value))
              choose([])
            }}>
              {donors.map(name => <option key={name}>{name}</option>)}
            </select>
            <small>{count(family.parents[1])}</small>
          </div>}
        </div>}
    </div>
    {plant ? <div className="family-summary">
      <div>
        <strong>{count(plant)} · {inheritedTrait(plant)}</strong>
        <p>{inheritance(plant)}</p>
      </div>
      {focus !== undefined && focus >= 2 && <button className="glass secondary" onClick={() => onUse(plant)}>Use {noun}</button>}
    </div> : <p className="cross-hint" aria-live="polite">
      {chosen.length === 0 ? 'Choose two offspring to cross' : chosen.length === 1
        ? inheritedTrait(family.offspring[chosen[0]]) + ' · Choose one more' : 'Ready to grow the next generation'}
    </p>}
    <Growth key={kind} family={model} variant={variant} hidden={unavailable} initialDay={ages.current[kind]} seek={seek}
      comparison={{ caption: 'Generation ' + family.generation, controls }}/>
  </main>
}
