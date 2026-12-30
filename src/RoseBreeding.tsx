import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { express, founder, type Program } from './botany/program'
import { firstRoses, nextRoses, pollenParents, rosePigment, type RoseFamily } from './botany/roseInheritance'
import { flowerNames, stemNames } from './botany/organStudies'
import { useStudyViewer } from './useStudyViewer'
import Growth from './Growth'
import Icon from './Icon'
import './Inheritance.css'
import './RoseBreeding.css'

type Donor = keyof typeof pollenParents
export type RoseTrial = {
  source?: Program
  donor: Donor
  history: RoseFamily[]
}

const petals = (rose: Program) => express('Rose', rose).count
const stockRose = founder('Rose')
const flower = flowerNames.indexOf('Rose')
const cane = stemNames.indexOf('Rose')

function start(source: Program | undefined, donor: Donor): RoseTrial {
  return { source, donor, history: [firstRoses(source ?? stockRose, donor)] }
}

type Props = {
  parent?: Program
  trial?: RoseTrial
  change: (trial: RoseTrial) => void
  back: () => void
  onUseRose: (rose: Program) => void
}

export default function RoseBreeding({ parent, trial, change, back, onUseRose }: Props) {
  const { canvas, backdrop, view, unavailable } = useStudyViewer()
  const current = useMemo(() => trial && trial.source === parent ? trial : start(parent, parent?.axis.repeat.ivory ? 'Plum' : 'Ivory'), [parent, trial])
  const { history, donor } = current
  const family = history[history.length - 1]
  const members = useMemo(() => [...family.parents, ...family.offspring], [family])
  const [chosen, choose] = useState<number[]>([])
  const [focus, inspect] = useState<number>()
  const [whole, setWhole] = useState(false)
  const rose = focus === undefined ? undefined : members[focus]
  const ages = useRef({ flower: 1, cane: 1 })
  const kind = whole ? 'cane' : 'flower'
  const variant = whole ? cane : flower
  const model = whole ? 'Stem study' : 'Flower study'
  const first = history.length === 1
  function label(index: number) {
    if (index >= 2) return 'Rose ' + (index-1)
    if (first) return index === 0 ? 'Lab rose' : donor
    const siblings = history[history.length-2].offspring
    return 'Parent ' + (siblings.indexOf(members[index])+1)
  }

  function inheritance(member: Program) {
    if (!member.alleles) return 'Breeding parent'
    const copies = member.alleles.filter(g => g.repeat.ivory).length
    if (copies === 2) return 'Both parents passed on ivory'
    if (copies === 1) return 'One hidden copy of ivory'
    return 'No ivory copies'
  }

  useLayoutEffect(() => {
    const age = ages.current[kind]
    if (rose) view.current?.showPlant(model, variant, age, 0, rose, { inset: true })
    else view.current?.showRoseFamily(members, age)
  }, [view, rose, members, model, variant, kind])
  const seek = useCallback((age: number) => {
    ages.current[kind] = age
    view.current?.seek(age, 0)
  }, [kind, view])

  function select(index: number) {
    choose(previous => previous.includes(index) ? previous.filter(i => i !== index) : [...previous.slice(-1), index])
  }
  function cross() {
    const next = nextRoses(family, chosen[0], chosen[1])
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
  const controls = rose ?
    <button className="glass secondary" onClick={() => setWhole(!whole)}>{whole ? 'Flower' : 'Whole plant'}</button> :
    <>
      {!first && <button className="glass" aria-label="Previous generation" onClick={undo}><Icon name="back"/></button>}
      <button className="glass cross-pair" disabled={chosen.length !== 2} onClick={cross}>
        {chosen.length === 2 ? 'Cross ' + pair : 'Cross'}
      </button>
    </>

  return <main className="inheritance roses">
    <header>
      <button className="glass" onClick={back}><Icon name="chevron"/>Rose</button>
      <h1>Rose family</h1>
      <button className="glass" onClick={rose ? compare : () => inspect(2+(chosen[0] ?? 0))}>
        {rose ? 'Compare' : 'Inspect'}
      </button>
    </header>
    {focus !== undefined && <div className="paging glass">
      <button aria-label="Previous rose" onClick={() => inspect((focus+5)%6)}><Icon name="chevron"/></button>
      <span aria-live="polite">{label(focus)}</span>
      <button aria-label="Next rose" onClick={() => inspect((focus+1)%6)}><Icon name="chevron"/></button>
    </div>}
    <div className="family-stage">
      <canvas ref={backdrop} aria-hidden="true"/>
      <canvas ref={canvas} className="specimen" aria-label={rose ? 'Drag to rotate and pinch to zoom' : 'Two roses and four offspring'}/>
      {unavailable ? <p className="error">This study needs WebGL 2.</p> :
        !rose && <div className="family-grid">
          {family.parents.map((p, i) => <button key={i} onClick={() => inspect(i)}
            aria-label={'Inspect ' + label(i) + ', ' + petals(p) + ' petals'}>
            {(!first || !i) && <span>{label(i)} <small>{petals(p)} petals</small></span>}
          </button>)}
          <span className="parent-cross">×</span>
          {family.offspring.map((p, i) => <button key={p.seed} aria-pressed={chosen.includes(i)} onClick={() => select(i)}
            aria-label={'Rose ' + (i+1) + ', ' + petals(p) + ' petals, ' + rosePigment(p)}>
            <span><b>{i+1}</b>{petals(p)} petals</span>
          </button>)}
          {first && <div className="rose-donor">
            <select aria-label="Pollen parent" value={donor} onChange={event => {
              change(start(parent, event.target.value as Donor))
              choose([])
            }}>
              {Object.keys(pollenParents).map(name => <option key={name}>{name}</option>)}
            </select>
            <small>{petals(family.parents[1])} petals</small>
          </div>}
        </div>}
    </div>
    {rose ? <div className="rose-summary">
      <div>
        <strong>{petals(rose)} petals · {rosePigment(rose)}</strong>
        <p>{inheritance(rose)}</p>
      </div>
      {focus !== undefined && focus >= 2 && <button className="glass secondary" onClick={() => onUseRose(rose)}>Use rose</button>}
    </div> : <p className="cross-hint" aria-live="polite">
      {chosen.length === 0 ? 'Choose two offspring to cross' : chosen.length === 1
        ? rosePigment(family.offspring[chosen[0]]) + ' · Choose one more' : 'Ready to grow the next generation'}
    </p>}
    <Growth key={kind} family={model} variant={variant} hidden={unavailable} initialDay={ages.current[kind]} seek={seek}
      comparison={{ caption: 'Generation ' + family.generation, controls }}/>
  </main>
}
