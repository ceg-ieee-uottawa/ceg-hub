import { fill, shared } from '../content'
import { useLang } from '../lib/lang'
import Carousel from './Carousel'
import Split from './Split'

// One edition a year. The current one takes the button, the finished ones
// become a row of years, each linking to the site built for it.
export default function Conference() {
  const { copy } = useLang()
  const c = copy.conference
  const { upcoming, past, photos } = shared.conference
  const applyHref = upcoming.href || shared.links.luma

  return (
    <Split
      id="conference"
      flip
      index="01 / 04"
      eyebrow={c.eyebrow}
      title={c.title}
      line={c.line}
      media={<Carousel slides={photos} alts={c.alts} />}
      below={
        <>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <span className="font-display text-[clamp(2rem,6vw,3.5rem)] font-bold leading-none">
              CEC <span className="text-brand">{upcoming.year}</span>
            </span>
            <a
              href={applyHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm bg-brand px-7 py-3.5 font-display text-sm uppercase tracking-[0.2em] text-ink transition-transform hover:scale-[1.04]"
            >
              {fill(c.applyCta, { year: upcoming.year })}
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6">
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
        </>
      }
    />
  )
}
