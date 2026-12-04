import { site } from '../content/site'
import Reveal from './Reveal'

// one link per place we actually are. order is the order we want people to go.
const channels = [
  { label: 'Instagram', href: site.links.instagram },
  { label: 'LinkedIn', href: site.links.linkedin },
  { label: 'Luma', href: site.links.luma },
]

export default function Join() {
  return (
    <section id="join" className="relative overflow-hidden py-32 md:py-48">
      <div className="absolute inset-0 grid-pattern opacity-10" />
      <div className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[120px]" />

      <div className="shell relative text-center">
        <Reveal>
          <h2 className="text-[clamp(2.5rem,9vw,7rem)] font-black leading-[0.9] gradient-text">
            {site.join.title}
          </h2>
          <p className="mx-auto mt-6 max-w-sm text-balance text-muted">{site.join.line}</p>
        </Reveal>

        <Reveal delay={140}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line px-7 py-3 text-sm transition-colors hover:border-brand hover:text-brand"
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
