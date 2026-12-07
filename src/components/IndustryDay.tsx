import { useRef, useState } from 'react'
import { shared } from '../content'
import { useLang } from '../lib/lang'
import Reveal from './Reveal'
import { asset } from '../lib/asset'

// Browsers only autoplay a video that is muted, so it starts muted and the
// button turns the sound on. One click, and it is the viewer's click.
export default function IndustryDay() {
  const { copy } = useLang()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  const toggleSound = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    if (!v.muted) void v.play()
    setMuted(v.muted)
  }

  const d = copy.industryDay

  return (
    <section className="shell py-24 md:py-36">
      <Reveal>
        <div className="relative overflow-hidden rounded-sm border border-line">
          <video
            ref={videoRef}
            className="aspect-video w-full object-cover"
            src={asset(shared.industryDay.video)}
            poster={asset(shared.industryDay.poster)}
            autoPlay
            muted
            loop
            playsInline
          />

          {/* type sits on the video, so it needs its own scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-6 p-6 md:p-10">
            <div>
              <p className="eyebrow mb-3">{d.eyebrow}</p>
              <h2 className="font-display text-[clamp(2rem,7vw,5rem)] font-bold leading-none">
                {d.title}
              </h2>
              <p className="mt-4 max-w-md text-balance text-muted">{d.line}</p>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              className="shrink-0 rounded-sm border border-line bg-bg/70 px-6 py-3 font-display text-xs uppercase tracking-[0.18em] backdrop-blur transition-colors hover:border-brand hover:text-brand"
            >
              {muted ? d.soundOn : d.soundOff}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
