import { useEffect, useRef, useState } from 'react'
import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'

// The strip moves a picture at a time. It holds, pushing slowly in on what
// is in front of it, then slides quickly to the next one.
// The pointer stops the whole thing and hands it over: it is an ordinary
// scroller underneath, so the wheel and a drag both work.
//
// The photos are listed twice so the run has no end.
const HOLD = 2600 // how long a picture is held, in ms

export default function Gallery() {
  const { copy } = useLang()
  const track = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const run = [...shared.gallery, ...shared.gallery]

  useEffect(() => {
    const el = track.current
    if (!el || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = setInterval(() => {
      const card = el.children[1] as HTMLElement | undefined
      if (!card) return
      const stride = card.offsetWidth + 16 // the gap
      const half = el.scrollWidth / 2
      const next = el.scrollLeft + stride
      // wrap in the middle of the run, where the second copy begins
      if (next >= half) el.scrollLeft = next - half
      else el.scrollTo({ left: next, behavior: 'smooth' })
    }, HOLD)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <Section tight>
      <div className="shell">
        <Reveal>
          <h2 className="font-display text-[clamp(1.9rem,5vw,3.6rem)] font-semibold leading-[1.02]">
            {copy.gallery.title}
          </h2>
          <div className="title-rule mt-5" />
        </Reveal>
      </div>

      <div
        className="relative mt-8"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* the edges fade so the strip reads as endless */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />

        <div
          ref={track}
          className="flex gap-4 overflow-x-auto px-6 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {run.map((photo, i) => (
            <figure
              key={i}
              className="h-56 w-80 shrink-0 overflow-hidden rounded-sm border border-line md:h-72 md:w-[26rem]"
            >
              <img
                src={asset(photo.src)}
                alt={i < shared.gallery.length ? (copy.gallery.alts[photo.id] ?? '') : ''}
                loading="lazy"
                draggable={false}
                className={`h-full w-full object-cover opacity-85 transition-opacity duration-700 hover:opacity-100 ${
                  paused ? '' : 'motion-safe:animate-creep'
                }`}
              />
            </figure>
          ))}
        </div>
      </div>

      <div className="shell">
        <div className="title-rule mt-8 w-full opacity-70" />
      </div>
    </Section>
  )
}
