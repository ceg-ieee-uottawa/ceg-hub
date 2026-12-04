import { useEffect, useState } from 'react'
import { site } from '../content/site'
import Reveal from './Reveal'

// public/events.json is written at build time by scripts/fetch-luma.mjs,
// so the page carries a plain list and calls nothing at runtime.
type LumaEvent = {
  title: string
  start: string // ISO
  location?: string
  url: string
}

const dayFormat = new Intl.DateTimeFormat('en-CA', { day: 'numeric', month: 'short' })
const timeFormat = new Intl.DateTimeFormat('en-CA', { hour: 'numeric', minute: '2-digit' })

export default function Events() {
  const [events, setEvents] = useState<LumaEvent[] | null>(null)

  useEffect(() => {
    fetch('/events.json')
      .then((r) => (r.ok ? r.json() : []))
      .then(setEvents)
      .catch(() => setEvents([])) // no calendar yet is not an error worth showing
  }, [])

  return (
    <section id="events" className="shell py-28 md:py-40">
      <Reveal>
        <h2 className="mb-10 text-3xl font-black md:text-5xl">{site.events.title}</h2>
      </Reveal>

      {events && events.length > 0 ? (
        <ul className="divide-y divide-line border-y border-line">
          {events.map((e, i) => {
            const when = new Date(e.start)
            return (
              <Reveal key={e.url} delay={i * 80}>
                <li>
                  <a
                    href={e.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-6 py-6 transition-colors hover:text-brand"
                  >
                    <time
                      dateTime={e.start}
                      className="w-24 shrink-0 font-mono text-sm uppercase tracking-widest text-muted"
                    >
                      {dayFormat.format(when)}
                    </time>
                    <span className="flex-1 text-xl font-semibold md:text-2xl">{e.title}</span>
                    <span className="hidden text-sm text-muted sm:block">
                      {timeFormat.format(when)}
                    </span>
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
        <p className="border-y border-line py-10 text-muted">{site.events.empty}</p>
      )}

      <a
        href={site.links.lumaSubscribe}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-block text-sm text-muted underline-offset-4 transition-colors hover:text-brand hover:underline"
      >
        {site.events.subscribe}
      </a>
    </section>
  )
}
