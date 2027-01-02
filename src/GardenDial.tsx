import { dialHour } from './rendering/gardenHour'

export default function GardenDial({ hour, change }: { hour: number, change: (hour: number) => void }) {
  const time = String(hour).padStart(2, '0') + ':00'
  function turn(event: React.PointerEvent<HTMLDivElement>) {
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - left - width/2
    const y = event.clientY - top - height/2
    if (Math.hypot(x, y) > width*.15) change(dialHour(x, y))
  }
  return <div className="garden-dial" role="slider" tabIndex={0} aria-label="Time of day"
    aria-valuemin={0} aria-valuemax={23} aria-valuenow={hour} aria-valuetext={time}
    title="Drag around the dial to set the hour"
    onPointerDown={event => {
      if (!event.isPrimary || event.button !== 0) return
      event.currentTarget.setPointerCapture(event.pointerId)
      turn(event)
    }}
    onPointerMove={event => {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) turn(event)
    }}
    onKeyDown={event => {
      const keys: Record<string, number> = {
        ArrowLeft: hour-1, ArrowDown: hour-1, ArrowRight: hour+1, ArrowUp: hour+1,
        Home: 0, End: 23, PageUp: hour+6, PageDown: hour-6,
      }
      if (typeof keys[event.key] !== 'number') return
      event.preventDefault()
      change((keys[event.key]+24)%24)
    }}>
    <span style={{ transform: 'rotate(' + hour*15 + 'deg)' }}/>
    {time}
  </div>
}
