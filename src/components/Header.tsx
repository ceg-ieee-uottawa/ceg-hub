import { useEffect, useState } from 'react'
import { shared } from '../content'
import { useLang } from '../lib/lang'
import { Link, useRoute } from '../lib/router'
import { asset } from '../lib/asset'

export default function Header() {
  const { copy, lang, setLang } = useLang()
  const route = useRoute()

  // transparent over the hero, solid once we are past it
  const [stuck, setStuck] = useState(false)
  // the phone has no room for the three links, so they fold into a panel
  const [open, setOpen] = useState(false)

  // a tap on a link changes the route, which is when the panel should go
  useEffect(() => setOpen(false), [route])

  // nothing behind the panel scrolls while it is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        stuck || route !== '/' ? 'border-b border-line bg-bg/85 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        {/* the lockup from the posters: chip mark, then the name in small caps */}
        <Link to="/" className="flex items-center gap-3">
          <img src={asset('/brand/logo.png')} alt="" className="h-9 w-9 rounded-md object-contain" />
          <span className="hidden font-display text-[0.7rem] uppercase leading-tight tracking-[0.22em] text-ink sm:block">
            {copy.shortName}
            <span className="block text-[0.55rem] tracking-[0.2em] text-muted">
              {copy.society} &middot; {copy.university}
            </span>
          </span>
        </Link>

        <nav className="flex items-center gap-4 md:gap-7">
          {shared.doors.map((door) => (
            <Link
              key={door.to}
              to={door.to}
              className={`hidden font-display text-xs uppercase tracking-[0.18em] transition-colors md:block ${
                route === door.to ? 'text-brand' : 'text-muted hover:text-ink'
              }`}
            >
              {copy.pages[door.id].nav}
            </Link>
          ))}

          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
            aria-label={lang === 'en' ? 'Passer au français' : 'Switch to English'}
            className="rounded-sm border border-line px-2.5 py-1 font-display text-[0.65rem] uppercase tracking-[0.14em] text-muted transition-colors hover:border-brand hover:text-brand"
          >
            {lang === 'en' ? 'FR' : 'EN'}
          </button>

          <a
            href={shared.links.instagram}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm bg-brand px-4 py-2 font-display text-xs uppercase tracking-[0.14em] text-ink transition-transform hover:scale-[1.05] sm:px-5"
          >
            <span className="hidden md:inline">{copy.join.headerCta}</span>
            <span className="md:hidden">{copy.join.cta}</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((was) => !was)}
            aria-label={copy.menuLabel}
            aria-expanded={open}
            className="-mr-2 flex h-10 w-10 items-center justify-center md:hidden"
          >
            <span className="relative block h-4 w-6">
              <span
                className={`absolute inset-x-0 block h-0.5 bg-ink transition-transform duration-200 ${
                  open ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute inset-x-0 top-1.5 block h-0.5 bg-ink transition-opacity duration-200 ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute inset-x-0 block h-0.5 bg-ink transition-transform duration-200 ${
                  open ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </nav>
      </div>

      {/* the panel, under the bar, as tall as what is in it */}
      <div
        className={`overflow-hidden border-t border-line bg-bg/95 backdrop-blur transition-[max-height] duration-300 md:hidden ${
          open ? 'max-h-80' : 'max-h-0 border-t-0'
        }`}
      >
        <nav className="shell flex flex-col py-2">
          {shared.doors.map((door) => (
            <Link
              key={door.to}
              to={door.to}
              className={`border-b border-line py-4 font-display text-sm uppercase tracking-[0.18em] last:border-b-0 ${
                route === door.to ? 'text-brand' : 'text-ink'
              }`}
            >
              {copy.pages[door.id].nav}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
