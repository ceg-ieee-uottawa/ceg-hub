import { useEffect, useState } from 'react'
import { site } from '../content/site'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

// public/events.json is written at build time by scripts/fetch-luma.mjs,
// so the page carries a plain list and calls nothing at runtime.
type LumaEvent = {
  title: string
  start: string // ISO
  location?: string
  url: string
}

const dayFormat = new Intl.DateTimeFormat('en-CA', { day: '2-digit', month: 'short' })
const timeFormat = new Intl.DateTimeFormat('en-CA', { hour: 'numeric', minute: '2-digit' })

export default function Events() {
  const [events, setEvents] = useState<LumaEvent[] | null>(null)

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}events.json`)
      .then((r) => (r.ok ? r.json() : []))
      .then(setEvents)
      .catch(() => setEvents([])) // an empty calendar is not an error worth showing
  }, [])

  return (
    <section id="events" className="shell py-24 md:py-36">
      <SectionTitle eyebrow={site.events.eyebrow} title={site.events.title} />

      {events && events.length > 0 ? (
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {events.map((e, i) => {
            const when = new Date(e.start)
            return (
              <Reveal key={e.url || e.title} delay={i * 80}>
                <li>
                  <a
                    href={e.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-wrap items-center gap-x-6 gap-y-1 py-6 transition-colors hover:text-brand"
                  >
                    <time
                      dateTime={e.start}
                      className="w-24 shrink-0 font-display text-sm uppercase tracking-[0.18em] text-brand"
                    >
                      {dayFormat.format(when)}
                    </time>
                    <span className="flex-1 font-display text-xl uppercase tracking-wide md:text-2xl">
                      {e.title}
                    </span>
                    <span className="text-sm text-muted">{timeFormat.format(when)}</span>
                    <span className="text-muted transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  </a>
                </li>
              </Reveal>
            )
          })}
        </ul>
      ) : (
        <p className="mt-12 border-y border-line py-10 text-muted">{site.events.empty}</p>
      )}

      <a
        href={site.links.luma}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-block font-display text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-brand"
      >
        {site.events.subscribe}
      </a>
    </section>
  )
}
