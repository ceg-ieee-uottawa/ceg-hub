import { useCallback, useEffect, useRef, useState } from 'react'
import { fill } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'

// One big picture at a time. It moves on its own, slowly. Put the pointer on
// it and it stops, arrows appear, and the strip scrolls by hand, by wheel or
// by drag, because the native scroll is doing the work underneath.

export type Slide = { id: string; src: string }

export default function Carousel({
  slides,
  alts,
  interval = 5000,
  aspect = 'aspect-[16/9]',
}: {
  slides: Slide[]
  alts: Record<string, string>
  interval?: number
  aspect?: string
}) {
  const { copy } = useLang()
  const track = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const [at, setAt] = useState(0)

  const goTo = useCallback((index: number) => {
    const el = track.current
    if (!el) return
    const slide = el.children[index] as HTMLElement | undefined
    if (slide) el.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' })
  }, [])

  const step = useCallback(
    (by: number) => goTo((at + by + slides.length) % slides.length),
    [at, goTo, slides.length],
  )

  // which slide is in front, read off the real scroll position, so dragging
  // and the arrows and the timer all agree
  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      const index = Math.round(el.scrollLeft / el.clientWidth)
      setAt(Math.min(Math.max(index, 0), slides.length - 1))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [slides.length])

  useEffect(() => {
    if (paused || slides.length < 2) return
    const timer = setInterval(() => step(1), interval)
    return () => clearInterval(timer)
  }, [paused, step, interval, slides.length])

  const arrow =
    'absolute top-1/2 z-10 -translate-y-1/2 rounded-sm border border-line bg-bg/75 px-4 py-6 font-display text-lg text-ink opacity-0 backdrop-blur transition-all hover:border-brand hover:text-brand group-hover:opacity-100 focus-visible:opacity-100'

  return (
    <div
      className="group relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        ref={track}
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth rounded-sm border border-line [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((slide) => (
          <figure key={slide.id} className="w-full shrink-0 snap-center">
            <img
              src={asset(slide.src)}
              alt={alts[slide.id] ?? ''}
              loading="lazy"
              draggable={false}
              className={`${aspect} w-full object-cover`}
            />
          </figure>
        ))}
      </div>

      <button
        type="button"
        onClick={() => step(-1)}
        aria-label={copy.carousel.prev}
        className={`${arrow} left-3`}
      >
        &#8592;
      </button>
      <button
        type="button"
        onClick={() => step(1)}
        aria-label={copy.carousel.next}
        className={`${arrow} right-3`}
      >
        &#8594;
      </button>

      <div className="mt-4 flex items-center justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={fill(copy.carousel.dot, { n: i + 1 })}
            className={`h-1.5 rounded-full transition-all ${
              i === at ? 'w-7 bg-brand' : 'w-1.5 bg-line hover:bg-muted'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
