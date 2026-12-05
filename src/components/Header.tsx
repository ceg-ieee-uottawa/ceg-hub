import { useEffect, useState } from 'react'
import { site, nav } from '../content/site'
import { asset } from '../lib/asset'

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
        stuck ? 'border-b border-line bg-bg/85 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between gap-6">
        {/* the lockup from the posters: chip mark, then the name in small caps */}
        <a href="#top" className="flex items-center gap-3">
          <img src={asset("/brand/logo.png")} alt="" className="h-9 w-9 rounded-md object-contain" />
          <span className="hidden font-display text-[0.7rem] uppercase leading-tight tracking-[0.22em] text-ink sm:block">
            {site.shortName}
            <span className="block text-[0.55rem] tracking-[0.2em] text-muted">
              {site.society} &middot; {site.university}
            </span>
          </span>
        </a>

        <nav className="flex items-center gap-7">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hidden font-display text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-ink md:block"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#join"
            className="rounded-sm bg-brand px-5 py-2 font-display text-xs uppercase tracking-[0.18em] text-ink transition-transform hover:scale-[1.05]"
          >
            {site.join.cta}
          </a>
        </nav>
      </div>
    </header>
  )
}
