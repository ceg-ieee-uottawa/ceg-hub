import { useEffect, useRef, useState } from 'react'
import { ancestorsOf, courses, descendantsOf, terms } from '../content/courses'
import type { Course } from '../content/courses'
import { fill } from '../content'
import { useLang } from '../lib/lang'
import Reveal from './Reveal'

// The faculty's sequence drawing, rebuilt from courses.ts so it can be
// coloured, translated and clicked. Picking a course lights up everything it
// needs behind it and everything that waits on it ahead. The page's own title
// block sits above this, so this starts at the legend.

const streamColour: Record<Course['stream'], string> = {
  ceg: 'border-brand/70 bg-brand/10',
  elg: 'border-amber-500/40 bg-amber-500/5',
  computing: 'border-sky-400/40 bg-sky-400/5',
  math: 'border-emerald-400/30 bg-emerald-400/5',
  other: 'border-line bg-surface',
}

const streamDot: Record<Course['stream'], string> = {
  ceg: 'bg-brand',
  elg: 'bg-amber-500',
  computing: 'bg-sky-400',
  math: 'bg-emerald-400',
  other: 'bg-muted',
}

export default function Degree() {
  const { copy } = useLang()
  const p = copy.degree
  const [picked, setPicked] = useState<string | null>(null)
  const box = useRef<HTMLElement>(null)

  // the note about the picked course rides at the bottom of the window, since
  // the grid is taller than a screen and the note used to be below the fold.
  // it lets go of the course once the grid itself is gone.
  useEffect(() => {
    const el = box.current
    if (!el) return
    const eye = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) setPicked(null)
      },
      { threshold: 0 },
    )
    eye.observe(el)
    return () => eye.disconnect()
  }, [])

  const needs = picked ? ancestorsOf(picked) : null
  const opens = picked ? descendantsOf(picked) : null
  const chosen = courses.find((c) => c.code === picked)

  // what a box looks like once something is picked
  const stateOf = (code: string) => {
    if (!picked) return 'plain'
    if (code === picked) return 'picked'
    if (needs?.has(code)) return 'needs'
    if (opens?.has(code)) return 'opens'
    return 'dim'
  }

  const title = (c: Course) => p.courseTitles?.[c.code] ?? c.title

  return (
    <section ref={box} id="degree" className="pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {Object.entries(p.streams).map(([key, label]) => (
              <span key={key} className="flex items-center gap-2 text-xs text-muted">
                <span
                  className={`h-2 w-2 rounded-full ${streamDot[key as Course['stream']]}`}
                  aria-hidden="true"
                />
                {label}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      {/* eight columns. wider than a phone, so the row scrolls sideways. */}
      <Reveal delay={200}>
        <div className="mt-10 overflow-x-auto pb-4">
          <div className="shell flex min-w-max gap-3">
            {terms.map((t) => (
              <div key={t.id} className="w-[13.5rem] shrink-0">
                <div className="border-b border-line pb-2">
                  <p className="font-display text-xs uppercase tracking-[0.18em] text-brand">
                    {fill(p.yearLabel, { n: t.year })}
                  </p>
                  <p className="mt-1 flex items-baseline justify-between text-xs text-muted">
                    <span>{p.termNames[t.term]}</span>
                    <span>{fill(p.creditsLabel, { n: t.credits })}</span>
                  </p>
                </div>

                <ul className="mt-3 space-y-2">
                  {courses
                    .filter((c) => c.term === t.id)
                    .map((c) => {
                      const state = stateOf(c.code)
                      return (
                        <li key={c.code}>
                          <button
                            type="button"
                            onClick={() => setPicked(picked === c.code ? null : c.code)}
                            className={`w-full rounded-sm border px-3 py-2 text-left transition-all duration-300 ${
                              streamColour[c.stream]
                            } ${
                              state === 'picked'
                                ? 'scale-[1.03] border-brand ring-1 ring-brand'
                                : state === 'needs'
                                  ? 'border-ink/40'
                                  : state === 'opens'
                                    ? 'border-brand/60'
                                    : state === 'dim'
                                      ? 'opacity-25'
                                      : ''
                            }`}
                          >
                            <span className="block font-display text-xs uppercase tracking-[0.1em]">
                              {c.code}
                            </span>
                            <span className="mt-1 block text-[0.7rem] leading-tight text-muted">
                              {title(c)}
                            </span>
                          </button>
                        </li>
                      )
                    })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="shell">
        <p className="mt-6 border-t border-line pt-6 text-sm text-muted">{p.hint}</p>
      </div>

      {chosen && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/95 backdrop-blur">
          <div className="shell flex max-h-[45vh] flex-wrap items-start gap-x-10 gap-y-3 overflow-y-auto py-4">
            <div>
              <p className="font-display text-lg uppercase tracking-wide">{chosen.code}</p>
              <p className="text-sm text-muted">{title(chosen)}</p>
            </div>
            <p className="text-sm text-muted">
              <span className="eyebrow mr-3">{p.needsLabel}</span>
              {needs && needs.size > 0 ? [...needs].join(', ') : '—'}
            </p>
            <p className="text-sm text-muted">
              <span className="eyebrow mr-3">{p.opensLabel}</span>
              {opens && opens.size > 0 ? [...opens].join(', ') : '—'}
            </p>
            <button
              type="button"
              onClick={() => setPicked(null)}
              className="ml-auto font-display text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-brand"
            >
              {p.clearLabel}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
