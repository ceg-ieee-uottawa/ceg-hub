import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'
import SectionTitle from './SectionTitle'

// The companies, by what they make. Names only: no logos and no links, which
// are the parts that die. The pictures are the work, not the brands.
export default function Built() {
  const { copy } = useLang()
  const b = copy.built

  return (
    <Section band>
      <div className="shell">
        <SectionTitle eyebrow={b.eyebrow} title={b.title} line={b.line} />

        <Reveal delay={120}>
          <div className="mt-10 grid grid-cols-3 gap-3">
            {shared.built.map((photo) => (
              <figure key={photo.id} className="overflow-hidden rounded-sm border border-line">
                <img
                  src={asset(photo.src)}
                  alt={b.alts[photo.id] ?? ''}
                  loading="lazy"
                  className="aspect-[3/2] w-full object-cover opacity-80 transition duration-700 hover:scale-105 hover:opacity-100"
                />
              </figure>
            ))}
          </div>
        </Reveal>

        <dl className="mt-10 divide-y divide-line border-y border-line">
          {b.groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 70}>
              <div className="flex flex-wrap items-baseline gap-x-10 gap-y-1 py-5">
                <dt className="w-56 shrink-0 font-display text-sm uppercase tracking-[0.18em] text-brand">
                  {g.title}
                </dt>
                <dd className="font-display text-xl tracking-wide md:text-2xl">{g.names}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  )
}
