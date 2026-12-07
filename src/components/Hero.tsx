import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import CircuitField from './CircuitField'

export default function Hero() {
  const { copy } = useLang()

  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* photo, then the scrims that let the type sit on top of it */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-45"
        style={{ backgroundImage: `url(${asset(shared.hero.image)})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/90 via-bg/80 to-bg" />

      {/* the board, and the bloom in the top right corner. the mask opens a
          hole over the left of the frame, where the title is, so no trace runs
          behind the biggest words on the site. */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          maskImage: 'radial-gradient(70% 60% at 22% 52%, transparent 40%, black 85%)',
          WebkitMaskImage: 'radial-gradient(70% 60% at 22% 52%, transparent 40%, black 85%)',
        }}
      >
        <CircuitField />
      </div>
      <div className="bloom absolute -right-40 -top-40 h-[42rem] w-[42rem] opacity-90" />
      <div className="dot-grid absolute bottom-24 left-0 h-40 w-40 opacity-25" />

      <div className="shell relative z-10 w-full">
        <p className="eyebrow mb-5">{copy.hero.eyebrow}</p>

        <h1 className="font-display text-[clamp(3rem,13vw,10rem)] font-bold leading-[0.84] tracking-tight">
          <span className="block font-light">{copy.hero.titleTop}</span>
          <span className="block">{copy.hero.titleBottom}</span>
        </h1>

        <div className="title-rule mt-7" />

        <p className="mt-7 max-w-sm text-balance text-lg text-muted">{copy.hero.line}</p>

        <a
          href="#join"
          className="mt-9 inline-block rounded-sm bg-brand px-9 py-4 font-display text-sm uppercase tracking-[0.2em] text-ink transition-transform hover:scale-[1.04]"
        >
          {copy.hero.cta}
        </a>
      </div>

      <span className="absolute inset-x-0 bottom-8 mx-auto h-10 w-px animate-pulse bg-gradient-to-b from-transparent to-brand" />
    </section>
  )
}
