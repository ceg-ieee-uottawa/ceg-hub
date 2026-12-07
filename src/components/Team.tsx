import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'

// Two pictures, whole, one high on the left and one low on the right, with
// the words between them. Nobody is named here: the roles turn over every
// spring and the poster already says who is in them.
export default function Team() {
  const { copy } = useLang()
  const t = copy.team
  const [first, second] = shared.team

  return (
    <Section id="team">
      <div className="shell grid gap-10 md:grid-cols-2 md:items-start">
        <Reveal>
          <figure className="overflow-hidden rounded-sm border border-line">
            <img
              src={asset(first.src)}
              alt={t.alts[first.id] ?? ''}
              loading="lazy"
              className="w-full opacity-90 transition-opacity duration-700 hover:opacity-100"
            />
          </figure>
        </Reveal>

        <Reveal delay={120}>
          <div className="md:pt-20">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,5vw,3.6rem)] font-semibold leading-[1.02]">
              {t.title}
            </h2>
            <div className="title-rule mt-5" />
            <p className="mt-5 max-w-md text-muted">{t.line}</p>

            <figure className="mt-10 overflow-hidden rounded-sm border border-line">
              <img
                src={asset(second.src)}
                alt={t.alts[second.id] ?? ''}
                loading="lazy"
                className="w-full opacity-90 transition-opacity duration-700 hover:opacity-100"
              />
            </figure>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
