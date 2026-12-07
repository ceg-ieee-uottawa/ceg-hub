import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'
import Section from './Section'

// Picture on one side, the words on the other. Workshops run several times a
// term, so there is no date here to go stale.
export default function Workshops() {
  const { copy } = useLang()
  const w = copy.workshops

  return (
    <Section id="workshops">
      <div className="shell grid items-center gap-10 md:grid-cols-2">
        <Reveal>
          <div>
            <p className="eyebrow">{w.eyebrow}</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,6vw,4.5rem)] font-bold leading-[0.9]">
              {w.title}
            </h2>
            <div className="title-rule mt-5" />
            <p className="mt-5 max-w-md text-muted">{w.line}</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <figure className="overflow-hidden rounded-sm border border-line">
            <img
              src={asset(shared.workshops.image)}
              alt={w.alt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover opacity-90 transition duration-700 hover:scale-105 hover:opacity-100"
            />
          </figure>
        </Reveal>
      </div>
    </Section>
  )
}
