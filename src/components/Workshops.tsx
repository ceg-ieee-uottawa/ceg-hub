import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Split from './Split'

// Workshops run several times a term, so there is no date here to go stale.
export default function Workshops() {
  const { copy } = useLang()
  const w = copy.workshops

  return (
    <Split
      id="workshops"
      flip
      index="02 / 03"
      eyebrow={w.eyebrow}
      title={w.title}
      line={w.line}
      below={
        <ul className="mt-8 flex flex-wrap gap-2">
          {w.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-sm border border-line px-4 py-2 font-display text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:border-brand hover:text-brand"
            >
              {tag}
            </li>
          ))}
        </ul>
      }
      media={
        <figure className="overflow-hidden rounded-sm border border-line">
          <img
            src={asset(shared.workshops.image)}
            alt={w.alt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover opacity-90 transition duration-700 hover:scale-105 hover:opacity-100"
          />
        </figure>
      }
    />
  )
}
