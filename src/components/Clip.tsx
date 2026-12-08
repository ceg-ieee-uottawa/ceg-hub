import { asset } from '../lib/asset'

// A short clip with no sound, looping. It is atmosphere, so it carries the
// poster frame for anybody whose browser will not autoplay it, and the offset
// red outline the posters use.
export default function Clip({ src, poster }: { src: string; poster: string }) {
  return (
    <div className="relative mx-auto w-fit max-w-full">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-5 translate-y-5 rounded-sm border border-brand/40"
      />
      <figure className="relative overflow-hidden rounded-sm border border-line bg-surface">
        <video
          src={asset(src)}
          poster={asset(poster)}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="mx-auto max-h-[72vh] w-auto max-w-full object-contain"
        />
      </figure>
    </div>
  )
}
