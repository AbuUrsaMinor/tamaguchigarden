import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { stock, type Selection } from './botany/stock'
import { useStudyViewer } from './useStudyViewer'
import { Modes, PlantGrid, Player } from './PlantGallery'
import Growth from './Growth'
import Inheritance from './Inheritance'
import RoseBreeding, { type RoseTrial } from './RoseBreeding'
import Icon from './Icon'
import type { Genome } from './botany/genome'
import type { Experiments } from './Dna'
import type { Program, Programs, Species } from './botany/program'
import './Laboratory.css'

function initialStudy(): Selection | 'Garden' | 'Inheritance' | 'Breeding' | undefined {
  const params = new URLSearchParams(location.search)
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
  const [history, setHistory] = useState<Partial<Record<Species, Program[]>>>({})
  const [traits, setTraits] = useState<Record<string, Genome | undefined>>({})
  const programs = Object.fromEntries(Object.entries(history).map(([key, line]) => [key, line[line.length-1]]))
  const [trial, setTrial] = useState<RoseTrial>()
  const lab: Experiments = {
    breed: () => setStudy('Breeding'),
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
  const gardenDay = useRef<number | undefined>(undefined)
  const plants = () => setStudy(undefined)
  function open(next: Selection | 'Garden') {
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
  if (study === 'Garden') return <GardenPlayer programs={programs} seed={seed} change={setSeed} plants={plants} lastDay={gardenDay}/>
  if (study === 'Breeding') {
    const back = () => setStudy(stock.find(item => item.species === 'Rose'))
    return <RoseBreeding parent={programs.Rose} trial={trial} change={setTrial} back={back}
      onUseRose={rose => { lab.update('Rose', rose); back() }}/>
  }
  if (study === 'Inheritance') return <Inheritance back={plants}/>
  if (study) return <main className="plant-view">
    <Player selected={study} change={setStudy} back={plants} garden={garden} lab={lab}/>
  </main>

  return <main ref={gallery} className="laboratory">
    <div className="catalogue">
      <div className="lab-name"><Icon name="flower"/><h1>Tamaguchi Garden</h1></div>
      <Modes garden={garden}/>
      <PlantGrid choose={open}/>
    </div>
  </main>
}

function GardenPlayer({ programs, seed, change, plants, lastDay }: {
  programs: Programs, seed: number, change: (seed: number) => void, plants: () => void,
  lastDay: React.RefObject<number | undefined>
}) {
  const { canvas, backdrop, view, unavailable } = useStudyViewer()
  const [hidden, setHidden] = useState(false)
  const [initialDay] = useState(() => lastDay.current)
  useLayoutEffect(() => {
    view.current?.setLight('Daylight')
    view.current?.showSeason(seed, programs)
    view.current?.seekSeason(lastDay.current ?? 0)
  }, [seed, lastDay, view, programs])
  const seek = useCallback((day: number) => {
    lastDay.current = day
    view.current?.seekSeason(day)
  }, [lastDay, view])
  return <main className="plant-view">
    <canvas ref={backdrop} aria-hidden="true"/>
    <canvas ref={canvas} className="specimen" aria-label="Garden. Drag to look around and pinch to zoom."/>
    <div className="shade canopy"/>
    <header>
      {!hidden && <>
        <Modes plants={plants} together/>
        <div className="paging glass">
          <button aria-label="Previous garden" disabled={!seed} onClick={() => change(seed - 1)}><Icon name="chevron"/></button>
          <span aria-live="polite">No. {seed + 1}</span>
          <button aria-label="Next garden" onClick={() => change(seed + 1)}><Icon name="chevron"/></button>
        </div>
      </>}
      <button className={hidden ? 'restore' : 'glass'} title={hidden ? 'Show controls' : 'Hide controls'}
        onClick={() => setHidden(!hidden)}><Icon name={hidden ? 'show' : 'hide'}/></button>
    </header>
    {unavailable ? <p className="error">This study needs WebGL 2. Try enabling hardware acceleration.</p> :
      <Growth family="Garden" initialDay={initialDay} hidden={hidden} seek={seek}/>}
  </main>
}
