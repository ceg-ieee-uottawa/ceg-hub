import { shared } from '../content'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'

// The building, wide and low, fading into the footer. It closes the page
// without asking for anything, so it carries no words.
export default function Campus() {
  const { copy } = useLang()

  return (
    <div className="relative h-56 overflow-hidden md:h-72">
      <img
        src={asset(shared.campus.image)}
        alt={copy.campusAlt}
        loading="lazy"
        className="h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/35 to-bg/70" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg to-transparent" />
    </div>
  )
}
