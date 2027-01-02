import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { isStudy, profile } from './botany/catalogue'
import { stock, type Selection, type StockPlant, type StockView } from './botany/stock'
import { stemForm } from './botany/organStudies'
import { stemLeaves, type StemLeaf } from './botany/stemRecipe'
import type { Genome } from './botany/genome'
import { useStudyViewer } from './useStudyViewer'
import Gallery from './Gallery'
import Growth from './Growth'
import LeafControls from './LeafControls'
import { leafNames, leafReference, leaves, type LeafRecipe } from './botany/leafRecipe'
import type { Experiments } from './Dna'
import Icon from './Icon'
import './PlantGallery.css'

type Props = {
  current: Genome
  select?: (g: Genome) => void
  close: () => void
}

export default function PlantGallery({ current, select, close }: Props) {
  const panel = useRef<HTMLDialogElement>(null)
  const [siblings, setSiblings] = useState(false)
  const [plant, setPlant] = useState<Selection>()
  useLayoutEffect(() => {
    const node = panel.current!
    node.showModal()
    return () => node.close()
  }, [])
  function back() {
    setPlant(undefined)
  }
  return <dialog ref={panel} aria-label="Plant gallery"
    className={plant ? 'plant-view' : 'gallery-panel plant-gallery'}
    onCancel={e => { e.preventDefault(); if (plant) back(); else close() }}
    onClick={e => { if (e.target === e.currentTarget) close() }}>
    {plant ? <Player selected={plant} change={setPlant} back={back}/> :
      <section>
        <div className="panel-title"><h2>Plant gallery</h2>
          <button aria-label="Close gallery" onClick={close}><Icon name="close"/></button>
        </div>
        {select && <div className="switcher catalogue-tabs">
          <button aria-pressed={!siblings} onClick={() => setSiblings(false)}>Garden plants</button>
          <button aria-pressed={siblings} onClick={() => setSiblings(true)}>Siblings</button>
        </div>}
        {siblings && select ? <Gallery current={current} select={select}/> : <PlantGrid choose={setPlant}/>}
      </section>}
  </dialog>
}

// Study links can name a starting form, such as &stem=woody.
function requested(key: string, names: readonly string[]) {
  const value = new URLSearchParams(location.search).get(key)?.toLowerCase()
  return Math.max(0, names.findIndex(label => label.toLowerCase() === value))
}

export function Modes({ plants, garden, sandbox, together = false }: {
  plants?: () => void, garden?: () => void, sandbox?: () => void, together?: boolean
}) {
  return <nav className="switcher glass modes" aria-label="Laboratory">
    <button aria-pressed={!together} onClick={plants} disabled={!plants}>Plants</button>
    <button aria-pressed={together} onClick={garden} disabled={!garden}>Garden</button>
    {sandbox && <button onClick={sandbox}>Sandbox</button>}
  </nav>
}

export function PlantGrid({ choose }: { choose: (plant: StockPlant) => void }) {
  return <div className="plants" role="group" aria-label="Plant stock">
    {stock.map(plant => <button key={plant.slug} onClick={() => choose(plant)}>
      <img alt="" src={import.meta.env.BASE_URL+'plants/'+plant.slug+'.webp'} width="240" height="240"/>
      <span>{plant.label}</span>
    </button>)}
  </div>
}

export function Player({ selected, change, back, garden, lab, resume }: {
  resume?: StockView
  selected: Selection, change: (plant: StockPlant) => void, back: () => void, garden?: () => void, lab?: Experiments
}) {
  const { canvas, backdrop, view, unavailable } = useStudyViewer()
  const age = useRef([0, 0])
  const [wholeDay, setWholeDay] = useState<number>()
  const [closeup, setCloseup] = useState(false)
  const plant = typeof selected === 'string' ? undefined : selected
  const name = closeup ? 'Flower study' : typeof selected === 'string' ? selected : selected.model
  const isLeaf = name === 'Leaf study'
  const isStem = name === 'Stem study'
  const { variants } = profile(name)
  const kind = isStem ? 'Stem' : isLeaf ? 'Leaf' : 'Flower'
  const [choice, setVariant] = useState(() => {
    if (plant) return resume?.choice ?? 0
    if (name === 'Flower study') return requested('flower', variants)
    if (isStem) return requested('stem', variants)
    return requested('leaf', variants)
  })
  const variant = (closeup ? plant?.flower : plant?.stem) ?? choice
  const [stemLeaf, setStemLeaf] = useState<StemLeaf>(() => resume?.stemLeaf ?? stemLeaves[plant ? 0 : requested('leaf', stemLeaves)])
  const [edits, setEdits] = useState<Record<string, LeafRecipe>>({})
  const [silhouette, setSilhouette] = useState(false)
  const species = leafNames[variant]
  const stemCanSwapLeaf = isStem && stemForm(variant)?.chooseLeaf
  const leaf = stemCanSwapLeaf ? leaves[stemLeaf] : isLeaf && species ? edits[species] ?? leaves[species] : undefined
  const [following, setFollowing] = useState(false)
  const [hidden, setHidden] = useState(false)
  const program = plant ? lab?.plants[plant.species] : undefined
  const edited = lab?.traits[name + variant]
  const index = plant ? stock.indexOf(plant) : -1
  useLayoutEffect(() => {
    // The paired Moonveil comparison is laid out for a front view.
    if (name === 'Leaf study' && variant === leafReference) view.current?.reset()
    view.current?.showPlant(name, variant, age.current[0], age.current[1], program, { edited, parentVariant: choice })
  }, [name, variant, view, program, edited, choice])
  useLayoutEffect(() => {
    if (leaf) view.current?.shapeLeaf(leaf, silhouette, age.current[0])
    // A change of stem rebuilds the study, so the chosen leaf is applied again.
  }, [leaf, silhouette, variant, view, program])
  useLayoutEffect(() => {
    if (name === 'Silverfrond') view.current?.followCurl(following)
  }, [name, following, view])
  const seek = useCallback((day: number, thirst: number) => {
    age.current = [day, thirst]
    view.current?.seek(day, thirst)
  }, [view])
  function next(step: number) {
    setFollowing(false)
    setVariant(0)
    age.current = [0, 0]
    setCloseup(false)
    setWholeDay(undefined)
    setStemLeaf(stemLeaves[0])
    change(stock[(index + step + stock.length) % stock.length])
  }
  function toggleFlower() {
    if (!closeup) setWholeDay(age.current[0])
    age.current = [closeup ? wholeDay ?? 0 : 0, 0]
    setCloseup(!closeup)
  }
  return <>
    <canvas ref={backdrop} aria-hidden="true"/>
    <canvas ref={canvas} className="specimen" aria-label={(plant?.label ?? name) + '. Drag to rotate and pinch to zoom.'}/>
    <div className="shade"/>
    <header>
      {!hidden && <>
        {garden ? <Modes plants={back} garden={garden}/> :
          <button className="glass garden-link" onClick={back}><Icon name="gallery"/>Gallery</button>}
        {!plant ? <span className="study-title">{name}</span> : <div className="paging glass">
          <button aria-label="Previous plant" onClick={() => next(-1)}><Icon name="chevron"/></button>
          {index+1} / {stock.length}
          <button aria-label="Next plant" onClick={() => next(1)}><Icon name="chevron"/></button>
        </div>}
      </>}
      <button className={hidden ? 'restore' : 'glass'} title={hidden ? 'Show controls' : 'Hide controls'}
        onClick={() => setHidden(!hidden)}><Icon name={hidden ? 'show' : 'hide'}/></button>
    </header>
    {!hidden && isLeaf && !leaf && <div className="leaf-labels">
      <span>1 · Scaling</span>
      <span>2 · Unfolding</span>
    </div>}
    {!hidden && variants.length > 1 && (!plant || !isStudy(name) || stemCanSwapLeaf) && <div className="plant-options">
      {!plant ? <div className="glass study-picker">
        <button aria-label={'Previous ' + kind.toLowerCase()} onClick={() => setVariant((variant + variants.length - 1) % variants.length)}><Icon name="chevron"/></button>
        <select aria-label={kind + ' style'} value={variant} onChange={event => setVariant(Number(event.target.value))}>
          {variants.map((label, i) => <option key={label} value={i}>{isLeaf ? i+1 + ' · ' + label : label}</option>)}
        </select>
        <button aria-label={'Next ' + kind.toLowerCase()} onClick={() => setVariant((variant + 1) % variants.length)}><Icon name="chevron"/></button>
      </div> : !isStudy(name) && <div className="glass switcher">
        {variants.map((label, i) => <button key={label} aria-pressed={variant === i}
          onClick={() => setVariant(i)}>{label}</button>)}
      </div>}
      {name === 'Silverfrond' && <button className="glass secondary" onClick={() => setFollowing(!following)}>{following ? 'Whole fern' : 'Follow curl'}</button>}
      {stemCanSwapLeaf && <select className="glass stem-leaf" aria-label="Leaf on the stem" value={stemLeaf}
        onChange={event => setStemLeaf(event.target.value as StemLeaf)}>
        {stemLeaves.map(label => <option key={label}>{label}</option>)}
      </select>}
    </div>}
    {unavailable ? <p className="error">This study needs WebGL 2. Try enabling hardware acceleration.</p> :
      <Growth key={plant ? plant.slug + closeup : name} family={name} selection={plant && { item: plant, choice, stemLeaf }} hidden={hidden} variant={variant} lab={lab}
        initialDay={closeup ? undefined : wholeDay} close={plant ? undefined : back} seek={seek}
        comparison={plant && {
          caption: isStudy(name) ? plant.label + (closeup ? ' · Flower' : '') : undefined,
          controls: plant.flower !== undefined && <button className="glass flower-view" onClick={toggleFlower}>
            {closeup ? 'Whole plant' : 'Flower'}
          </button>,
        }}
        leafControls={isLeaf && leaf && <LeafControls key={species} leaf={leaf} silhouette={silhouette} toggle={() => setSilhouette(!silhouette)}
          change={next => setEdits({ ...edits, [species]: next })}
          reset={() => setEdits({ ...edits, [species]: leaves[species] })}/>}/>}
  </>
}
