import { shared } from '../content'
import { useLang } from '../lib/lang'
import Reveal from './Reveal'
import Section from './Section'
import SectionTitle from './SectionTitle'

// An entry with no href is a draft: it shows what we mean to write without
// pretending to be a link. Give it an address and a date in shared.ts and it
// becomes a real one.
export default function Articles() {
  const { copy } = useLang()
  const a = copy.articles

  return (
    <Section id="articles" band>
      <div className="shell">
      <SectionTitle eyebrow={a.eyebrow} title={a.title} mark={a.mark} />

      <ul className="mt-12 divide-y divide-line border-y border-line">
        {shared.articles.map((item, i) => {
          const words = a.cards[item.id]
          const Tag = item.href ? 'a' : 'div'
          return (
            <Reveal key={item.id} delay={i * 80}>
              <li>
                <Tag
                  {...(item.href ? { href: item.href } : {})}
                  className={`group flex flex-wrap items-baseline gap-x-8 gap-y-2 py-7 ${
                    item.href ? 'transition-colors hover:text-brand' : 'opacity-55'
                  }`}
                >
                  <span className="w-24 shrink-0 font-display text-xs uppercase tracking-[0.18em] text-brand">
                    {item.date || a.draftLabel}
                  </span>
                  <span className="flex-1">
                    <span className="block font-display text-xl uppercase tracking-wide md:text-2xl">
                      {words.title}
                    </span>
                    <span className="mt-2 block max-w-xl text-sm text-muted">{words.line}</span>
                  </span>
                  {item.href && (
                    <span className="text-muted transition-transform group-hover:translate-x-1">
                      &rarr;
                    </span>
                  )}
                </Tag>
              </li>
            </Reveal>
          )
        })}
      </ul>
      </div>
    </Section>
  )
}
