import { shared } from '../content'
import { useLang } from '../lib/lang'
import CircuitField from './CircuitField'
import Clip from './Clip'
import Reveal from './Reveal'
import marked from './Marked'

// The top of the community page: the question on the left, somebody building
// something on the right.
export default function CommunityHero() {
  const { copy } = useLang()
  const h = copy.communityHero

  return (
    <header className="relative flex min-h-svh items-center overflow-hidden border-b border-line pt-20">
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

      <div className="shell relative z-10 grid w-full items-center gap-12 py-10 md:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <div>
            <p className="eyebrow mb-5">{h.eyebrow}</p>
            <h1 className="whitespace-pre-line font-display text-[clamp(1.8rem,4.35vw,3.9rem)] font-semibold leading-[1.02]">
              {marked(h.title, h.mark)}
            </h1>
            <div className="title-rule mt-6" />
            <p className="mt-6 max-w-lg text-balance text-lg text-muted">{h.line}</p>
          </div>
        </Reveal>

        <Reveal delay={140}>
          <Clip src={shared.communityHero.video} poster={shared.communityHero.poster} />
        </Reveal>
      </div>
    </header>
  )
}
