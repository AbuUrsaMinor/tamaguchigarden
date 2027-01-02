import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { stock, type Selection, type StockView } from './botany/stock'
import { useStudyViewer } from './useStudyViewer'
import { Modes, PlantGrid, Player } from './PlantGallery'
import Sandbox from './Sandbox'
import Growth from './Growth'
import Inheritance from './Inheritance'
import Breeding, { type Trial } from './Breeding'
import { stemLeaves } from './botany/stemRecipe'
import Icon from './Icon'
import { morning, weatherTypes, type GardenSky, type Weather } from './rendering/gardenHour'
import { restingTilt, type GardenCamera } from './rendering/gardenCamera'
import type { Genome } from './botany/genome'
import type { Experiments } from './Dna'
import type { Program, Programs, Species } from './botany/program'
import './Laboratory.css'

function initialStudy(): Selection | 'Sandbox' | 'Garden' | 'Inheritance' | 'Breeding' | undefined {
  const params = new URLSearchParams(location.search)
  if (params.has('sandbox')) return 'Sandbox'
  if (params.has('garden')) return 'Garden'
  const name = params.get('gallery')
  if (name === 'breeding') return 'Breeding'
  if (name === 'inheritance') return 'Inheritance'
  if (name === 'leaf') return 'Leaf study'
  if (name === 'stem') return 'Stem study'
  if (name === 'flower') return 'Flower study'
  return stock.find(plant => plant.slug === (name === 'globe' ? 'purple-globe' : name))
}

export default function Laboratory({ launch }: { launch: boolean }) {
  const [study, setStudy] = useState(launch ? initialStudy : undefined)
  const scroll = useRef(0)
  const gallery = useRef<HTMLElement>(null)
  useLayoutEffect(() => {
    if (gallery.current) gallery.current.scrollTop = scroll.current
  }, [study])
  const [seed, setSeed] = useState(0)
  const [sky, setSky] = useState(morning)
  const [history, setHistory] = useState<Partial<Record<Species, Program[]>>>({})
  const [traits, setTraits] = useState<Record<string, Genome | undefined>>({})
  // Relighting the same planting must leave its geometry and growth alone.
  const programs = useMemo(() => Object.fromEntries(
    Object.entries(history).map(([key, line]) => [key, line[line.length-1]]),
  ), [history])
  const [trials, setTrials] = useState<Partial<Record<Species, Trial>>>({})
  const [entry, setEntry] = useState<StockView>(() => {
    const slug = new URLSearchParams(location.search).get('plant')
    const item = stock.find(p => p.slug === slug) ?? stock.find(p => p.species === 'Rose')!
    return { item, choice: 0, stemLeaf: stemLeaves[0] }
  })
  const lab: Experiments = {
    breed(view) {
      setEntry(view)
      setStudy('Breeding')
    },
    plants: programs,
    traits,
    edit(key, genome) {
      setTraits(previous => ({ ...previous, [key]: genome }))
    },
    update(name, next, replace) {
      setHistory(old => {
        const history = old[name] ?? []
        return { ...old, [name]: next ? [...(replace ? history.slice(0, -1) : history), next] : [] }
      })
    },
    undo(name) {
      setHistory(old => ({ ...old, [name]: old[name]?.slice(0, -1) }))
    },
  }
  const camera = useRef<GardenCamera>({ x: 0, y: 0, zoom: 1, tilt: restingTilt })
  const gardenDay = useRef<number | undefined>(undefined)
  const plants = () => setStudy(undefined)
  function open(next: Selection | 'Sandbox' | 'Garden') {
    if (gallery.current) scroll.current = gallery.current.scrollTop
    setStudy(next)
  }
  const garden = () => open('Garden')
  useEffect(() => {
    const back = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setStudy(undefined)
    }
    window.addEventListener('keydown', back)
    return () => window.removeEventListener('keydown', back)
  }, [])
  if (study === 'Sandbox') return <Sandbox back={plants}/>
  if (study === 'Garden') return <GardenPlayer programs={programs} seed={seed} change={setSeed}
    plants={plants} lastDay={gardenDay} camera={camera} sky={sky} setSky={setSky}/>
  if (study === 'Breeding') {
    const { item, choice } = entry
    const { species } = item
    const back = () => setStudy(item)
    return <Breeding entry={entry} parent={programs[species]} edited={traits[species + choice]}
      trial={trials[species]} change={next => setTrials(old => ({ ...old, [species]: next }))}
      back={back} onUse={child => { lab.update(species, child); back() }}/>
  }
  if (study === 'Inheritance') return <Inheritance back={plants}/>
  if (study) return <main className="plant-view">
    <Player selected={study} resume={study === entry.item ? entry : undefined} change={setStudy} back={plants} garden={garden} lab={lab}/>
  </main>

  return <main ref={gallery} className="laboratory">
    <div className="catalogue">
      <div className="lab-name"><Icon name="flower"/><h1>Tamaguchi Garden</h1></div>
      <Modes garden={garden} sandbox={() => open('Sandbox')}/>
      <PlantGrid choose={open}/>
    </div>
  </main>
}

function GardenPlayer({ programs, seed, change, plants, lastDay, camera, sky, setSky }: {
  sky: GardenSky, setSky: (value: GardenSky) => void
  camera: React.RefObject<GardenCamera>
  programs: Programs, seed: number, change: (seed: number) => void, plants: () => void,
  lastDay: React.RefObject<number | undefined>
}) {
  const { canvas, backdrop, view, unavailable } = useStudyViewer()
  const [hidden, setHidden] = useState(false)
  const [initialDay] = useState(() => lastDay.current)
  useLayoutEffect(() => {
    view.current?.setLight('Daylight')
    view.current?.showSeason(seed, programs, camera.current)
    view.current?.seekSeason(lastDay.current ?? 0)
  }, [seed, lastDay, view, programs, camera])
  useLayoutEffect(() => { view.current?.setGardenSky(sky) }, [view, sky])
  const seek = useCallback((day: number) => {
    lastDay.current = day
    view.current?.seekSeason(day)
  }, [lastDay, view])
  return <main className="plant-view garden-view">
    <canvas ref={backdrop} aria-hidden="true"/>
    <canvas ref={canvas} className="specimen" tabIndex={0}
      aria-label="Garden. Drag horizontally to pan and vertically to tilt, or use the arrow keys. Pinch to zoom. Home resets the view."/>
    <div className="shade canopy"/>
    {!hidden && <div className="garden-track" aria-hidden="true"/>}
    <header>
      {!hidden && <>
        <Modes plants={plants} together/>
        <div className="paging glass">
          <button aria-label="Previous garden" disabled={!seed} onClick={() => change(seed - 1)}><Icon name="chevron"/></button>
          <span aria-live="polite">No. {seed + 1}</span>
          <button aria-label="Next garden" onClick={() => change(seed + 1)}><Icon name="chevron"/></button>
        </div>
        <label className="glass garden-weather" title="Weather">
          <Icon name="cloud"/><span>{sky.weather}</span><Icon name="chevron"/>
          <select aria-label="Weather" value={sky.weather}
            onChange={event => setSky({ ...sky, weather: event.target.value as Weather })}>
            {weatherTypes.map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
      </>}
      <button className={hidden ? 'restore' : 'glass'} title={hidden ? 'Show controls' : 'Hide controls'}
        onClick={() => setHidden(!hidden)}><Icon name={hidden ? 'show' : 'hide'}/></button>
    </header>
    {unavailable ? <p className="error">This study needs WebGL 2. Try enabling hardware acceleration.</p> :
      <Growth family="Garden" sky={sky} setHour={hour => {
        if (hour !== sky.hour) setSky({ ...sky, hour })
      }} initialDay={initialDay} hidden={hidden} seek={seek}/>}
  </main>
}
