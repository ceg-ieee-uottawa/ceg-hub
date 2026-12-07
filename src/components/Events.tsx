import { useEffect, useState } from 'react'
import { shared } from '../content'
import { useLang } from '../lib/lang'
import Reveal from './Reveal'
import Section from './Section'
import SectionTitle from './SectionTitle'

// public/events.json is written at build time by scripts/fetch-luma.mjs,
// so the page carries a plain list and calls nothing at runtime.
type LumaEvent = {
  title: string
  start: string // ISO
  location?: string
  url: string
}

export default function Events() {
  const { copy } = useLang()
  const [events, setEvents] = useState<LumaEvent[] | null>(null)

  // dates follow the language, so March reads mars on the French side
  const locale = `${copy.htmlLang}-CA`
  const dayFormat = new Intl.DateTimeFormat(locale, { day: '2-digit', month: 'short' })
  const timeFormat = new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' })

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}events.json`)
      .then((r) => (r.ok ? r.json() : []))
      .then(setEvents)
      .catch(() => setEvents([])) // an empty calendar is not an error worth showing
  }, [])

  return (
    <Section id="events" band>
      <div className="shell">
      <SectionTitle eyebrow={copy.events.eyebrow} title={copy.events.title} />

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
        <p className="mt-12 border-y border-line py-10 text-muted">{copy.events.empty}</p>
      )}

      <a
        href={shared.links.luma}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-block font-display text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-brand"
      >
        {copy.events.subscribe}
      </a>
      </div>
    </Section>
  )
}
