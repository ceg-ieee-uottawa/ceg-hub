import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import CircuitField from './CircuitField'

// The board carries on down the whole page, in the two margins either side of
// the text column. Each column is exactly as wide as the gap between the edge
// of the window and the first letter, so no trace ever runs behind a word, and
// each fades at the window edge, toward the text, and at both ends.
//
// `skip` names sections the board stays out of: the mask opens a window over
// each one, measured from the page itself so it follows a reflow.
//
// It needs a `relative` parent and sits behind everything.

// the margin the shell leaves, plus the shell's own gutter
const WIDTH = 'calc(max(0px, (100vw - 1240px) / 2) + var(--shell-x))'

const SIDE = (toward: 'right' | 'left') =>
  `linear-gradient(to ${toward}, transparent 0, #000 22%, #000 58%, transparent 100%)`

// one vertical gradient that is solid everywhere except over the skipped
// sections, each given a soft edge so it is not a cut
function column(holes: [number, number][], total: number) {
  const stops = ['transparent 0', '#000 5%']
  for (const [top, bottom] of holes) {
    const a = (top / total) * 100
    const b = (bottom / total) * 100
    stops.push(`#000 ${(a - 4).toFixed(2)}%`, `transparent ${a.toFixed(2)}%`)
    stops.push(`transparent ${b.toFixed(2)}%`, `#000 ${(b + 4).toFixed(2)}%`)
  }
  stops.push('#000 93%', 'transparent 100%')
  return `linear-gradient(to bottom, ${stops.join(', ')})`
}

function Run({ flip = false }: { flip?: boolean }) {
  return (
    <>
      <div className="absolute inset-x-0 top-0 h-[1800px]">
        <CircuitField className={flip ? 'scale-x-[-1]' : ''} />
      </div>
      <div className="absolute inset-x-0 top-[1800px] h-[1800px]">
        <CircuitField className={flip ? 'rotate-180' : 'scale-y-[-1]'} />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-[3600px]">
        <CircuitField className={flip ? 'scale-x-[-1]' : ''} />
      </div>
    </>
  )
}

export default function PageTraces({ skip = [] }: { skip?: string[] }) {
  const box = useRef<HTMLDivElement>(null)
  const [down, setDown] = useState('linear-gradient(to bottom, transparent 0, #000 5%, #000 93%, transparent 100%)')

  useLayoutEffect(() => {
    const measure = () => {
      const el = box.current
      if (!el) return
      const total = el.offsetHeight
      if (!total) return
      const top = el.getBoundingClientRect().top + window.scrollY
      const holes: [number, number][] = []
      for (const id of skip) {
        const node = document.getElementById(id)
        if (!node) continue
        const r = node.getBoundingClientRect()
        holes.push([r.top + window.scrollY - top, r.bottom + window.scrollY - top])
      }
      setDown(column(holes, total))
    }
    measure()
    const watch = new ResizeObserver(measure)
    if (box.current) watch.observe(box.current)
    window.addEventListener('resize', measure)
    return () => {
      watch.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [skip.join(',')])

  // the fonts settle after first paint, which moves everything down a little
  useEffect(() => {
    const t = window.setTimeout(() => window.dispatchEvent(new Event('resize')), 600)
    return () => window.clearTimeout(t)
  }, [])

  const fade = (toward: 'right' | 'left') => ({
    maskImage: `${SIDE(toward)}, ${down}`,
    WebkitMaskImage: `${SIDE(toward)}, ${down}`,
    maskComposite: 'intersect' as const,
    WebkitMaskComposite: 'source-in' as const,
    width: WIDTH,
  })

  return (
    <div
      ref={box}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden md:block"
    >
      <div className="absolute inset-y-0 left-0 opacity-80" style={fade('right')}>
        <Run />
      </div>
      <div className="absolute inset-y-0 right-0 opacity-80" style={fade('left')}>
        <Run flip />
      </div>
    </div>
  )
}
