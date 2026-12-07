import { fill, shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'
import SectionTitle from './SectionTitle'

// One edition a year. The current one takes the button, the finished ones
// become a row of years, each linking to the site built for it.
export default function Conference() {
  const { copy } = useLang()
  const c = copy.conference
  const { upcoming, past, photos } = shared.conference
  const applyHref = upcoming.href || shared.links.luma

  return (
    <Section id="conference">
      <div className="shell">
        <SectionTitle eyebrow={c.eyebrow} title={c.title} line={c.line} />

        {/* the pictures come before the words about applying, because they
            are what tells somebody whether they want to be in the room */}
        <Reveal delay={120}>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {photos.map((photo) => (
              <figure key={photo.id} className="overflow-hidden rounded-sm border border-line">
                <img
                  src={asset(photo.src)}
                  alt={c.alts[photo.id] ?? ''}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover opacity-85 transition duration-700 hover:scale-105 hover:opacity-100"
                />
              </figure>
            ))}
          </div>
        </Reveal>

        <Reveal delay={180}>
          <div className="mt-10 flex flex-col items-start gap-6 border-y border-line py-8 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-display text-[clamp(2.5rem,9vw,6rem)] font-bold leading-none">
              CEC <span className="text-brand">{upcoming.year}</span>
            </span>
            <a
              href={applyHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm bg-brand px-8 py-4 font-display text-sm uppercase tracking-[0.2em] text-ink transition-transform hover:scale-[1.04]"
            >
              {fill(c.applyCta, { year: upcoming.year })}
            </a>
          </div>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
            <span className="eyebrow">{c.pastLabel}</span>
            {past.map((edition) => (
              <a
                key={edition.year}
                href={edition.href}
                target="_blank"
                rel="noreferrer"
                className="group font-display text-xl tracking-wide text-muted transition-colors hover:text-brand"
              >
                {edition.year}
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                  &rarr;
                </span>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
