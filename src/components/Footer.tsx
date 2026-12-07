import { shared } from '../content'
import { useLang } from '../lib/lang'

export default function Footer() {
  const { copy } = useLang()

  return (
    <footer className="border-t border-line py-10">
      <div className="shell flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <span className="text-center sm:text-left">
          {copy.society} {copy.name} &middot; {copy.university}
        </span>
        <a
          href={shared.links.instagram}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-brand"
        >
          @cegsc.ieee.uottawa
        </a>
      </div>
    </footer>
  )
}
