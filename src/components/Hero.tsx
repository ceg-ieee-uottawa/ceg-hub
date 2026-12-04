import { site } from '../content/site'

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* photo, then a gradient that lets the type sit on top of it */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${site.hero.image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/90 via-bg/75 to-bg" />
      <div className="absolute inset-0 grid-pattern opacity-[0.18]" />

      <div className="shell relative z-10 w-full">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-brand">
          {site.university}
        </p>

        <h1 className="text-[clamp(2.75rem,11vw,9rem)] font-black leading-[0.86] tracking-tight">
          <span className="block">{site.hero.titleTop}</span>
          <span className="block gradient-text">{site.hero.titleBottom}</span>
        </h1>

        <p className="mt-8 max-w-md text-balance text-lg text-muted">{site.hero.line}</p>

        <a
          href="#join"
          className="mt-10 inline-block rounded-full bg-brand px-8 py-4 font-semibold text-bg transition-transform hover:scale-[1.04]"
        >
          {site.hero.cta}
        </a>
      </div>

      {/* scroll cue */}
      <div className="absolute inset-x-0 bottom-8 flex justify-center">
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-transparent to-brand" />
      </div>
    </section>
  )
}
