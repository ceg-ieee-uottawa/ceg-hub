import { useEffect, useRef } from 'react'
import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'

// The strip creeps at one speed and never stops, which is what makes it read
// as a background rather than a thing to operate. The native scroll is still
// underneath it, so a wheel or a drag moves it by hand and it carries on from
// wherever it was left.
//
// The photos are listed twice so the loop has no seam.
export default function Gallery() {
  const { copy } = useLang()
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = track.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const tick = () => {
      // half the track is one full copy of the photos, so wrapping there is
      // invisible
      const half = el.scrollWidth / 2
      el.scrollLeft = el.scrollLeft >= half ? el.scrollLeft - half : el.scrollLeft + 0.9
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const run = [...shared.gallery, ...shared.gallery]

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

      <div className="relative mt-8">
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
                className="h-full w-full object-cover opacity-85 transition-opacity duration-700 hover:opacity-100"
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
