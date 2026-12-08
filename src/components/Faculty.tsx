import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'
import SectionTitle from './SectionTitle'

// Two professors, a photograph each, and a paragraph that says what they
// actually work on. The card links to the directory page, which is the one
// address the university keeps alive.
export default function Faculty() {
  const { copy } = useLang()
  const f = copy.faculty

  return (
    <Section id="faculty" band>
      <div className="shell">
        <SectionTitle eyebrow={f.eyebrow} title={f.title} line={f.line} />

        {shared.faculty.length === 0 && (
          <Reveal delay={80}>
            <p className="mt-8 font-display text-2xl uppercase tracking-[0.2em] text-muted">
              {f.waiting}
            </p>
          </Reveal>
        )}

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {shared.faculty.map((person, i) => {
            const words = f.people[person.id]
            return (
              <Reveal key={person.id} delay={i * 120}>
                <a
                  href={person.href}
                  target="_blank"
                  rel="noreferrer"
                  className="card-lift group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-surface sm:flex-row"
                >
                  <img
                    src={asset(person.photo)}
                    alt={words.name}
                    loading="lazy"
                    className="h-64 w-full shrink-0 object-cover object-top opacity-90 transition duration-700 group-hover:opacity-100 sm:h-auto sm:w-44"
                  />
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-semibold tracking-wide">
                      {words.name}
                    </h3>
                    <div className="title-rule mt-3 h-[2px] w-10 opacity-80" />
                    <p className="mt-3 text-sm uppercase tracking-[0.14em] text-brand">
                      {words.role}
                    </p>
                    <p className="mt-4 text-sm text-muted">{words.line}</p>
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
