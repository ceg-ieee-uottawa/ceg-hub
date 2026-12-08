import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'
import Split from './Split'

// Workshops run several times a term, so there is no date here to go stale.
export default function Workshops() {
  const { copy } = useLang()
  const w = copy.workshops

  return (
    <Split
      id="workshops"
      flip
      index="03 / 04"
      eyebrow={w.eyebrow}
      title={w.title}
      line={w.line}
      media={
        <figure className="overflow-hidden rounded-sm border border-line">
          <img
            src={asset(shared.workshops.image)}
            alt={w.alt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover opacity-90 transition duration-700 hover:scale-105 hover:opacity-100"
          />
        </figure>
      }
    />
  )
}
