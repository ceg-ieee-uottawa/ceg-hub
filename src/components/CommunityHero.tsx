import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Reveal from './Reveal'

// The top of the community page. The picture fills the frame and the words
// sit on it, because the picture is the first thing that answers the title.
export default function CommunityHero() {
  const { copy } = useLang()
  const h = copy.communityHero

  return (
    <header className="relative flex min-h-[78svh] items-end overflow-hidden">
      <img
        src={asset(shared.communityHero.image)}
        alt={h.alt}
        className="absolute inset-0 h-full w-full object-cover opacity-75"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/75 to-bg/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/45 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg to-transparent" />

      <div className="shell relative z-10 w-full pb-16 pt-40 md:pb-24">
        <Reveal>
          <p className="eyebrow mb-5">{h.eyebrow}</p>
          <h1 className="max-w-4xl font-display text-[clamp(2.1rem,5.8vw,4.5rem)] font-semibold leading-[1.02]">
            {h.title}
          </h1>
          <div className="title-rule mt-6" />
          <p className="mt-6 max-w-xl text-balance text-lg text-muted">{h.line}</p>
        </Reveal>
      </div>
    </header>
  )
}
