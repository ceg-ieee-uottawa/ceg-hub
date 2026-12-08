import type { ReactNode } from 'react'
import Reveal from './Reveal'
import Section from './Section'

// A section in two columns, the words on one side and the picture on the
// other, with one column dropped lower than the other so the page zigzags
// down instead of stacking into even rows. `flip` puts the words first.
//
// The picture carries an offset red outline behind it, the way the posters
// do. It is decoration, so it is hidden from screen readers.
export default function Split({
  id,
  band,
  flip = false,
  eyebrow,
  title,
  line,
  media,
  below,
  index,
}: {
  id?: string
  band?: boolean
  flip?: boolean
  eyebrow: string
  title: string
  line: string
  media: ReactNode
  below?: ReactNode
  index?: string
}) {
  const words = (
    <Reveal delay={flip ? 0 : 120}>
      <div>
        <p className="flex items-baseline gap-4 eyebrow">
          {index && <span className="text-muted">{index}</span>}
          {eyebrow}
        </p>
        <h2 className="mt-4 font-display text-[clamp(1.9rem,5vw,3.6rem)] font-semibold leading-[1.02]">
          {title}
        </h2>
        <div className="title-rule mt-5" />
        <p className="mt-5 max-w-md text-muted">{line}</p>
        {below}
      </div>
    </Reveal>
  )

  // on a phone the picture always comes first, whichever side it takes on a
  // wide screen
  const picture = (
    <Reveal delay={flip ? 120 : 0} className="order-first md:order-none">
      <div className={`relative ${flip ? 'md:mt-10' : 'md:mb-10'}`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden translate-x-4 translate-y-4 rounded-sm border border-brand/35 md:block"
        />
        <div className="relative">{media}</div>
      </div>
    </Reveal>
  )

  return (
    <Section id={id} band={band} tight>
      <div className="shell grid gap-10 border-t border-line pt-12 md:grid-cols-2 md:items-center">
        {flip ? words : picture}
        {flip ? picture : words}
      </div>
    </Section>
  )
}
