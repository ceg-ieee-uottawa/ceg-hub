import { useEffect, useState } from 'react'
import { site, nav } from '../content/site'

export default function Header() {
  // transparent over the hero, solid once we are past it
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        stuck ? 'bg-bg/80 backdrop-blur border-b border-line/70' : 'bg-transparent'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-3">
          <img src="/brand/logo.png" alt={site.name} className="h-8 w-8 rounded-md object-contain" />
          <span className="hidden font-mono text-xs uppercase tracking-[0.18em] text-muted sm:block">
            {site.shortName}
          </span>
        </a>

        <nav className="flex items-center gap-6">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden text-sm text-muted transition-colors hover:text-ink sm:block"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#join"
            className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-bg transition-transform hover:scale-[1.04]"
          >
            {site.join.cta}
          </a>
        </nav>
      </div>
    </header>
  )
}
