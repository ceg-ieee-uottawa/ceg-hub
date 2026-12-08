import { shared } from '../content'
import { useLang } from '../lib/lang'
import { Link } from '../lib/router'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'

// The three ways into the site, picture first. These are the header's pages,
// read out of the same place, so the two can never disagree.
// the arrow travels with the last word, so a name that wraps never leaves it
// alone on a line of its own
function label(text: string) {
  const cut = text.lastIndexOf(' ')
  const head = cut < 0 ? '' : text.slice(0, cut + 1)
  const tail = cut < 0 ? text : text.slice(cut + 1)
  return (
    <>
      {head}
      <span className="whitespace-nowrap">
        {tail}
        <span className="ml-3 inline-block text-brand transition-transform group-hover:translate-x-1">
          &rarr;
        </span>
      </span>
    </>
  )
}

export default function Doors() {
  const { copy } = useLang()

  return (
    <Section band>
      <div className="shell">
        <p className="eyebrow">{copy.doorsLabel}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {shared.doors.map((door, i) => {
            const page = copy.pages[door.id]
            return (
              <Reveal key={door.id} delay={i * 110}>
                <Link
                  to={door.to}
                  className="card-lift group block overflow-hidden rounded-sm border border-line bg-surface"
                >
                  <div className="relative aspect-[5/4] overflow-hidden">
                    <img
                      src={asset(door.image)}
                      alt=""
                      className="h-full w-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-2xl tracking-wide">
                      {label(page.card ?? page.nav)}
                    </h2>
                    <p className="mt-3 text-sm text-muted">{page.line}</p>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
