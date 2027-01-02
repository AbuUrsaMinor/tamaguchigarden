import { useEffect, useState } from 'react'
import type { StockView } from './botany/stock'
import { profile, type PlantName } from './botany/catalogue'
import GardenDial from './GardenDial'
import type { GardenSky } from './rendering/gardenHour'
import { season } from './botany/gardenStudy'
import type { Study } from './botany/growth'
import Icon from './Icon'
import Dna, { type Experiments } from './Dna'

type Props = {
  family: PlantName | 'Garden'
  seek: Study['seek']
  leafControls?: React.ReactNode
  close?: () => void
  hidden: boolean
  initialDay?: number
  sky?: GardenSky
  setHour?: (hour: number) => void
  selection?: StockView
  lab?: Experiments
  variant?: number
  comparison?: { caption?: string, controls: React.ReactNode }
}

const speeds = [1, 2, 4, 0.5]

export default function Growth({ family, sky, setHour, seek, close, leafControls, hidden, initialDay, lab, selection, variant = 0, comparison }: Props) {
  const species = selection?.item.species
  const [dna, setDna] = useState(false)
  const [day, setDay] = useState(initialDay ?? 0)
  const [rate, setRate] = useState(0)
  const [playing, setPlaying] = useState(initialDay === undefined)
  const [dry, setDry] = useState(false)
  const [thirst, setThirst] = useState(0)
  const garden = family === 'Garden'
  const { stages, end: lastDay, illustrative } = garden ? { ...season, illustrative: false } : profile(family, variant)
  const finished = day >= lastDay
  const name = stages.reduce((active, [at, label]) => at <= day ? label : active, stages[0][1])
  const date = illustrative ? 'Illustration' : 'Day ' + Math.floor(day)
  const caption = !garden && (leafControls || family === 'Flower study')
    ? profile(family).variants[variant]
    : illustrative ? family : (sky?.weather ?? family) + ' · ' + date
  const speed = garden ? speeds[rate] : family === 'Moonveil' ? 2 : lastDay === 72 ? 3 : lastDay / 14
  const adjusting = thirst !== Number(dry)
  useEffect(() => {
    if ((!playing || finished) && !adjusting) return
    let previous = performance.now()
    let frame: number
    function tick(now: number) {
      frame = requestAnimationFrame(tick)
      if (now - previous < (garden ? 50 : 32)) return
      const dt = Math.min(now - previous, 180) / 1000
      previous = now
      if (playing && !finished) setDay(d => Math.min(lastDay, d + dt * speed))
      if (adjusting) setThirst(t => dry ? Math.min(1, t + dt) : Math.max(0, t - dt))
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, finished, adjusting, dry, lastDay, speed, garden])
  useEffect(() => { seek(day, thirst) }, [day, thirst, seek])

  function jump(at: number) {
    setPlaying(false)
    setDay(at)
  }
  const action = finished ? 'Replay' : playing ? 'Pause' : 'Play'
  return <footer className="timeline" hidden={hidden} aria-label="Growth study">
    {dna && lab && selection && family !== 'Garden'
      ? <Dna selection={selection} lab={lab} done={() => setDna(false)}/>
      : <div className={leafControls ? 'time-actions leaf-actions' : 'time-actions'}>
      <button className="primary" aria-label={action} title={action} onClick={() => {
        if (finished) setDay(0)
        setPlaying(finished || !playing)
      }}><Icon name={finished ? 'reset' : playing ? 'pause' : 'play'}/></button>
      <div className="time-title"><small>{comparison?.caption ?? caption}</small><h2>{name}</h2></div>
      {sky && setHour && <GardenDial hour={sky.hour} change={setHour}/>}
      {comparison?.controls}
      {(!comparison || selection) && (family === 'Moonveil' || family === 'Silverfrond') && <button className="glass drought" title={dry ? 'Restore moisture' : 'Simulate drought'}
        onClick={() => setDry(!dry)}><Icon name="drop"/>{dry ? 'Water' : 'Dry out'}</button>}
      {garden && <>
        <button className="glass" title="Rewind to start" onClick={() => jump(0)}><Icon name="reset"/></button>
        <button className="glass speed" aria-label={`Playback speed, ${speeds[rate]}×`}
          onClick={() => setRate((rate + 1) % speeds.length)}>{speeds[rate]}×</button>
      </>}
      {lab && species && family !== 'Garden' ? <button className="glass dna-button"
        onClick={() => {
          if (playing || finished) jump(species === 'Dandelion' ? (family === 'Flower study' ? 0.4 : 0.64) : profile(family).portrait)
          setDna(true)
        }}>DNA</button> : leafControls ?? (close && <button className="glass" aria-label="Close growth study" onClick={close}><Icon name="close"/></button>)}
    </div>}
    <input aria-label={garden ? "Garden day" : "Plant age"} type="range" min="0" max={lastDay} step={lastDay <= 1 ? 0.01 : 0.1} value={day}
      aria-valuetext={`${date}, ${name}`} onChange={e => jump(Number(e.target.value))}/>
    <div className="stages">
      {stages.map(([at, label]) => <button key={at} aria-current={label === name ? 'step' : undefined}
        onClick={() => jump(at)}>{label}</button>)}
    </div>
  </footer>
}
