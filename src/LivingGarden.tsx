import { useEffect, useMemo, useRef, useState } from 'react'
import { forecast } from './botany/calendar'
import { inBloom, startWorld, type World } from './botany/world'
import { visitGarden } from './gardenStore'
import Icon from './Icon'
import './LivingGarden.css'

function FieldNotes({ world, close }: { world: World, close: () => void }) {
  const panel = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = panel.current!
    node.showModal()
    return () => node.close()
  }, [])
  const { totals, beds, day, bank } = world
  const seeds = bank.filter(s => s.genome.family === 'Moonveil').length
  const wetness = Math.round(beds.reduce((sum,b) => sum+b.water, 0)*100/beds.length)
  return <dialog ref={panel} onCancel={close} aria-label="Field notes"
    onClick={e => { if (e.target === e.currentTarget) close() }}>
    <section className="field-notes">
      <div className="panel-title"><h2>Day {day}</h2><button aria-label="Close notes" onClick={close}><Icon name="close"/></button></div>
      <p>{world.rain ? 'Rain' : 'Fair skies'} · {world.temperature} °C · {wetness}% soil moisture</p>
      {[...new Set(world.events)].map(e => <div key={e}>{e}</div>)}
      <h3>In the clearing</h3>
      {beds.map(({ plant }, i) => <div className="field-row" key={i}>
        <span>{['Centre', 'Left', 'Back left', 'Right'][i]}</span>
        {plant ? <div>
          <strong>{plant.genome.family} #{plant.id}</strong>
          <div>Gen {plant.genome.generation} · {day-plant.born}d old{inBloom(plant) ? ' · Blooming' : ''}</div>
          {plant.parents.length > 0 && <small>From {plant.parents.map(id => '#' + id).join(' × ')}</small>}
        </div> : <strong>Open soil</strong>}
      </div>)}
      <h3>Under the soil</h3>
      <div>{seeds} seeds · {bank.length - seeds} spores</div>
      <h3>Since planting</h3>
      <div>{totals.births} new plants · {totals.deaths} deaths</div>
      <div>{totals.crosses} pollinations · {totals.flushes} mushroom flushes</div>
      <div>{totals.seeds} seeds and {totals.spores} spores released</div>
    </section>
  </dialog>
}

type Props = {
  onWorld: (world: World) => void
  close: () => void
  startInForecast: boolean
  galleryOpen: boolean
  openGallery: () => void
}

export default function LivingGarden({ onWorld, close, startInForecast, galleryOpen, openGallery }: Props) {
  const [today, setToday] = useState<World>()
  const [temporary, setTemporary] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [offset, setOffset] = useState(startInForecast ? 0 : -1)
  const [span, setSpan] = useState(100)
  const [playing, setPlaying] = useState(false)
  const [notes, setNotes] = useState(false)
  const [hidden, setHidden] = useState(false)
  const exploring = offset >= 0
  const predict = useMemo(() => today && forecast(today), [today])
  const world = useMemo(() => exploring ? predict?.(offset) : today, [predict, exploring, offset, today])

  useEffect(() => {
    let active = true
    let timer: number
    async function refresh() {
      if (document.hidden) return
      try {
        const saved = await visitGarden(() => { if (active) setBlocked(true) })
        if (!active) return
        setToday(previous => previous?.day === saved.day && previous.seed === saved.seed ? previous : saved)
        setTemporary(false)
      } catch {
        if (!active) return
        setToday(previous => previous ?? startWorld(331))
        setTemporary(true)
      }
      setBlocked(false)
      const midnight = new Date()
      midnight.setHours(24, 0, 0, 0)
      clearTimeout(timer)
      timer = window.setTimeout(refresh, Math.max(1000, midnight.getTime() - Date.now()))
    }
    refresh()
    document.addEventListener('visibilitychange', refresh)
    return () => {
      active = false
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [])

  useEffect(() => { if (world) onWorld(world) }, [world, onWorld])
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => {
      const next = Math.min(span-1, offset + (span === 100 ? 1 : span === 365 ? 5 : 14))
      setOffset(next)
      if (next === span-1) setPlaying(false)
    }, 460)
    return () => window.clearTimeout(id)
  }, [playing, offset, span])

  function seek(day: number) {
    setPlaying(false)
    setOffset(day)
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (galleryOpen || notes || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') {
        if (hidden) setHidden(false)
        else if (exploring) seek(-1)
        else close()
      } else if (exploring) {
        const to = e.key === 'Home' ? 0 : e.key === 'End' ? span-1 :
          e.key === 'ArrowLeft' ? offset-1 : e.key === 'ArrowRight' ? offset+1 : undefined
        if (to === undefined) return
        e.preventDefault()
        seek(Math.max(0, Math.min(span-1, to)))
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [offset, span, exploring, notes, hidden, close, galleryOpen])

  return <>
    <header className="living-header">
      {!hidden && <>
        <button className="glass" onClick={() => exploring ? seek(-1) : close()}>
          <Icon name="back"/>{exploring ? 'Today' : 'Garden'}
        </button>
        <button className="glass" aria-label="Gallery" title="Gallery"
          onClick={() => { setPlaying(false); openGallery() }}><Icon name="gallery"/></button>
        <button className="glass" disabled={!world} onClick={() => { setPlaying(false); setNotes(true) }}>Field notes</button>
      </>}
      <button title={hidden ? 'Show controls' : 'Hide controls'} className={hidden ? 'restore' : 'glass'}
        onClick={() => setHidden(!hidden)}><Icon name={hidden ? 'show' : 'hide'}/></button>
    </header>
    {!hidden && <footer className="clearing living-footer">
      {temporary && <p role="status" className="glass">Storage unavailable. Changes won’t be saved.</p>}
      {!world ? <p role="status" className="glass">{blocked
        ? 'Close other tabs running the old garden to finish the upgrade.'
        : 'Opening the clearing…'}</p> : exploring ?
        <div className="glass forecast">
          <div className="time-spans" aria-label="Forecast length">
            {[[100, '100 days'], [365, '1 year'], [1095, '3 years']].map(([n,label]) =>
              <button key={n} aria-pressed={span === n} onClick={() => {
                setSpan(Number(n))
                seek(Math.min(offset, Number(n)-1))
              }}>{label}</button>)}
          </div>
          <div className="time-track">
            <button className="gold" aria-label={playing ? 'Pause' : 'Play'} onClick={() => {
              if (offset === span-1) setOffset(0)
              setPlaying(!playing)
            }}><Icon name={playing ? 'pause' : 'play'}/></button>
            <label>
              <span>Day {world.day}</span>
              <small>Preview · +{offset}d</small>
              <input aria-label="Days ahead" type="range" min={0} max={span-1} value={offset}
                onChange={e => seek(e.target.valueAsNumber)}/>
            </label>
            <button aria-label="Next day" disabled={offset >= span-1} onClick={() => seek(offset+1)}><Icon name="chevron"/></button>
          </div>
        </div> :
        <div className="glass today-bar">
          <div><small>Living garden</small><span>Day {world.day}</span></div>
          <button className="gold" onClick={() => seek(0)}><Icon name="play"/>Fast-forward</button>
        </div>}
    </footer>}
    {world && notes && <FieldNotes world={world} close={() => setNotes(false)}/>}
  </>
}
