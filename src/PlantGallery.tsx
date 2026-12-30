import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { isStudy, plantNames, profile, type PlantName } from './botany/catalogue'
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
  const [plant, setPlant] = useState<PlantName>()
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
    {plant ? <Player name={plant} change={setPlant} back={back}/> :
      <section>
        <div className="panel-title"><h2>Plant gallery</h2>
          <button aria-label="Close gallery" onClick={close}><Icon name="close"/></button>
        </div>
        {select && <div className="switcher catalogue-tabs">
          <button aria-pressed={!siblings} onClick={() => setSiblings(false)}>Garden plants</button>
          <button aria-pressed={siblings} onClick={() => setSiblings(true)}>Siblings</button>
        </div>}
        {siblings && select ? <Gallery current={current} select={select}/> : <>
          <button className="leaf-link" onClick={() => setPlant('Leaf study')}>
            <Icon name="fern"/>Compare Moonveil leaf growth<Icon name="chevron"/>
          </button>
          <PlantGrid choose={setPlant}/>
        </>}
      </section>}
  </dialog>
}

// Study links can name a starting form, such as &stem=woody.
function requested(key: string, names: readonly string[]) {
  const value = new URLSearchParams(location.search).get(key)?.toLowerCase()
  return Math.max(0, names.findIndex(label => label.toLowerCase() === value))
}

export function Modes({ plants, garden, together = false }: {
  plants?: () => void, garden?: () => void, together?: boolean
}) {
  return <nav className="switcher glass modes" aria-label="Study">
    <button aria-pressed={!together} onClick={plants} disabled={!plants}>Plants</button>
    <button aria-pressed={together} onClick={garden} disabled={!garden}>Garden</button>
  </nav>
}

export function PlantGrid({ choose }: { choose: (name: PlantName) => void }) {
  return <div className="plants">
    {plantNames.map(name => <button key={name} onClick={() => choose(name)}>
      <img alt="" src={import.meta.env.BASE_URL+'plants/'+name.toLowerCase().replace(' ', '-')+'.webp'}/>
      <span>{name}</span>
    </button>)}
  </div>
}

export function Player({ name, change, back, garden, lab }: {
  name: PlantName, change: (name: PlantName) => void, back: () => void, garden?: () => void, lab?: Experiments
}) {
  const { canvas, backdrop, view, unavailable } = useStudyViewer()
  const age = useRef([0, 0])
  const isLeaf = name === 'Leaf study'
  const isStem = name === 'Stem study'
  const { variants } = profile(name)
  const kind = isStem ? 'Stem' : isLeaf ? 'Leaf' : 'Flower'
  const [variant, setVariant] = useState(() => {
    if (name === 'Flower study') return requested('flower', variants)
    if (isStem) return requested('stem', variants)
    if (!isLeaf) return 0
    if (!garden) return leafReference
    return requested('leaf', variants)
  })
  const [stemLeaf, setStemLeaf] = useState<StemLeaf>(() => stemLeaves[requested('leaf', stemLeaves)])
  const [edits, setEdits] = useState<Record<string, LeafRecipe>>({})
  const [silhouette, setSilhouette] = useState(false)
  const species = leafNames[variant]
  const stemCanSwapLeaf = isStem && stemForm(variant)?.chooseLeaf
  const leaf = stemCanSwapLeaf ? leaves[stemLeaf] : isLeaf && species ? edits[species] ?? leaves[species] : undefined
  const [following, setFollowing] = useState(false)
  const [hidden, setHidden] = useState(false)
  const program = !isStudy(name) ? lab?.plants[name] : undefined
  const index = isStudy(name) ? -1 : plantNames.indexOf(name)
  useLayoutEffect(() => {
    // The paired Moonveil comparison is laid out for a front view.
    if (name === 'Leaf study' && variant === leafReference) view.current?.reset()
    view.current?.showPlant(name, variant, age.current[0], age.current[1], program)
  }, [name, variant, view, program])
  useLayoutEffect(() => {
    if (leaf) view.current?.shapeLeaf(leaf, silhouette, age.current[0])
    // A change of stem rebuilds the study, so the chosen leaf is applied again.
  }, [leaf, silhouette, variant, view])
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
    change(plantNames[(index + step + plantNames.length) % plantNames.length])
  }
  return <>
    <canvas ref={backdrop} aria-hidden="true"/>
    <canvas ref={canvas} className="specimen" aria-label={name + '. Drag to rotate and pinch to zoom.'}/>
    <div className="shade"/>
    <header>
      {!hidden && <>
        {garden ? <Modes plants={back} garden={garden}/> :
          <button className="glass garden-link" onClick={back}><Icon name="gallery"/>Gallery</button>}
        {isStudy(name) ? <span className="study-title">{name}</span> : <div className="paging glass">
          <button aria-label="Previous plant" onClick={() => next(-1)}><Icon name="chevron"/></button>
          {index+1} / {plantNames.length}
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
    {!hidden && variants.length > 1 && <div className="plant-options">
      {isStudy(name) ? <div className="glass study-picker">
        <button aria-label={'Previous ' + kind.toLowerCase()} onClick={() => setVariant((variant + variants.length - 1) % variants.length)}><Icon name="chevron"/></button>
        <select aria-label={kind + ' style'} value={variant} onChange={event => setVariant(Number(event.target.value))}>
          {variants.map((label, i) => <option key={label} value={i}>{isLeaf ? i+1 + ' · ' + label : label}</option>)}
        </select>
        <button aria-label={'Next ' + kind.toLowerCase()} onClick={() => setVariant((variant + 1) % variants.length)}><Icon name="chevron"/></button>
      </div> : <div className="glass switcher">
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
      <Growth key={name} family={name} hidden={hidden} variant={variant} lab={lab} close={back} seek={seek}
        leafControls={isLeaf && leaf && <LeafControls key={species} leaf={leaf} silhouette={silhouette} toggle={() => setSilhouette(!silhouette)}
          change={next => setEdits({ ...edits, [species]: next })}
          reset={() => setEdits({ ...edits, [species]: leaves[species] })}/>}/>}
  </>
}
