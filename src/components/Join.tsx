import { shared } from '../content'
import { useLang } from '../lib/lang'
import Reveal from './Reveal'
import CircuitField from './CircuitField'

// one link per place we actually are. order is the order we want people to go.
const channels = [
  { label: 'Instagram', href: shared.links.instagram },
  { label: 'LinkedIn', href: shared.links.linkedin },
  { label: 'Luma', href: shared.links.luma },
]

// the Join button goes to Instagram: it is where we answer people fastest.
// change this one line to send it somewhere else.
const joinHref = shared.links.instagram

export default function Join() {
  const { copy } = useLang()

  return (
    <section id="join" className="relative overflow-hidden py-16 md:py-20">
      <CircuitField className="opacity-40" />
      <div className="bloom absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2" />
      {/* the block comes up out of black and goes back down into it */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />

      <div className="shell relative text-center">
        <Reveal>
          <h2 // sentence case here, so the small u in uOttawa survives
            className="mx-auto max-w-4xl font-display text-[clamp(2rem,5.5vw,4.25rem)] font-semibold normal-case leading-[1.02]">
            {copy.join.title}
          </h2>
          <div className="title-rule mx-auto mt-5" />
          <p className="mx-auto mt-6 max-w-lg text-balance text-lg text-ink md:text-xl">
            {copy.join.line}
          </p>
        </Reveal>

        <Reveal delay={120}>
          <a
            href={joinHref}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-block rounded-sm bg-brand px-12 py-4 font-display text-base uppercase tracking-[0.22em] text-ink transition-transform hover:scale-[1.05]"
          >
            {copy.join.cta}
          </a>
        </Reveal>

        <Reveal delay={200}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm border border-line px-8 py-3 font-display text-xs uppercase tracking-[0.18em] transition-colors hover:border-brand hover:text-brand"
              >
                {c.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
