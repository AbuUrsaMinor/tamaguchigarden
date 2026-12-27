import { useCallback, useEffect, useRef, useState } from 'react'
import Laboratory from './Laboratory'
import LivingGarden from './LivingGarden'
import type { World } from './botany/world'
import PlantGallery from './PlantGallery'
import Growth from './Growth'
import { morningCount } from './botany/mornings'
import { defaultMoss, mossForms, type MossForm } from './botany/forestFloor'
import { families, founders, readGenome, moonveil, offspring, same, traitValues, type Genome, type Family } from './botany/genome'
import { lighting, type Light } from './rendering/atmosphere'
import { viewer } from './rendering/viewer'
import Icon from './Icon'
import './App.css'

type Entry = { genome: Genome, image: string }
type Panel = 'Families' | 'Traits' | 'Lighting'
const collectionKey = 'tamaguchi:specimens:1'
const currentKey = 'tamaguchi:current:1'

function readPreviousSpecimens(): Entry[] {
  try {
    const data = JSON.parse(localStorage.getItem(collectionKey) ?? '[]')
    return data.flatMap((e: Entry) => {
      const genome = readGenome(e.genome)
      return genome && e.image?.startsWith('data:image/') ? [{ ...e, genome }] : []
    })
  } catch { return [] }
}

function readCurrent(key = currentKey, fallback: Genome = moonveil): Genome {
  try {
    return readGenome(JSON.parse(localStorage.getItem(key) ?? 'null')) ?? fallback
  } catch { /* Storage can be disabled. */ }
  return fallback
}

const familyKey = (name: Family) => currentKey + ':' + name
const number = (n: number) => String(n).padStart(2, '0')
const lightIcons = { Daylight: 'sun', Forest: 'sprout', Studio: 'studio', Night: 'moon' } as const
const morningNotes = [
  'Look at the fern, the space above the rock and the bare patch beside the root.',
  'The first Dewcaps have pushed up beside the mossy rock.',
  'Moonveil’s bud has risen above the little blue flowers.',
  'Moonveil is wide open. Look for the golden stamens.',
  'A tall fern frond has unrolled to the left of Moonveil.',
  'The purple globe on the right is opening. Look for Dewcaps on the left.',
  'Moonveil has bowed its head, revealing the first fork in a young tree.',
  'A few dry petals still cling to the flower.',
  'The flower has shed its petals and revealed a seed capsule.',
  'Another purple globe has opened beside the tree.',
  'The old stalk is gone. A new green bud stands above the rock.',
  'A second Moonveil has opened. Compare its colour and petals with the first.',
  'Look for the first pink blossoms among the leaves of the young tree.',
  'The crown is in bloom. The tree has reached its full garden size.',
]

export default function App() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const backdrop = useRef<HTMLCanvasElement>(null)
  const scene = useRef<ReturnType<typeof viewer> | null>(null)
  const [lab, setLab] = useState<'launch' | 'home' | undefined>(() => {
    const params = new URLSearchParams(location.search)
    return ['edit', 'living', 'simulate', 'mornings', 'clearing'].some(key => params.has(key)) ? undefined : 'launch'
  })
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const [genome, setGenome] = useState(() => readCurrent())
  const [pair, setPair] = useState(false)
  const [simulate, setSimulate] = useState(() => new URLSearchParams(location.search).has('simulate'))
  const [living, setLiving] = useState(() => simulate || new URLSearchParams(location.search).has('living'))
  const [morning, setMorning] = useState(() => !living && new URLSearchParams(location.search).has('mornings') ? 1 : 0)
  const mornings = morning > 0
  const [garden, setGarden] = useState(() => living || mornings || new URLSearchParams(location.search).has('clearing'))
  const showWorld = useCallback((world: World) => scene.current?.showWorld(world), [])
  const [hint, setHint] = useState(false)
  const [detail, setDetail] = useState('')
  const [moss, setMoss] = useState<MossForm>(defaultMoss)
  const [open, setOpen] = useState(true)
  const [growing, setGrowing] = useState(false)
  const [following, setFollowing] = useState(false)
  const [familyPlants, setFamilyPlants] = useState(() => ({
    Moonveil: readCurrent(familyKey('Moonveil'), founders.Moonveil),
    Silverfrond: readCurrent(familyKey('Silverfrond'), founders.Silverfrond),
  }))
  const [history, setHistory] = useState<Genome[]>([])
  // Old saves remain available to open. New lab work stays in this tab.
  const [previousSpecimens] = useState(readPreviousSpecimens)
  const [labLight, setLabLight] = useState<Light>('Forest')
  const [gardenLight, setGardenLight] = useState<Light>('Daylight')
  const light = garden ? gardenLight : labLight
  const [hidden, setHidden] = useState(false)
  const [panel, setPanel] = useState<Panel>()
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (lab) return
    if (!canvas.current?.getContext('webgl2', { antialias: true, alpha: true })) {
      setUnavailable(true)
      return
    }
    const view = viewer(canvas.current, backdrop.current!)
    scene.current = view
    return () => { view.dispose(); scene.current = null }
  }, [lab])
  useEffect(() => { scene.current?.pause(galleryOpen) }, [galleryOpen])
  useEffect(() => {
    scene.current?.update(genome, pair, growing, garden, mornings, living)
  }, [genome, pair, growing, garden, mornings, living, lab])
  useEffect(() => {
    if (garden && !living) scene.current?.gardenView(detail, moss, open, morning)
  }, [garden, detail, moss, open, morning, living])
  useEffect(() => {
    setFamilyPlants(prev => ({ ...prev, [genome.family]: genome }))
  }, [genome])
  useEffect(() => { scene.current?.setLight(light) }, [light, lab])
  useEffect(() => {
    if (panel) {
      dialog.current?.showModal()
      dialog.current?.scrollTo(0, 0)
    }
    else dialog.current?.close()
  }, [panel])
  useEffect(() => {
    if (lab) return
    const onKey = (e: KeyboardEvent) => {
      if (galleryOpen) return
      if (mornings && !e.altKey && !e.ctrlKey && !e.metaKey) {
        const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
        if (step || e.key === 'Home' || e.key === 'End') {
          e.preventDefault()
          setHint(false)
          setMorning(day => step ? Math.min(morningCount, Math.max(1, day + step)) : e.key === 'Home' ? 1 : morningCount)
        }
      }
      if (e.key === 'Escape') {
        if (mornings && !hidden && !hint) setMorning(0)
        setHint(false)
        setHidden(false)
        setGrowing(false)
        setDetail('')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mornings, hidden, hint, galleryOpen, lab])
  function record() {
    setHistory(h => h.length && same(h[h.length - 1], genome) ? h : [...h.slice(-49), genome])
  }
  function select(g: Genome) {
    setGalleryOpen(false)
    setGarden(false)
    if (!same(genome, g)) record()
    setPair(false)
    setGenome(g)
    scene.current?.reset()
    setPanel(undefined)
  }
  function mutate() {
    select(offspring(genome, crypto.getRandomValues(new Uint32Array(1))[0]))
  }

  if (lab) return <Laboratory launch={lab === 'launch'} edit={() => setLab(undefined)}/>
  return (
    <main>
      <canvas ref={backdrop} aria-hidden="true" />
      <canvas ref={canvas} className="specimen" aria-label={(garden ? 'Forest floor' : pair ? 'Both founders' : genome.family) + '. Drag to rotate, pinch or scroll to zoom, double-click to reset.'} />
      <div className={garden ? 'shade canopy' : 'shade'} />
      {unavailable ? <p className="error">The garden needs WebGL 2. Try enabling hardware acceleration in your browser.</p> :
      living ? <LivingGarden onWorld={showWorld} galleryOpen={galleryOpen} openGallery={() => setGalleryOpen(true)} startInForecast={simulate}
        close={() => { setSimulate(false); setLiving(false) }}/> : <>
        <header className={growing ? '' : garden ? 'lab-header garden-header' : 'lab-header'}>
          {!hidden && <>
            <div className="brand"><Icon name="flower"/>Tamaguchi Garden</div>
            {growing && genome.family === 'Silverfrond' && <button className="glass secondary"
              onClick={() => {
                scene.current?.followCurl(!following)
                setFollowing(!following)
              }}>{following ? 'Whole fern' : 'Follow curl'}</button>}
            {garden && !detail && <button className="glass garden-link morning-link" onClick={() => {
              setHint(false)
              setMorning(mornings ? 0 : 1)
            }}>{mornings ? <><Icon name="back"/>Garden</> : '14 mornings'}</button>}
            {mornings && <button className="glass garden-link" aria-expanded={hint}
              onClick={() => setHint(!hint)}>{hint ? 'Hide hint' : morning === 1 ? 'Where to look' : 'What changed?'}</button>}
            {!growing && !mornings && <button className="glass garden-link" onClick={() => {
              if (garden) setGarden(false)
              else setLab('home')
              setDetail('')
              setPair(false)
            }}>{garden ? 'Plant editor' : 'Plants'}</button>}
            {garden && !mornings && <button className="glass" onClick={() => setPanel('Lighting')} title="Lighting">
              <Icon name={lightIcons[light]}/></button>}
            {!growing && !garden && <button className="glass gallery-link" onClick={() => setGalleryOpen(true)} aria-label="Gallery">
              <Icon name="gallery"/><span>Gallery</span>
            </button>}
          </>}
          <button className={hidden ? 'restore' : 'glass'} title={hidden ? 'Show controls' : 'Hide controls'}
            onClick={() => setHidden(!hidden)}><Icon name={hidden ? 'show' : 'hide'}/></button>
        </header>
        {!hidden && pair && <footer className="paired">
          <button className="glass" onClick={() => select(genome)}>Back to {genome.family}</button>
        </footer>}
        {growing && <Growth family={genome.family} hidden={hidden} close={() => setGrowing(false)}
          seek={(day, thirst) => scene.current?.seek(day, thirst)}/>}
        {!hidden && mornings && <footer className="clearing mornings">
          {hint && <p className="glass morning-note" role="status">{morningNotes[morning - 1]}</p>}
          <div className="glass morning-bar">
            <button disabled={morning === 1} aria-label="Previous morning" onClick={() => {
              setHint(false)
              setMorning(morning - 1)
            }}><Icon name="chevron"/></button>
            <div className="morning-date">
              <span aria-live="polite">Morning {morning} <small>of {morningCount}</small></span>
              <input aria-label="Morning" type="range" min="1" max={morningCount} value={morning}
                onChange={e => { setHint(false); setMorning(e.target.valueAsNumber) }}/>
            </div>
            <button className="advance" aria-label={morning === morningCount ? 'Start again' : 'Next morning'}
              onClick={() => {
                setHint(false)
                setMorning(morning === morningCount ? 1 : morning + 1)
              }}><Icon name={morning === morningCount ? 'reset' : 'chevron'}/></button>
          </div>
        </footer>}
        {!hidden && garden && !mornings && <footer className="clearing">
          {!detail && <button className="glass living-link" onClick={() => setLiving(true)}>
            <Icon name="sprout"/>Living garden
          </button>}
          {detail === 'Velvetmoss' && <div className="switcher glass" aria-label="Moss habit">
            {mossForms.map(form => <button key={form} onClick={() => setMoss(form)} aria-pressed={form === moss}>{form}</button>)}
          </div>}
          <div className="garden-bar glass">
            {detail ? <>
              <button onClick={() => setDetail('')}><Icon name="back"/>Garden</button>
              <h2>{detail}</h2>
            </> : <>
              {['Velvetmoss', 'Whispergrass', 'Dewcap'].map(name =>
                <button key={name} onClick={() => setDetail(name)}>{name}</button>)}
              <button className="bud-switch" onClick={() => setOpen(!open)}
                title={open ? 'Show bud' : 'Open flower'}><Icon name={open ? 'sprout' : 'flower'}/></button>
            </>}
          </div>
        </footer>}
        {!hidden && !pair && !growing && !garden && <footer>
          <div className="title">
            <div className="eyebrow" aria-live="polite">{genome.slot ? 'Batch ' + genome.batch + ' · No. ' + number(genome.slot) : 'Generation ' + number(genome.generation)}</div>
            <h1><button title="Choose family" onClick={() => setPanel('Families')}>{genome.family}<Icon name="chevron"/></button></h1>
          </div>
          <div className="actions">
            <button className="glass" disabled={!history.length} title="Undo"
              onClick={() => {
                setGenome(history[history.length - 1])
                setHistory(history.slice(0, -1))
              }}><Icon name="back"/></button>
            <button className="primary" onClick={() => { setFollowing(false); setGrowing(true) }}><Icon name="sprout"/>Grow</button>
            <button className="glass secondary" onClick={mutate}><Icon name="mutate"/>Mutate</button>
          </div>
          <div className="tools">
            <button className="glass lighting" onClick={() => setPanel('Lighting')} title="Lighting">
              <Icon name={lightIcons[light]}/><span>{light}</span><Icon name="chevron"/>
            </button>
            <button className="glass" onClick={() => setPanel('Traits')} title="Edit traits"><Icon name="tune"/></button>
          </div>
        </footer>}
        {!hidden && !panel && !growing && !garden && <p className="hint">Drag to rotate <i/> Scroll to zoom</p>}
        <dialog ref={dialog} aria-label={panel} onCancel={() => setPanel(undefined)}
          onClick={e => { if (e.target === e.currentTarget) setPanel(undefined) }}>
          <section>
            <div className="panel-title"><h2>{panel}</h2>
              <button title="Close" onClick={() => setPanel(undefined)}><Icon name="close"/></button>
            </div>
            {panel === 'Families' && <>
              {families.map(f => <button key={f} className="option" onClick={() => select(familyPlants[f])}>
                <Icon name={f === 'Moonveil' ? 'flower' : 'fern'}/>{f}{genome.family === f && <Icon name="check"/>}
              </button>)}
              <button className="text-button" onClick={() => {
                setPair(true)
                scene.current?.reset()
                setPanel(undefined)
              }}>View founders together</button>
              {previousSpecimens.length > 0 && <>
                <h3>Previously saved</h3>
                {previousSpecimens.map(({ genome: g, image }, i) =>
                  <button className="option" key={i} onClick={() => select(g)}>
                    <img src={image} alt="" width="40" height="40"/>{g.family} {number(i + 1)}
                  </button>)}
              </>}
            </>}
            {panel === 'Traits' && <>
              {traitValues(genome).sort((a,b) => Number(b.key === 'unfold') - Number(a.key === 'unfold'))
                .map(({ key, value, spec: [label, min, max, step] }) => {
                return <label key={key}>{label}<output>{key === 'division' ? ['Broad', 'Feathered', 'Lace'][value] :
                  key === 'unfold' ? value + '%' : value}</output>
                  <input type="range" aria-label={label} min={min} max={max} step={step} value={value}
                    onPointerDown={record} onKeyDown={e => {
                      if (e.key.startsWith('Arrow') || ['Home', 'End', 'PageUp', 'PageDown'].includes(e.key)) record()
                    }}
                    onChange={e => setGenome({ ...genome, batch: undefined, slot: undefined, [key]: Number(e.target.value) })}/>
                </label>
              })}
              <button className="text-button" onClick={() => select(founders[genome.family])}><Icon name="reset"/>Restore original</button>
            </>}
            {panel === 'Lighting' && lighting.map(l =>
              <button className="option" key={l} onClick={() => {
                if (garden) setGardenLight(l)
                else setLabLight(l)
                setPanel(undefined)
              }}>
                <Icon name={lightIcons[l]}/>{l}{l === light && <Icon name="check"/>}
              </button>)}
          </section>
        </dialog>
      </>}
      {galleryOpen && !unavailable && <PlantGallery current={genome} select={living ? undefined : select}
        close={() => setGalleryOpen(false)}/>}
    </main>
  )
}
