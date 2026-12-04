import { site } from '../content/site'
import Reveal from './Reveal'

// The strip moves on its own and stops when the pointer is on it. The photos
// are listed twice so the loop has no seam.
export default function Gallery() {
  const run = [...site.gallery.photos, ...site.gallery.photos]

  return (
    <section className="py-28 md:py-40">
      <Reveal>
        <h2 className="shell mb-10 text-3xl font-black md:text-5xl">{site.gallery.title}</h2>
      </Reveal>

      <div className="group relative overflow-hidden">
        {/* the edges fade so the strip reads as endless */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />

        <div className="flex w-max gap-4 animate-marquee group-hover:[animation-play-state:paused]">
          {run.map((photo, i) => (
            <figure
              key={i}
              className="h-56 w-80 shrink-0 overflow-hidden rounded-xl border border-line md:h-72 md:w-[26rem]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
