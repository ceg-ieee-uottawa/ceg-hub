import { useLang } from '../lib/lang'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'
import CircuitField from './CircuitField'

// Names grouped by what the companies build. No logos and no links, because
// those are what rot. This text is good for about five years.
export default function IndustryHere() {
  const { copy } = useLang()
  const h = copy.industryHere

  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      <CircuitField className="opacity-20" />
      <div className="bloom absolute -right-32 bottom-0 h-[32rem] w-[32rem] opacity-60" />

      <div className="shell relative">
        <SectionTitle eyebrow={h.eyebrow} title={h.title} line={h.line} />

        <dl className="mt-12 divide-y divide-line border-y border-line">
          {h.groups.map((g, i) => (
            <Reveal key={g.title} delay={i * 80}>
              <div className="flex flex-wrap items-baseline gap-x-10 gap-y-1 py-6">
                <dt className="w-56 shrink-0 font-display text-sm uppercase tracking-[0.18em] text-brand">
                  {g.title}
                </dt>
                <dd className="font-display text-xl tracking-wide md:text-2xl">{g.names}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
