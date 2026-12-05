import { site } from '../content/site'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="shell flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <span className="text-center sm:text-left">
          {site.society} {site.name} &middot; {site.university}
        </span>
        <a href={`mailto:${site.links.email}`} className="transition-colors hover:text-brand">
          {site.links.email}
        </a>
      </div>
    </footer>
  )
}
