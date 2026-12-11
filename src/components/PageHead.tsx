import type { ReactNode } from 'react'
import CircuitField from './CircuitField'
import Reveal from './Reveal'

// The block at the top of a page: the page's own title, big, over the board
// and the bloom. `media` takes the right of the frame when a page has
// something to show there.
export default function PageHead({
  title,
  sub,
  line,
  media,
}: {
  title: ReactNode
  sub?: string
  line: string
  media?: ReactNode
}) {
  return (
    <header
      className={`relative flex items-center overflow-hidden border-b border-line ${
        media ? 'min-h-svh py-20' : 'pt-20'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-0 ${media ? 'opacity-60' : 'opacity-25'}`}
        style={{
          maskImage: 'radial-gradient(75% 70% at 18% 55%, transparent 30%, black 80%)',
          WebkitMaskImage: 'radial-gradient(75% 70% at 18% 55%, transparent 30%, black 80%)',
        }}
      >
        <CircuitField />
      </div>
      <div className="bloom absolute -right-32 -top-48 h-[34rem] w-[34rem] opacity-70" />
      <div className="dot-grid absolute bottom-6 left-0 h-32 w-32 opacity-20" />

      <div
        className={`shell relative z-10 w-full ${
          media
            ? 'grid items-center gap-12 md:grid-cols-[1.15fr_1fr]'
            : 'py-14 md:py-20'
        }`}
      >
        <Reveal>
          <div>
            <h1 className="max-w-4xl font-display text-[clamp(2.1rem,5.5vw,4.25rem)] font-semibold leading-[1.02]">
              {title}
            </h1>
            {sub && (
              <p className="mt-4 font-display text-xl tracking-[0.12em] text-muted md:text-2xl">
                {sub}
              </p>
            )}
            <div className="title-rule mt-8" />
            <p className="mt-7 max-w-xl text-balance text-lg text-muted">{line}</p>
          </div>
        </Reveal>

        {media && <Reveal delay={140}>{media}</Reveal>}
      </div>
    </header>
  )
}
