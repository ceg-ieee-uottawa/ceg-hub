import { useRef, useState } from 'react'
import { site } from '../content/site'
import Reveal from './Reveal'

// Browsers only autoplay a video that is muted, so it starts muted and the
// button turns the sound on. One click, and it is the viewer's click.
export default function IndustryDay() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  const toggleSound = () => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    if (!v.muted) void v.play()
    setMuted(v.muted)
  }

  const { industryDay: d } = site

  return (
    <section className="shell py-28 md:py-40">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-line">
          <video
            ref={videoRef}
            className="aspect-video w-full object-cover"
            src={d.video}
            poster={d.poster}
            autoPlay
            muted
            loop
            playsInline
          />

          {/* type sits on the video, so it needs its own scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/20 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 md:p-10">
            <div>
              <h2 className="text-4xl font-black md:text-6xl">{d.title}</h2>
              <p className="mt-2 text-muted">{d.line}</p>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? 'Turn the sound on' : 'Turn the sound off'}
              className="shrink-0 rounded-full border border-line bg-bg/70 px-5 py-3 text-sm backdrop-blur transition-colors hover:border-brand hover:text-brand"
            >
              {muted ? 'Sound on' : 'Sound off'}
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
