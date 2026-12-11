import { useRef, useState } from 'react'
import { asset } from '../lib/asset'
import { useLang } from '../lib/lang'

// A short clip, looping. It is atmosphere, so it carries the poster frame for
// anybody whose browser will not autoplay it, and the offset red outline the
// posters use.
//
// `sound` adds a small speaker in the corner. The clip still starts silent,
// because a browser refuses to autoplay anything else, and a visitor who wants
// the talking turns it on.
export default function Clip({
  src,
  poster,
  sound = false,
}: {
  src: string
  poster: string
  sound?: boolean
}) {
  const { copy } = useLang()
  const video = useRef<HTMLVideoElement>(null)
  const [on, setOn] = useState(false)

  function toggle() {
    const el = video.current
    if (!el) return
    el.muted = on
    setOn(!on)
    if (!on) void el.play().catch(() => undefined)
  }

  return (
    <div className="relative mx-auto w-fit max-w-full">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden translate-x-5 translate-y-5 rounded-sm border border-brand/40 md:block"
      />
      <figure className="relative overflow-hidden rounded-sm border border-line bg-surface">
        <video
          ref={video}
          src={asset(src)}
          poster={asset(poster)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="mx-auto max-h-[52vh] w-auto max-w-full object-contain md:max-h-[72vh]"
        />
        {sound && (
          <button
            type="button"
            onClick={toggle}
            aria-label={on ? copy.soundLabel.off : copy.soundLabel.on}
            className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-sm border border-line bg-bg/60 text-muted backdrop-blur transition-colors hover:border-brand/60 hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9.5h3.2L12 5.5v13l-4.8-4H4z" />
              {on ? (
                <>
                  <path d="M15.8 9.2a4 4 0 0 1 0 5.6" />
                  <path d="M18.3 6.7a7.5 7.5 0 0 1 0 10.6" />
                </>
              ) : (
                <path d="M16 9.5l4.5 5M20.5 9.5L16 14.5" />
              )}
            </svg>
          </button>
        )}
      </figure>
    </div>
  )
}
