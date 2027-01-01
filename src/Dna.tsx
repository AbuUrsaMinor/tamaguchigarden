import { useRef, useState } from 'react'
import { traitValues, type Genome } from './botany/genome'
import { stock, type StockView } from './botany/stock'
import { startingGenome } from './botany/catalogue'
import { depth, duplicate, express, founder, graft, maxDepth, moonveilPlan, mutate, programTraits, recipes,
  type Program, type Programs, type Slot, type Species } from './botany/program'

export type Experiments = {
  breed: (view: StockView) => void
  plants: Programs
  traits: Record<string, Genome | undefined>
  edit: (key: string, genome?: Genome) => void
  update: (name: Species, next?: Program, replace?: boolean) => void
  undo: (name: Species) => void
}

export default function Dna({ lab, done, selection }: { selection: StockView, lab: Experiments, done: () => void }) {
  const { item: { species: name, label }, choice: variant } = selection
  const sources = stock.filter(item => item.species !== name)
  const [source, setSource] = useState(sources.find(item => item.species === 'Moonveil')?.species ?? sources[0].species)
  const [slot, setSlot] = useState<Slot>('repeat')
  const [editing, setEditing] = useState(false)
  const [traitIndex, setTraitIndex] = useState(0)
  const sibling = useRef(0)
  const [adjusted, setAdjusted] = useState(false)
  const plant = lab.plants[name] ?? founder(name)
  const donor = lab.plants[source] ?? founder(source)
  const full = depth(donor.axis.repeat.shape) >= maxDepth
  const { repeat } = plant.axis
  const { breadth, reach } = repeat.shape
  const levels = depth(repeat.shape)
  const key = name + variant
  const genome = name === 'Moonveil' || name === 'Silverfrond'
    ? lab.traits[key] ?? startingGenome(name, variant) : undefined
  const plan = genome?.family === 'Moonveil' ? moonveilPlan(genome, plant) : undefined
  const count = express(name, plant, genome?.family === 'Silverfrond' ? genome.pairs : undefined).count
  const organ = name === 'Silverfrond' && variant === 2 ? 'Lobes' : recipes[name].organ
  if (editing) {
    // The animation sets the opening angle and the variant buttons select subdivision.
    const options = genome ? traitValues(genome)
      .filter(trait => !['unfold', 'division'].includes(trait.key))
      .map(trait => ({ ...trait, adjust: undefined }))
      : programTraits(plant)
    const option = options[traitIndex]
    const { key: trait, value, spec: [title, min, max, step] } = option
    return <div className="dna" role="region" aria-label="Plant traits">
      <div>
        <h2>{label}</h2>
        {genome ? <button disabled={!lab.traits[key]} onClick={() => lab.edit(key)}>Reset traits</button>
          : <button disabled={!adjusted} onClick={() => {
            lab.undo(name)
            setAdjusted(false)
          }}>Revert</button>}
        <button onClick={() => setEditing(false)}>Done</button>
      </div>
      <div>
        <select aria-label="Trait" value={traitIndex} onChange={event => setTraitIndex(Number(event.target.value))}>
          {options.map(({ key, spec }, i) => <option key={key} value={i}>{spec[0]}</option>)}
        </select>
        <output>{value}</output>
      </div>
      <input type="range" aria-label={title} min={min} max={max} step={step} value={value}
        onChange={event => {
          const value = Number(event.target.value)
          if (option.adjust) {
            // All slider changes in one visit make a single undo step.
            lab.update(name, option.adjust(value), adjusted)
            setAdjusted(true)
          } else if (genome) lab.edit(key, { ...genome, [trait]: value })
        }}/>
    </div>
  }
  return <div role="region" className="dna" aria-label="Plant DNA">
    <div>
      <h2>{label} <small>Gen {plant.generation}</small></h2>
      <button disabled={!lab.plants[name]} onClick={() => lab.undo(name)}>Undo</button>
      <button disabled={!lab.plants[name] && !lab.traits[key]} onClick={() => {
        lab.update(name)
        lab.edit(key)
      }}>Reset</button>
      <button onClick={done}>Done</button>
    </div>
    <p aria-live="polite">
      {plan ? <>Leaves {plan.flower.leaves} <span>›</span> Blooms {plan.delays?.length ?? plan.flower.blooms} <span>›</span> Petals {plan.flower.petals}</>
        : <>{organ} {count} <span>›</span> Shape {breadth} × {reach}</>}
      <span>›</span> Depth {levels}
    </p>
    <div>
      <button className="glass" onClick={() => {
        setAdjusted(false)
        setEditing(true)
      }}>Traits</button>
      <button className="primary" onClick={() => lab.update(name, mutate(plant, sibling.current++))}>Mutate</button>
      <button className="glass" disabled={levels >= maxDepth}
        onClick={() => lab.update(name, duplicate(plant))}>Fractal +</button>
      <button className="glass breed-button" onClick={() => lab.breed(selection)}>Breed</button>
    </div>
    <div>
      <select aria-label="Graft from" value={source} onChange={e => {
          const key = e.target.value as Species
          if (slot === 'branch' && depth((lab.plants[key] ?? founder(key)).axis.repeat.shape) >= maxDepth) setSlot('repeat')
          setSource(key)
        }}>
        {sources.map(({ species: key, label }) => <option key={key} value={key}>{label}{lab.plants[key] ? ' · G'+lab.plants[key]?.generation : ''}</option>)}
      </select>
      <select aria-label="DNA branch" value={slot} onChange={e => setSlot(e.target.value as Slot)}>
        <option value="repeat">Pattern</option>
        {plan && <option value="foliage">Foliage</option>}
        <option value="shape">Shape</option>
        <option value="edge">Edge only</option>
        <option value="branch" disabled={full}>Side branch</option>
      </select>
      <button className="glass" disabled={full && slot === 'branch'} onClick={() => lab.update(name, graft(plant, donor, slot))}>Graft</button>
    </div>
  </div>
}
