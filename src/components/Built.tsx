import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'
import SectionTitle from './SectionTitle'

// The companies, by what they make, a picture of the work above each row.
// Names only: no logos and no links, which are the parts that die.
export default function Built() {
  const { copy } = useLang()
  const b = copy.built

  return (
    <Section band>
      <div className="shell">
        <SectionTitle eyebrow={b.eyebrow} title={b.title} line={b.line} />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shared.built.map((entry, i) => {
            const group = b.groups[entry.id]
            return (
              <Reveal key={entry.id} delay={i * 90}>
                <figure className="card-lift h-full overflow-hidden rounded-sm border border-line bg-surface">
                  <img
                    src={asset(entry.image)}
                    alt={group.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover opacity-80 transition duration-700 hover:scale-105 hover:opacity-100"
                  />
                  <figcaption className="p-5">
                    <p className="font-display text-sm uppercase tracking-[0.18em] text-brand">
                      {group.title}
                    </p>
                    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                      {entry.companies.map((company) => (
                        <a
                          key={company.name}
                          href={company.href}
                          target="_blank"
                          rel="noreferrer"
                          className="font-display text-xl tracking-wide transition-colors hover:text-brand"
                        >
                          {company.name}
                        </a>
                      ))}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            )
          })}
        </div>
      </div>
    </Section>
  )
}
