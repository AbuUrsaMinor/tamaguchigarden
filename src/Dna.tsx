import { useRef, useState } from 'react'
import { moonveil } from './botany/genome'
import { secondMoonveil } from './botany/mornings'
import { depth, duplicate, express, founder, graft, maxDepth, moonveilPlan, mutate, recipes,
  type Program, type Programs, type Slot, type Species } from './botany/program'

export type Experiments = {
  plants: Programs
  update: (name: Species, next?: Program) => void
  undo: (name: Species) => void
}

export default function Dna({ name, variant, lab, done }: { name: Species, variant: number, lab: Experiments, done: () => void }) {
  const sources = (Object.keys(recipes) as Species[]).filter(key => key !== name)
  const [source, setSource] = useState(sources[0])
  const [slot, setSlot] = useState<Slot>('repeat')
  const sibling = useRef(0)
  const plant = lab.plants[name] ?? founder(name)
  const donor = lab.plants[source] ?? founder(source)
  const full = depth(donor.axis.repeat.shape) >= maxDepth
  const { repeat } = plant.axis
  const { breadth, reach } = repeat.shape
  const levels = depth(repeat.shape)
  const sourceFlower = variant && secondMoonveil.family === 'Moonveil' ? secondMoonveil : moonveil
  const plan = name === 'Moonveil' ? moonveilPlan(sourceFlower, plant) : undefined
  const count = express(name, plant).count
  const organ = name === 'Silverfrond' && variant === 2 ? 'Lobes' : recipes[name].organ
  return <div role="region" className="dna" aria-label="Plant DNA">
    <div>
      <h2>{name} <small>Gen {plant.generation}</small></h2>
      <button disabled={!lab.plants[name]} onClick={() => lab.undo(name)}>Undo</button>
      <button disabled={!lab.plants[name]} onClick={() => lab.update(name)}>Reset</button>
      <button onClick={done}>Done</button>
    </div>
    <p aria-live="polite">
      {plan ? <>Leaves {plan.flower.leaves} <span>›</span> Blooms {plan.delays?.length ?? plan.flower.blooms} <span>›</span> Petals {plan.flower.petals}</>
        : <>{organ} {count} <span>›</span> Shape {breadth} × {reach}</>}
      <span>›</span> Depth {levels}
    </p>
    <div>
      <button className="primary" onClick={() => lab.update(name, mutate(plant, sibling.current++))}>Mutate</button>
      <button className="glass" disabled={levels >= maxDepth}
        onClick={() => lab.update(name, duplicate(plant))}>Fractal +</button>
    </div>
    <div>
      <select aria-label="Graft from" value={source} onChange={e => {
          const key = e.target.value as Species
          if (slot === 'branch' && depth((lab.plants[key] ?? founder(key)).axis.repeat.shape) >= maxDepth) setSlot('repeat')
          setSource(key)
        }}>
        {sources.map(key => <option key={key} value={key}>{key}{lab.plants[key] ? ' · G'+lab.plants[key]?.generation : ''}</option>)}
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
