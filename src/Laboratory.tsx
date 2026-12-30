import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { plantNames, type PlantName, type StudyName } from './botany/catalogue'
import { useStudyViewer } from './useStudyViewer'
import { Modes, PlantGrid, Player } from './PlantGallery'
import Growth from './Growth'
import Icon from './Icon'
import type { Experiments } from './Dna'
import type { Program, Programs, Species } from './botany/program'
import './Laboratory.css'

const studyLinks = [
  { name: 'Leaf study', query: 'leaf', label: 'Leaves', icon: 'fern' },
  { name: 'Stem study', query: 'stem', label: 'Stems', icon: 'sprout' },
  { name: 'Flower study', query: 'flower', label: 'Flowers', icon: 'flower' },
] as const satisfies readonly { name: StudyName, query: string, label: string, icon: React.ComponentProps<typeof Icon>['name'] }[]

function initialStudy() {
  const params = new URLSearchParams(location.search)
  if (params.has('garden')) return 'Garden'
  const name = params.get('gallery')
  if (name === 'globe') return 'Purple globe'
  return studyLinks.find(study => study.query === name)?.name
    ?? plantNames.find(plant => plant.toLowerCase().replace(' ', '-') === name)
}

export default function Laboratory({ launch, edit }: { launch: boolean, edit: () => void }) {
  const [study, setStudy] = useState<PlantName | 'Garden' | undefined>(launch ? initialStudy : undefined)
  const [seed, setSeed] = useState(0)
  const [history, setHistory] = useState<Partial<Record<Species, Program[]>>>({})
  const programs = Object.fromEntries(Object.entries(history).map(([key, line]) => [key, line[line.length-1]]))
  const lab: Experiments = {
    plants: programs,
    update(name, next) {
      setHistory(old => ({ ...old, [name]: next ? [...(old[name] ?? []), next] : [] }))
    },
    undo(name) {
      setHistory(old => ({ ...old, [name]: old[name]?.slice(0, -1) }))
    },
  }
  const gardenDay = useRef<number | undefined>(undefined)
  const plants = () => setStudy(undefined)
  const garden = () => setStudy('Garden')
  useEffect(() => {
    const back = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setStudy(undefined)
    }
    window.addEventListener('keydown', back)
    return () => window.removeEventListener('keydown', back)
  }, [])
  if (study === 'Garden') return <GardenPlayer programs={programs} seed={seed} change={setSeed} plants={plants} lastDay={gardenDay}/>
  if (study) return <main className="plant-view">
    <Player name={study} change={setStudy} back={plants} garden={garden} lab={lab}/>
  </main>

  return <main className="laboratory">
    <div className="catalogue">
      <div className="lab-name"><Icon name="flower"/><h1>Tamaguchi Garden</h1></div>
      <Modes garden={garden}/>
      <section aria-labelledby="studies">
        <h2 id="studies">Studies</h2>
        <div className="lab-links">
          {studyLinks.map(({ name, label, icon }) =>
            <button key={name} onClick={() => setStudy(name)}><Icon name={icon}/>{label}</button>)}
        </div>
      </section>
      <section aria-labelledby="whole-plants">
        <h2 id="whole-plants">Whole plants</h2>
        <PlantGrid choose={setStudy}/>
      </section>
      <button className="edit-link" onClick={edit}><Icon name="tune"/>Plant editor</button>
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
