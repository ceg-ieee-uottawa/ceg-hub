import { shared } from '../content'
import { useLang } from '../lib/lang'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

// Other people's clubs, teams and competitions. One card, one link out, and
// nothing that goes stale when they change a date or an executive.
export default function Community() {
  const { copy } = useLang()
  const c = copy.community

  return (
    <section id="elsewhere" className="shell py-24 md:py-36">
      <SectionTitle eyebrow={c.eyebrow} title={c.title} line={c.line} />

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {shared.community.map((item, i) => {
          const words = c.cards[item.id]
          const Tag = item.href ? 'a' : 'div'
          return (
            <Reveal key={item.id} delay={i * 90}>
              <Tag
                {...(item.href ? { href: item.href, target: '_blank', rel: 'noreferrer' } : {})}
                className="card-lift group flex h-full flex-col rounded-sm border border-line bg-surface p-7"
              >
                <p className="eyebrow">{words.meta}</p>
                <h3 className="mt-4 font-display text-2xl tracking-wide">
                  {words.title}
                  {item.href && (
                    <span className="ml-3 inline-block text-brand transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  )}
                </h3>
                <p className="mt-3 text-sm text-muted">{words.line}</p>
              </Tag>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
