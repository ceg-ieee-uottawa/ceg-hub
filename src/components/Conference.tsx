import { fill, shared } from '../content'
import { useLang } from '../lib/lang'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'
import CircuitField from './CircuitField'

// One edition a year. The current one takes the button, the finished ones
// become a row of years, each linking to the site that was built for it.
export default function Conference() {
  const { copy } = useLang()
  const c = copy.conference
  const { upcoming, past } = shared.conference
  const applyHref = upcoming.href || shared.links.luma

  return (
    <section id="conference" className="relative overflow-hidden py-24 md:py-36">
      <CircuitField className="opacity-25" />
      <div className="bloom absolute -left-32 top-0 h-[34rem] w-[34rem] opacity-70" />

      <div className="shell relative">
        <SectionTitle eyebrow={c.eyebrow} title={c.title} line={c.line} />

        <Reveal delay={120}>
          <div className="mt-12 flex flex-col items-start gap-6 border-y border-line py-10 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-display text-[clamp(3rem,10vw,7rem)] font-bold leading-none">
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

        <Reveal delay={200}>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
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
    </section>
  )
}
