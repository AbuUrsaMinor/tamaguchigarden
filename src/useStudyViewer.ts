import { useLayoutEffect, useRef, useState } from 'react'
import { viewer } from './rendering/viewer'

// Only the selected study needs a WebGL context. The portrait grid uses
// static images, including on devices where WebGL is unavailable.
export function useStudyViewer() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const backdrop = useRef<HTMLCanvasElement>(null)
  const view = useRef<ReturnType<typeof viewer> | null>(null)
  const [unavailable, setUnavailable] = useState(false)
  useLayoutEffect(() => {
    if (!canvas.current?.getContext('webgl2', { antialias: true, alpha: true })) {
      setUnavailable(true)
      return
    }
    const renderer = viewer(canvas.current, backdrop.current!)
    view.current = renderer
    return () => {
      view.current = null
      renderer.dispose()
    }
  }, [])
  return { canvas, backdrop, view, unavailable }
}
