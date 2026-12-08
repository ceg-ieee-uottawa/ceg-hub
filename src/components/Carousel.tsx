import { useCallback, useEffect, useRef, useState } from 'react'
import { fill } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import type { PhotoRef } from '../content/types'

// One picture at a time, whole: the frame is a fixed height and the picture
// is fitted inside it, so a portrait and a landscape shot both arrive uncut.
// It moves on its own, slowly, stops the moment the pointer reaches it, and
// then scrolls by hand, by wheel or by the arrows.
//
// Circular, and the trick is three copies of the run side by side. The view
// starts on the middle copy, and once the scrolling settles it jumps a whole
// copy back or forward. The copies are identical, so the jump is invisible
// and there is no end to hit in either direction.

export default function Carousel({
  slides,
  alts,
  interval = 5000,
  frame = 'aspect-[3/2]',
}: {
  slides: PhotoRef[]
  alts: Record<string, string>
  interval?: number
  frame?: string
}) {
  const { copy } = useLang()
  const track = useRef<HTMLDivElement>(null)
  const settle = useRef<number>(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const [at, setAt] = useState(0)
  const run = [...slides, ...slides, ...slides]

  const home = useCallback(() => {
    const el = track.current
    if (el) el.scrollLeft = el.scrollWidth / 3
  }, [])

  // start on the first picture of the middle copy, every load
  useEffect(home, [home, slides.length])

  // and whenever it goes off screen, so it is back at the first picture the
  // next time somebody scrolls down to it. it only runs while it is in view.
  useEffect(() => {
    const el = track.current
    if (!el) return
    const eye = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (!entry.isIntersecting) home()
      },
      { threshold: 0.35 },
    )
    eye.observe(el)
    return () => eye.disconnect()
  }, [home])

  const step = useCallback((by: number) => {
    const el = track.current
    if (!el) return
    el.scrollTo({ left: el.scrollLeft + by * el.clientWidth, behavior: 'smooth' })
  }, [])

  const goTo = useCallback(
    (index: number) => {
      const el = track.current
      if (!el) return
      const from = Math.round(el.scrollLeft / el.clientWidth) % slides.length
      let by = index - from
      // take the short way round
      if (by > slides.length / 2) by -= slides.length
      if (by < -slides.length / 2) by += slides.length
      step(by)
    },
    [slides.length, step],
  )

  useEffect(() => {
    const el = track.current
    if (!el) return
    const onScroll = () => {
      setAt(Math.round(el.scrollLeft / el.clientWidth) % slides.length)
      window.clearTimeout(settle.current)
      settle.current = window.setTimeout(() => {
        const copy = el.scrollWidth / 3
        if (el.scrollLeft < copy - 1) el.scrollLeft += copy
        else if (el.scrollLeft > copy * 2 - 1) el.scrollLeft -= copy
      }, 180)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      window.clearTimeout(settle.current)
    }
  }, [slides.length])

  useEffect(() => {
    if (paused || !inView || slides.length < 2) return
    const timer = setInterval(() => step(1), interval)
    return () => clearInterval(timer)
  }, [paused, inView, step, interval, slides.length])

  const arrow =
    'absolute top-1/2 z-10 -translate-y-1/2 rounded-sm border border-line bg-bg/75 px-3 py-5 font-display text-lg text-ink md:px-4 md:py-6 backdrop-blur transition-all hover:border-brand hover:text-brand max-md:opacity-90 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100'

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
        className="flex snap-x snap-mandatory overflow-x-auto rounded-sm border border-line bg-surface [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {run.map((slide, i) => (
          <figure key={`${slide.id}-${i}`} className={`w-full shrink-0 overflow-hidden snap-center ${frame}`}>
            <img
              src={asset(slide.src)}
              alt={i < slides.length ? (alts[slide.id] ?? '') : ''}
              loading={i < slides.length * 2 ? 'eager' : 'lazy'}
              draggable={false}
              // the picture in front pushes slowly in while it is held
              className={`h-full w-full object-contain ${
                paused ? '' : 'motion-safe:animate-creep'
              }`}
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

      <div className="mt-1 flex items-center justify-center gap-1.5 md:mt-2">
        {slides.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={fill(copy.carousel.dot, { n: i + 1 })}
            className="flex h-8 items-center px-0.5"
          >
            <span
              className={`block h-1.5 rounded-full transition-all ${
                i === at ? 'w-7 bg-brand' : 'w-1.5 bg-line'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
