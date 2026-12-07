import { useEffect, useState } from 'react'
import { useLang } from '../lib/lang'
import { asset } from '../lib/asset'

export default function Header() {
  const { copy, lang, setLang } = useLang()

  // transparent over the hero, solid once we are past it
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // the anchors are structure, the labels are words. labels live in en.ts.
  const items = [
    { label: copy.nav.program, href: '#program' },
    { label: copy.nav.community, href: '#community' },
    { label: copy.nav.conference, href: '#conference' },
    { label: copy.nav.events, href: '#events' },
  ]

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        stuck ? 'border-b border-line bg-bg/85 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        {/* the lockup from the posters: chip mark, then the name in small caps */}
        <a href="#top" className="flex items-center gap-3">
          <img src={asset('/brand/logo.png')} alt="" className="h-9 w-9 rounded-md object-contain" />
          <span className="hidden font-display text-[0.7rem] uppercase leading-tight tracking-[0.22em] text-ink sm:block">
            {copy.shortName}
            <span className="block text-[0.55rem] tracking-[0.2em] text-muted">
              {copy.society} &middot; {copy.university}
            </span>
          </span>
        </a>

        <nav className="flex items-center gap-5 md:gap-7">
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden font-display text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink md:block"
            >
              {item.label}
            </a>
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
            href="#join"
            className="rounded-sm bg-brand px-4 py-2 font-display text-xs uppercase tracking-[0.14em] text-ink transition-transform hover:scale-[1.05] sm:px-5"
          >
            <span className="hidden md:inline">{copy.join.headerCta}</span>
            <span className="md:hidden">{copy.join.cta}</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
