// The shape of site.ts. Editors get autocomplete from this, and a typo in a
// field name fails the build instead of showing an empty page.

export type Pillar = {
  id: string
  title: string
  line: string
  image: string
  href?: string // set it and the card becomes a link
}

export type Photo = { src: string; alt: string }

export type Edition = { year: string; href: string }

export type Site = {
  name: string
  shortName: string
  university: string
  society: string
  links: { instagram: string; linkedin: string; luma: string; email: string }
  hero: {
    titleTop: string
    titleBottom: string
    eyebrow: string
    line: string
    cta: string
    image: string
  }
  pillars: Pillar[]
  conference: {
    eyebrow: string
    title: string
    line: string
    upcoming: { year: string; cta: string; href: string }
    pastLabel: string
    past: Edition[]
  }
  industryDay: { eyebrow: string; title: string; line: string; video: string; poster: string }
  gallery: { title: string; photos: Photo[] }
  events: { eyebrow: string; title: string; empty: string; subscribe: string }
  join: { title: string; line: string; cta: string }
}

export type NavItem = { label: string; href: string }
