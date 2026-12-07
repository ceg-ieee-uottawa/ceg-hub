import { shared } from '../content'
import { useLang } from '../lib/lang'
import Reveal from './Reveal'
import Section from './Section'
import { asset } from '../lib/asset'

// three cards, picture first, six words of text. this is the atmosphere section.
export default function Pillars() {
  const { copy } = useLang()

  return (
    <Section id="what-we-run">
      <div className="shell">
      <div className="grid gap-5 md:grid-cols-3">
        {shared.pillars.map((p, i) => {
          const words = copy.pillars[p.id]
          const Tag = p.href ? 'a' : 'div'
          const external = p.href?.startsWith('http')
          return (
            <Reveal key={p.id} delay={i * 110}>
              <Tag
                {...(p.href ? { href: p.href } : {})}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="card-lift group block overflow-hidden rounded-sm border border-line bg-surface"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={asset(p.image)}
                    alt=""
                    className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold tracking-wide">
                    {words.title}
                  </h3>
                  <div className="title-rule mt-3 h-[2px] w-10 opacity-80" />
                  <p className="mt-3 text-sm text-muted">{words.line}</p>
                </div>
              </Tag>
            </Reveal>
          )
        })}
      </div>
      </div>
    </Section>
  )
}
