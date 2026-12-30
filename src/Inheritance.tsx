import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { crossLeaves, firstFamily, inheritedBlade, leafEdge, type LeafGenes } from './botany/leafInheritance'
import { useStudyViewer } from './useStudyViewer'
import Growth from './Growth'
import Icon from './Icon'
import './Inheritance.css'

function Traits({ genes }: { genes: LeafGenes }) {
  const blade = inheritedBlade(genes)
  const carrier = genes.edge[0] !== genes.edge[1]
  return <div className="inherited-traits">
    <div><span>Edge</span><strong>{leafEdge(genes)}</strong></div>
    <div><span>Side veins</span><strong>{blade.veins.length} pairs</strong></div>
    <p>{genes.edge.join(' + ')}{carrier && ' · Smooth is hidden'}</p>
  </div>
}

export default function Inheritance({ back }: { back: () => void }) {
  const { canvas, backdrop, view, unavailable } = useStudyViewer()
  const [history, setHistory] = useState([firstFamily])
  const [selected, setSelected] = useState<number[]>([])
  const [focus, setFocus] = useState<number>()
  const age = useRef(1)
  const family = history[history.length - 1]
  const members = useMemo(() => [...family.parents, ...family.offspring], [family])
  const inspecting = focus !== undefined
  const label = (index: number) => {
    if (index >= 2) return 'Leaf ' + members[index].name
    return family.generation === 1 ? members[index].name : 'Parent ' + members[index].name
  }

  useLayoutEffect(() => {
    view.current?.showLeafFamily(focus === undefined ? members : [members[focus]], age.current)
  }, [focus, members, view])
  const seek = useCallback((day: number) => {
    age.current = day
    view.current?.seek(day, 0)
  }, [view])

  function select(index: number) {
    setSelected(previous => previous.includes(index)
      ? previous.filter(i => i !== index)
      : [...previous.slice(-1), index])
  }
  function cross() {
    const next = crossLeaves(family, selected[0], selected[1])
    setHistory([...history, next])
    setSelected([])
  }
  function undo() {
    const previous = history[history.length - 2]
    setSelected(family.parents.map(parent => previous.offspring.indexOf(parent)))
    setHistory(history.slice(0, -1))
  }
  const pair = selected.map(i => i + 1).sort().join(' × ')
  const controls = inspecting ?
    <button className="glass secondary" onClick={() => setFocus(undefined)}>Family</button> :
    <>
      {history.length > 1 && <button className="glass" aria-label="Previous generation" onClick={undo}><Icon name="back"/></button>}
      <button className="glass cross-pair" disabled={selected.length !== 2} onClick={cross}>
        {selected.length === 2 ? 'Cross ' + pair : 'Cross'}
      </button>
    </>

  return <main className="inheritance">
    <header>
      <button className="glass" onClick={back}><Icon name="gallery"/>Plants</button>
      <h1>Inheritance</h1>
      <button className="glass" onClick={() => setFocus(inspecting ? undefined : (selected[0] ?? 0) + 2)}>
        {inspecting ? 'Compare' : 'Inspect'}
      </button>
    </header>
    {inspecting && <div className="paging glass">
      <button aria-label="Previous leaf" onClick={() => setFocus((focus + members.length - 1) % members.length)}><Icon name="chevron"/></button>
      <span aria-live="polite">{label(focus)}</span>
      <button aria-label="Next leaf" onClick={() => setFocus((focus + 1) % members.length)}><Icon name="chevron"/></button>
    </div>}
    <div className="family-stage">
      <canvas ref={backdrop} aria-hidden="true"/>
      <canvas ref={canvas} className="specimen" aria-label={inspecting ? 'Drag to rotate and pinch to zoom' : 'Two parents and four offspring'}/>
      {unavailable ? <p className="error">This study needs WebGL 2. Try enabling hardware acceleration.</p> :
        !inspecting && <div className="family-grid">
          {family.parents.map((_, i) => <button key={i} onClick={() => setFocus(i)} aria-label={'Inspect ' + label(i)}>
            <span>{label(i)}</span>
          </button>)}
          <span className="parent-cross">×</span>
          {family.offspring.map(({ name, genes }, i) => <button key={name} onClick={() => select(i)}
            aria-pressed={selected.includes(i)} aria-label={'Leaf ' + name + ', ' + leafEdge(genes)}>
            <span><b>{selected.includes(i) ? <Icon name="check"/> : name}</b>{leafEdge(genes)}</span>
          </button>)}
        </div>}
    </div>
    {inspecting ? <Traits genes={members[focus].genes}/> :
      <p className="cross-hint" aria-live="polite">{['Choose two offspring to cross', 'Choose one more leaf', 'Ready to grow the next generation'][selected.length]}</p>}
    <Growth family="Leaf study" initialDay={1} hidden={unavailable} seek={seek}
      comparison={{ caption: 'Generation ' + family.generation, controls }}/>
  </main>
}
