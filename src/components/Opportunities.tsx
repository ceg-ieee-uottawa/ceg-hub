import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import CircuitField from './CircuitField'
import Reveal from './Reveal'
import Section from './Section'

// Other people's teams, clubs and competitions. One card, one picture, one
// link out, and nothing that goes stale when they change a date or a room.
export default function Opportunities() {
  const { copy } = useLang()
  const o = copy.opportunities

  return (
    <Section id="opportunities">
      <div className="shell grid gap-4 sm:grid-cols-2">
        {shared.opportunities.map((item, i) => {
          const words = o.cards[item.id]
          const Tag = item.href ? 'a' : 'div'
          return (
            <Reveal key={item.id} delay={i * 90}>
              <Tag
                {...(item.href ? { href: item.href, target: '_blank', rel: 'noreferrer' } : {})}
                className="card-lift group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-surface"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-bg">
                  {item.image ? (
                    <img
                      src={asset(item.image)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <>
                      <CircuitField className="opacity-70" />
                      <div className="bloom absolute -right-16 -top-16 h-64 w-64 opacity-80" />
                    </>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                </div>
                <div className="p-7">
                  <p className="eyebrow">{words.meta}</p>
                  <h3 className="mt-3 font-display text-2xl tracking-wide">
                    {words.title}
                    {item.href && (
                      <span className="ml-3 inline-block text-brand transition-transform group-hover:translate-x-1">
                        &rarr;
                      </span>
                    )}
                  </h3>
                  <p className="mt-3 text-sm text-muted">{words.line}</p>
                </div>
              </Tag>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
