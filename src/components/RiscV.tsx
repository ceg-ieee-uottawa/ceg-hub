import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'

// The meetup we run with the Ottawa RISC-V community. The poster is the
// picture, so a new one every month keeps the block current on its own.
export default function RiscV() {
  const { copy } = useLang()
  const r = copy.riscv
  const links = [
    { href: shared.riscv.luma, label: r.luma },
    { href: shared.riscv.site, label: r.site },
    { href: shared.riscv.linkedin, label: r.linkedin },
  ]

  return (
    <Section id="riscv" band>
      <div className="shell grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <figure className="overflow-hidden rounded-sm border border-line">
            <img
              src={asset(shared.riscv.poster)}
              alt={r.alt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover opacity-90 transition duration-700 hover:scale-105 hover:opacity-100"
            />
          </figure>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <p className="eyebrow">{r.eyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,6vw,4.5rem)] font-bold leading-[0.9]">
              {r.title}
            </h2>
            <div className="title-rule mt-5" />
            <p className="mt-5 max-w-md text-muted">{r.line}</p>

            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group font-display text-lg tracking-wide text-muted transition-colors hover:text-brand"
                >
                  {link.label}
                  <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
