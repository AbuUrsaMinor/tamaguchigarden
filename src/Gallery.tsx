import { useEffect, useMemo, useState } from 'react'
import { families, gallery, type Family, type Genome } from './botany/genome'
import { viewer } from './rendering/viewer'
import Icon from './Icon'

const cache = new Map<string, string[]>()

function Thumbnails({ family, batch, select }: {
  family: Family, batch: number, select: (g: Genome) => void
}) {
  const key = family + batch
  const plants = useMemo(() => gallery(family, batch), [family, batch])
  const [images, setImages] = useState(cache.get(key) ?? [])
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    const urls = cache.get(key) ?? []
    if (urls.length === plants.length) return
    cache.set(key, urls)
    if (cache.size > 4) cache.delete(cache.keys().next().value!)
    let view: ReturnType<typeof viewer> | undefined
    let frame = requestAnimationFrame(next)
    function next() {
      try {
        view ??= viewer(document.createElement('canvas'))
        view.update(plants[urls.length])
        urls.push(view.thumbnail())
        setImages([...urls])
        if (urls.length < plants.length) {
          frame = requestAnimationFrame(next)
          return
        }
      } catch {
        setFailed(true)
      }
      view?.dispose()
      view = undefined
    }
    return () => {
      cancelAnimationFrame(frame)
      view?.dispose()
    }
  }, [key, plants])
  return <>
    <div className="sheet" aria-busy={!failed && images.length < plants.length}>
      {plants.map((g, i) => <button key={g.seed} className="study" onClick={() => select(g)}
        aria-label={family + ' ' + (i + 1)}>
        {images[i] && <img src={images[i]} alt=""/>}
        <span>{String(i + 1).padStart(2, '0')}</span>
      </button>)}
    </div>
    {failed && <p role="status">Some previews are unavailable. Choose a number to inspect it in 3D.</p>}
  </>
}

export default function Gallery({ current, select }: { current: Genome, select: (g: Genome) => void }) {
  const [family, setFamily] = useState(current.family)
  const [batch, setBatch] = useState(current.batch ?? 1)
  return <>
    <div className="series">
      <div className="switcher">{families.map(f => <button key={f} aria-pressed={family === f}
        onClick={() => { setFamily(f); setBatch(f === current.family ? current.batch ?? 1 : 1) }}>{f}</button>)}</div>
      <div className="paging">
        <button disabled={batch === 1} title="Previous batch" onClick={() => setBatch(batch - 1)}><Icon name="chevron"/></button>
        <span>Batch {batch}</span>
        <button title="Next batch" onClick={() => setBatch(batch + 1)}><Icon name="chevron"/></button>
      </div>
    </div>
    <Thumbnails key={family + batch} family={family} batch={batch} select={select}/>
  </>
}
