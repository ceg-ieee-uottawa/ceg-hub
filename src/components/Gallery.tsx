import { shared } from '../content'
import { useLang } from '../lib/lang'
import Reveal from './Reveal'
import Section from './Section'
import { asset } from '../lib/asset'

// The strip moves on its own and stops when the pointer is on it. The photos
// are listed twice so the loop has no seam.
export default function Gallery() {
  const { copy } = useLang()
  const run = [...shared.gallery, ...shared.gallery]

  return (
    <Section>
      <div className="shell">
        <Reveal>
          <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] font-bold leading-none">
            {copy.gallery.title}
          </h2>
          <div className="title-rule mt-5" />
        </Reveal>
      </div>

      <div className="group relative mt-12 overflow-hidden">
        {/* the edges fade so the strip reads as endless */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />

        <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
          {run.map((photo, i) => (
            <figure
              key={i}
              className="h-56 w-80 shrink-0 overflow-hidden rounded-sm border border-line md:h-72 md:w-[26rem]"
            >
              <img
                src={asset(photo.src)}
                alt={copy.gallery.alts[photo.id] ?? ''}
                loading="lazy"
                className="h-full w-full object-cover opacity-85 transition duration-700 hover:scale-105 hover:opacity-100"
              />
            </figure>
          ))}
        </div>
      </div>
    </Section>
  )
}
