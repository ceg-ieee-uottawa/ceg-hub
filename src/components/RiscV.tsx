import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Split from './Split'

// The meetup we run with the Ottawa RISC-V community. The poster is the
// picture, so a new one every month keeps the block current on its own. It is
// a tall poster, so it is held to a height that fits a screen.
export default function RiscV() {
  const { copy } = useLang()
  const r = copy.riscv
  const links = [
    { href: shared.riscv.luma, label: r.luma },
    { href: shared.riscv.site, label: r.site },
    { href: shared.riscv.linkedin, label: r.linkedin },
  ]

  return (
    <Split
      id="riscv"
      index="02 / 04"
      eyebrow={r.eyebrow}
      title={r.title}
      line={r.line}
      media={
        <figure className="overflow-hidden rounded-sm border border-line bg-surface">
          <img
            src={asset(shared.riscv.poster)}
            alt={r.alt}
            loading="lazy"
            className="mx-auto max-h-[60vh] w-auto max-w-full opacity-90 transition-opacity duration-700 hover:opacity-100"
          />
        </figure>
      }
      below={
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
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
      }
    />
  )
}
