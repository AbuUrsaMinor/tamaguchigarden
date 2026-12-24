import { useEffect, useState } from 'react'
import type { Family } from './botany/genome'
import { lastDay, milestones, stage, type Study } from './botany/growth'
import Icon from './Icon'

type Props = { family: Family, seek: Study['seek'], close: () => void, hidden: boolean }

export default function Growth({ family, seek, close, hidden }: Props) {
  const [day, setDay] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [dry, setDry] = useState(false)
  const [thirst, setThirst] = useState(0)
  const finished = day >= lastDay
  const name = stage(family, day)
  const adjusting = thirst !== Number(dry)
  useEffect(() => {
    if ((!playing || finished) && !adjusting) return
    let previous = performance.now()
    let frame: number
    function tick(now: number) {
      frame = requestAnimationFrame(tick)
      if (now - previous < 32) return
      const dt = Math.min(now - previous, 180) / 1000
      previous = now
      if (playing && !finished) setDay(d => Math.min(lastDay, d + dt * 3))
      if (adjusting) setThirst(t => dry ? Math.min(1, t + dt) : Math.max(0, t - dt))
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, finished, adjusting, dry])
  useEffect(() => { seek(day, thirst) }, [day, thirst, seek])

  function jump(at: number) {
    setPlaying(false)
    setDay(at)
  }
  const action = finished ? 'Replay' : playing ? 'Pause' : 'Play'
  return <footer className="timeline" hidden={hidden} aria-label="Growth study">
    <div className="time-actions">
      <button className="mutate" aria-label={action} title={action} onClick={() => {
        if (finished) setDay(0)
        setPlaying(finished || !playing)
      }}><Icon name={finished ? 'reset' : playing ? 'pause' : 'play'}/></button>
      <div className="time-title"><small>{family} · Day {Math.floor(day)}</small><h2>{name}</h2></div>
      <button className="glass drought" title={dry ? 'Restore moisture' : 'Simulate drought'}
        onClick={() => setDry(!dry)}><Icon name="drop"/>{dry ? 'Water' : 'Dry out'}</button>
      <button className="glass" aria-label="Close growth study" onClick={close}><Icon name="close"/></button>
    </div>
    <input aria-label="Plant age" type="range" min="0" max={lastDay} step="0.1" value={day}
      aria-valuetext={`Day ${Math.floor(day)}, ${name}`} onChange={e => jump(Number(e.target.value))}/>
    <div className="stages">
      {milestones[family].map(([at, label]) => <button key={at} aria-current={label === name ? 'step' : undefined}
        onClick={() => jump(at)}>{label}</button>)}
    </div>
  </footer>
}
