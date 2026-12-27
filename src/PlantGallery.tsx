import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { plantNames, profile, type PlantName } from './botany/catalogue'
import type { Genome } from './botany/genome'
import { useStudyViewer } from './useStudyViewer'
import Gallery from './Gallery'
import Growth from './Growth'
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

export function Player({ name, change, back, garden }: {
  name: PlantName, change: (name: PlantName) => void, back: () => void, garden?: () => void
}) {
  const { canvas, backdrop, view, unavailable } = useStudyViewer()
  const age = useRef([0, 0])
  const [variant, setVariant] = useState(0)
  const [following, setFollowing] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { variants } = profile(name)
  const index = plantNames.indexOf(name)
  useLayoutEffect(() => {
    view.current?.showPlant(name, variant, age.current[0], age.current[1])
  }, [name, variant, view])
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
        {name === 'Leaf study' ? <span className="leaf-title">Moonveil</span> : <div className="paging glass">
          <button aria-label="Previous plant" onClick={() => next(-1)}><Icon name="chevron"/></button>
          {index+1} / {plantNames.length}
          <button aria-label="Next plant" onClick={() => next(1)}><Icon name="chevron"/></button>
        </div>}
      </>}
      <button className={hidden ? 'restore' : 'glass'} title={hidden ? 'Show controls' : 'Hide controls'}
        onClick={() => setHidden(!hidden)}><Icon name={hidden ? 'show' : 'hide'}/></button>
    </header>
    {!hidden && name === 'Leaf study' && <div className="leaf-labels">
      <span>1 · Scaling</span>
      <span>2 · Unfolding</span>
    </div>}
    {!hidden && variants.length > 0 && <div className="plant-options">
      <div className="glass switcher">
        {variants.map((label, i) => <button key={label} aria-pressed={variant === i}
          onClick={() => setVariant(i)}>{label}</button>)}
      </div>
      {name === 'Silverfrond' && <button className="glass secondary" onClick={() => setFollowing(!following)}>{following ? 'Whole fern' : 'Follow curl'}</button>}
    </div>}
    {unavailable ? <p className="error">This study needs WebGL 2. Try enabling hardware acceleration.</p> :
      <Growth key={name} family={name} hidden={hidden} close={back} seek={seek}/>}
  </>
}
