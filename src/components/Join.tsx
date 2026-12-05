import { site } from '../content/site'
import Reveal from './Reveal'
import CircuitField from './CircuitField'

// one link per place we actually are. order is the order we want people to go.
const channels = [
  { label: 'Instagram', href: site.links.instagram },
  { label: 'LinkedIn', href: site.links.linkedin },
  { label: 'Luma', href: site.links.luma },
]

export default function Join() {
  return (
    <section id="join" className="relative overflow-hidden py-32 md:py-44">
      <CircuitField className="opacity-40" />
      <div className="bloom absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2" />

      <div className="shell relative text-center">
        <Reveal>
          <h2 className="font-display text-[clamp(3rem,12vw,9rem)] font-bold leading-none">
            {site.join.title}
          </h2>
          <div className="title-rule mx-auto mt-6" />
          <p className="mx-auto mt-6 max-w-xs text-balance text-muted">{site.join.line}</p>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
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
