import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import CircuitField from './CircuitField'
import Reveal from './Reveal'

// The top of the community page. The words take the left of the frame and the
// picture stands in a panel on the right, lit and whole, rather than being
// washed out under the type.
export default function CommunityHero() {
  const { copy } = useLang()
  const h = copy.communityHero

  return (
    <header className="relative overflow-hidden border-b border-line">
      <div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          maskImage: 'radial-gradient(70% 65% at 20% 55%, transparent 35%, black 85%)',
          WebkitMaskImage: 'radial-gradient(70% 65% at 20% 55%, transparent 35%, black 85%)',
        }}
      >
        <CircuitField />
      </div>
      <div className="bloom absolute -right-40 -top-52 h-[40rem] w-[40rem] opacity-80" />
      <div className="dot-grid absolute bottom-10 left-0 h-36 w-36 opacity-20" />

      <div className="shell relative z-10 grid items-center gap-12 pb-20 pt-32 md:grid-cols-[1.05fr_1fr] md:pb-28 md:pt-40">
        <Reveal>
          <div>
            <p className="eyebrow mb-5">{h.eyebrow}</p>
            <h1 className="font-display text-[clamp(2.1rem,5.8vw,4.5rem)] font-semibold leading-[1.02]">
              {h.title}
            </h1>
            <div className="title-rule mt-6" />
            <p className="mt-6 max-w-lg text-balance text-lg text-muted">{h.line}</p>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 translate-x-5 translate-y-5 rounded-sm border border-brand/40"
            />
            <figure className="relative overflow-hidden rounded-sm border border-line">
              <img
                src={asset(shared.communityHero.image)}
                alt={h.alt}
                className="aspect-[4/3] w-full object-cover"
              />
            </figure>
          </div>
        </Reveal>
      </div>
    </header>
  )
}
