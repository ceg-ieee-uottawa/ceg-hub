import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'

// The pictures carry this one. The words beside them say how somebody gets on
// the team, and name nobody, because the roles turn over every spring.
export default function Team() {
  const { copy } = useLang()
  const t = copy.team

  return (
    <Section id="team">
      <div className="shell grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <div className="grid gap-4">
            <figure className="overflow-hidden rounded-sm border border-line">
              <img
                src={asset(shared.team.photo)}
                alt={t.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover opacity-90 transition duration-700 hover:scale-105 hover:opacity-100"
              />
            </figure>
            <figure className="overflow-hidden rounded-sm border border-line">
              <img
                src={asset(shared.team.poster)}
                alt={t.posterAlt}
                loading="lazy"
                className="aspect-[16/9] w-full object-cover opacity-90 transition duration-700 hover:scale-105 hover:opacity-100"
              />
            </figure>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,6vw,4rem)] font-bold leading-[0.95]">
              {t.title}
            </h2>
            <div className="title-rule mt-5" />
            <p className="mt-5 max-w-md text-muted">{t.line}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
