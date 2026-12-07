import { useEffect, useState } from 'react'
import type { AnchorHTMLAttributes } from 'react'

// A hash router. GitHub Pages serves one file, so a real path would 404 the
// moment somebody reloaded or shared a link. Routes read as #/community.
//
// A hash that does not start with a slash is an ordinary anchor inside the
// page, like #conference. Those leave the route alone, which is what keeps
// jump links working next to routing in the same bar.

export const hrefFor = (to: string) => `#${to}`

const isRoute = (hash: string) => hash.startsWith('#/')

const read = () => (isRoute(window.location.hash) ? window.location.hash.slice(1) : '/')

export function useRoute() {
  const [route, setRoute] = useState(read)

  useEffect(() => {
    const onHash = () => {
      if (!isRoute(window.location.hash)) return // an anchor, not a page
      setRoute(read())
      window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return route
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }

export function Link({ to, ...rest }: LinkProps) {
  return <a href={hrefFor(to)} {...rest} />
}
