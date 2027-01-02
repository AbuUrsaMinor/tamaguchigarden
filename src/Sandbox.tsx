import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { categories, packets, seeds, type Seed } from './botany/seedTray'
import { calendarDay } from './botany/calendar'
import { editBed, growth, obstruction, suggest, type Edit, type Flowerbed, type Spot } from './botany/flowerbed'
import { address, biomes, extend, last, section, span, type Addition } from './botany/landscape'
import { flowerbedStore } from './flowerbedStore'
import { useStudyViewer } from './useStudyViewer'
import Icon from './Icon'
import './Sandbox.css'

function SeedPortrait({ seed }: { seed: Seed }) {
  return <span className={'seed-portrait'+(seed === 'pink' ? ' seed-pink' : '')}>
    <img alt="" src={import.meta.env.BASE_URL+'plants/'+seeds[seed].item.slug+'.webp'} width="240" height="240"/>
  </span>
}

export default function Sandbox({ back }: { back: () => void }) {
  const { canvas, backdrop, view, unavailable } = useStudyViewer()
  const [bed, setBed] = useState<Flowerbed>()
  const [screen, setScreen] = useState(0)
  const [draft, setDraft] = useState<Addition>()
  const land = useMemo(() => bed && draft ? extend(bed.land, draft) : bed?.land, [bed,draft])
  const destination = bed && draft && (draft.side < 0 ? bed.land.first-.7 : draft.side > 0 ? last(bed.land)+.7 : 0)
  const [warning, setWarning] = useState('')
  const [busy, setBusy] = useState(false)
  const [today, setToday] = useState(() => calendarDay(new Date()))
  const [ahead, setAhead] = useState<number>()
  const [tray, setTray] = useState(false)
  const [category, browse] = useState<typeof categories[number]>('Flowers')
  const [selected, select] = useState<number>()
  const [placing, choose] = useState<Seed>()
  const [target, setTarget] = useState<Spot>()
  const tap = useRef<{ x: number, y: number } | undefined>(undefined)
  const preview = ahead !== undefined
  const day = today + (ahead ?? 0)
  const plants = bed?.plants
  const plant = plants?.find(p => p.id === selected)
  const age = plant && growth(plant, day)
  const packet = placing && seeds[placing]
  const blocked = plants && target && placing && obstruction(plants, placing, target, land)
  const suggestion = useMemo(() => blocked && plants && placing && target
    ? suggest(plants, placing, target, land) : undefined, [blocked, plants, placing, target, land])

  useEffect(() => {
    let active = true
    flowerbedStore().then(saved => {
      if (!active) return
      setBed(saved)
      setTray(!saved.plants.length && !saved.removed)
    }).catch(() => {
      if (active) setWarning('Could not open this flowerbed. Your save is untouched. Reload to try again.')
    })
    function refresh() { setToday(calendarDay(new Date())) }
    const timer = setInterval(refresh, 60_000)
    window.addEventListener('focus', refresh)
    return () => {
      active = false
      clearInterval(timer)
      window.removeEventListener('focus', refresh)
    }
  }, [])

  const onScreen = useCallback((at: number) => {
    setScreen(at)
    // Let go of the old root when a drag takes us to a different screen.
    setTarget(undefined)
    select(undefined)
  }, [])

  useLayoutEffect(() => {
    if (!plants || !land) return
    view.current?.showBed({ land, draft: destination, onScreen,
      plants, day, selected, placing, target, blocked: !!blocked, suggestion })
  }, [view, land, destination, onScreen, plants, day, selected, placing, target, blocked, suggestion])

  function close() {
    setDraft(undefined)
    setTray(false)
    select(undefined)
    choose(undefined)
    setTarget(undefined)
  }

  async function commit(edit: Edit) {
    if (!bed || busy || preview) return
    const next = editBed(bed, edit)
    if (next === bed) return
    setBusy(true)
    try {
      const result = await flowerbedStore(next)
      setBed(result)
      close()
      setWarning(result === next ? '' : 'The bed changed in another tab. Please try again.')
    } catch {
      setWarning('Could not save your change. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  function pick(e: PointerEvent) {
    if (!tap.current || busy || draft || !plants) return
    const start = tap.current
    tap.current = undefined
    if (Math.hypot(start.x-e.clientX, start.y-e.clientY) >= 5) return
    const hit = view.current?.pickBed(e.clientX, e.clientY)
    if (!hit) return
    if (placing) {
      // A sky tap has no ground intersection. Keep it outside the bed.
      setTarget(hit.spot ?? { x: screen*span, z: -5 })
      return
    }
    const index = selected === undefined ? -1 : hit.ids.indexOf(selected)
    select(hit.ids[index+1] ?? hit.ids[0])
    setTray(false)
  }
  function cycle(step: number) {
    if (!plants?.length) return
    const index = plants.findIndex(p => p.id === selected)
    const next = plants[(index+step+plants.length)%plants.length]
    view.current?.visitBed(address(next.x))
    select(next.id)
  }
  function start(seed: Seed) {
    close()
    choose(seed)
  }

  function expand(side: Addition['side']) {
    if (!bed) return
    const at = side < 0 ? bed.land.first : last(bed.land)
    setDraft({ side, biome: section(bed.land,at)!.biome, variation: 0 })
  }
  function visit(step: number) {
    view.current?.visitBed(screen+step)
  }
  const cancel = <button aria-label="Close" disabled={busy} onClick={close}><Icon name="close"/></button>
  return <main className="plant-view garden-view sandbox">
    <canvas ref={backdrop} aria-hidden="true"/>
    <canvas ref={canvas} className="specimen" tabIndex={0} aria-label="Garden. Tap to inspect, drag to pan or tilt and pinch to zoom. Home resets the view."
      onPointerDown={e => { tap.current = e.isPrimary && e.button === 0 ? { x: e.clientX, y: e.clientY } : undefined }}
      onPointerMove={e => {
        if (tap.current && Math.hypot(e.clientX-tap.current.x, e.clientY-tap.current.y) >= 5) tap.current = undefined
      }}
      onPointerCancel={() => { tap.current = undefined }} onPointerUp={pick}/>
    <div className="shade canopy"/>
    <header>
      <button className="glass" onClick={back}><Icon name="gallery"/>Plants</button>
      {land && <nav aria-label="Garden screens" className={land.sections.length > 1 ? 'glass' : ''}>
        {land.sections.length > 1 && <button aria-label="Previous screen" disabled={screen <= land.first} onClick={() => visit(-1)}>‹</button>}
        <h1 aria-live="polite">{section(land,screen)?.biome}
          {land.sections.length > 1 && <small>{screen-land.first+1} / {land.sections.length}</small>}
        </h1>
        {land.sections.length > 1 && <button aria-label="Next screen" disabled={screen >= last(land)} onClick={() => visit(1)}>›</button>}
      </nav>}
      {!!plants?.length && !draft && <button className="glass" aria-pressed={preview} onClick={() => {
        setTray(false)
        choose(undefined)
        setTarget(undefined)
        setAhead(preview ? undefined : 10)
      }}>{preview ? 'Today' : 'Preview'}</button>}
    </header>
    <div role="group" className="bed-controls" aria-label="Garden controls">
      {warning && <p className="glass" role="alert">{warning}</p>}
      {unavailable ? <p className="glass">This garden needs WebGL 2.</p> : bed && <>
        {preview && <label className="glass bed-preview">Preview · +{ahead} {ahead === 1 ? 'day' : 'days'}
          <input type="range" min="0" max="10" step=".1" value={ahead} aria-label="Days ahead"
            onChange={e => setAhead(e.target.valueAsNumber)}/>
        </label>}
        {draft ? <div className="glass bed-panel">
          <div className="bed-row">
            <h2>{draft.side ? 'Expand' : 'Starting landscape'}</h2>
            {draft.side !== 0 && <div className="bed-side">
              {([-1,1] as const).map(side =>
                <button key={side} aria-pressed={draft.side===side} onClick={() => setDraft({...draft,side})}>
                  {side < 0 ? 'Left' : 'Right'}
                </button>)}
            </div>}
            {cancel}
          </div>
          <div className="bed-biomes">{biomes.map(biome =>
            <button key={biome} aria-pressed={draft.biome===biome} onClick={() => setDraft({...draft,biome})}>{biome}</button>)}</div>
          <div className="bed-row">
            <button onClick={() => setDraft({...draft, variation: draft.variation+1})}><Icon name="reset"/>Try another</button>
            <button className="bed-gold" disabled={busy} onClick={() => commit({ add: draft })}>
              {draft.side < 0 ? 'Add left' : draft.side > 0 ? 'Add right' : 'Start here'}
            </button>
          </div>
        </div> : placing && packet ? <div className="glass bed-panel">
          <div className="bed-row"><SeedPortrait seed={placing}/>
            <div><h2>{packet.name}</h2>
              <p>{packet.category === 'Flowers' ? 'Blooms' : 'Matures'} in {packet.days} days · {packet.setting === 'Pond' ? 'Pond bank' : packet.setting}</p>
            </div>{cancel}</div>
          <div className="bed-row">
            <p role="status">{blocked ?? (target ? 'Tap to move the seed' : 'Tap the soil to choose a spot')}</p>
            {blocked ? suggestion ? <button className="bed-gold" onClick={() => setTarget(suggestion)}>Use gold spot</button>
              : <span>Bed full</span>
              : target ? <button className="bed-gold" disabled={busy}
                onClick={() => commit({ sow: placing, spot: target, day: today })}>Plant</button>
              : <button onClick={() => setTarget(suggest(bed.plants, placing, { x: screen*span, z: 0 }, land) ?? { x: screen*span, z: 0 })}>Suggest</button>}
          </div>
        </div> : plant && age ? <div className="glass bed-panel">
          <div className="bed-row">
            <SeedPortrait seed={plant.seed}/>
            <div aria-live="polite">
              <h2>{seeds[plant.seed].name} <small>#{plant.id}</small></h2>
              <p>{age.stage} · {age.age < 1 ? 'Just planted' : 'Day '+Math.floor(age.age)}</p>
            </div>
            {cancel}
          </div>
          <div className="bed-row">
            {bed.plants.length > 1 && <>
              <button aria-label="Previous plant" onClick={() => cycle(-1)}>←</button>
              <button aria-label="Next plant" onClick={() => cycle(1)}>→</button>
            </>}
            {!preview && <button className="bed-remove" disabled={busy} onClick={() => commit({ remove: plant.id })}>Remove</button>}
          </div>
        </div> : tray ? <div className="glass bed-panel seed-tray">
          <div className="bed-row"><h2>Seed tray</h2>
            {!bed.revision && <button onClick={() => expand(0)}>Choose landscape</button>}
            {cancel}</div>
          <div className="bed-seeds" key={category} role="group" aria-label={category}>
            {packets.filter(seed => seeds[seed].category===category).map(seed =>
              <button key={seed} onClick={() => start(seed)}>
                <SeedPortrait seed={seed}/>{seeds[seed].name}
              </button>)}
          </div>
          <div className="seed-categories" role="group" aria-label="Plant groups">
            {categories.map(group => <button key={group} aria-pressed={group===category}
              onClick={() => browse(group)}>{group}</button>)}
          </div>
        </div> : <div className="glass bed-row bed-idle">
          {!preview && <button className="bed-gold" onClick={() => setTray(true)}><Icon name="sprout"/>Seed tray</button>}
          {!preview && <button onClick={() => expand(screen === bed.land.first && screen < last(bed.land) ? -1 : 1)}>Expand</button>}
          {!!bed.plants.length && <button onClick={() => cycle(1)}>Inspect</button>}
          {!preview && bed.removed && <button disabled={busy} onClick={() => commit('undo')}><Icon name="back"/>Undo</button>}
        </div>}
      </>}
    </div>
  </main>
}
