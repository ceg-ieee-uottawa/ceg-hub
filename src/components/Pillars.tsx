import { site } from '../content/site'
import Reveal from './Reveal'

// three cards, picture first, two words of text. this is the atmosphere section.
export default function Pillars() {
  return (
    <section id="community" className="shell py-28 md:py-40">
      <div className="grid gap-6 md:grid-cols-3">
        {site.pillars.map((p, i) => {
          const Tag = p.href ? 'a' : 'div'
          return (
            <Reveal key={p.id} delay={i * 110}>
              <Tag
                {...(p.href ? { href: p.href, target: '_blank', rel: 'noreferrer' } : {})}
                className="group block overflow-hidden rounded-2xl border border-line bg-surface transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.image}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted">{p.line}</p>
                </div>
              </Tag>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
