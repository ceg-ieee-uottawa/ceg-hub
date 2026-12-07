// The shape of the content files. Editors get autocomplete from this, and a
// typo in a field name fails the build instead of showing an empty page.
//
// Content is split in two on purpose:
//
//   shared.ts  addresses, image paths, years. One copy, every language.
//   en.ts      the English words.
//   fr.ts      the French words.
//
// A translator opens en.ts and fr.ts and never meets a URL, so a translation
// cannot break a link. Anything that is the same in both languages belongs in
// shared.ts.

// ---------- shared: the things that are not words ----------

export type PillarRef = {
  id: string
  image: string
  href?: string // set it and the card becomes a link
}

export type PhotoRef = {
  id: string
  src: string
}

export type Edition = { year: string; href: string }

export type LinkCard = {
  id: string
  href: string // empty renders the card without a link
}

export type ArticleRef = {
  id: string
  href: string // empty marks it as a draft and greys the card out
  date: string // yyyy-mm-dd, or empty while it is a draft
}

export type Shared = {
  links: { instagram: string; linkedin: string; luma: string }
  hero: { image: string }
  pillars: PillarRef[]
  conference: {
    upcoming: { year: string; href: string }
    past: Edition[]
  }
  industryDay: { photos: PhotoRef[] }
  gallery: PhotoRef[]
  community: LinkCard[]
  articles: ArticleRef[]
}

// ---------- copy: one of these per language ----------

export type PillarCopy = { title: string; line: string }

export type Copy = {
  // the language's own name, for the switch in the header
  langLabel: string
  // what goes in <html lang="..."> and the tab title
  htmlLang: string
  documentTitle: string
  documentDescription: string

  name: string
  shortName: string
  university: string
  society: string

  nav: { program: string; community: string; conference: string; events: string }

  hero: {
    titleTop: string
    titleBottom: string
    eyebrow: string
    line: string
    cta: string
  }

  // keyed by the pillar's id in shared.ts
  pillars: Record<string, PillarCopy>

  conference: {
    eyebrow: string
    title: string
    line: string
    // {year} is replaced with shared.conference.upcoming.year
    applyCta: string
    pastLabel: string
  }

  industryDay: {
    eyebrow: string
    title: string
    line: string
    alts: Record<string, string>
  }

  // the course sequence, drawn from courses.ts
  program: {
    eyebrow: string
    title: string
    line: string
    hint: string
    termNames: { fall: string; winter: string }
    yearLabel: string // {n} is the year number
    creditsLabel: string // {n} is the credit count
    needsLabel: string
    opensLabel: string
    clearLabel: string
    streams: Record<string, string>
    // official course names are English in the calendar. Add an entry here to
    // override one in this language; anything missing falls back to English.
    courseTitles?: Record<string, string>
  }

  // other people's clubs, teams and competitions. one card, one link out.
  community: {
    eyebrow: string
    title: string
    line: string
    cards: Record<string, { title: string; line: string; meta: string }>
  }

  // the companies around Ottawa, by what they build. no logos, no links.
  industryHere: {
    eyebrow: string
    title: string
    line: string
    groups: { title: string; names: string }[]
  }

  articles: {
    eyebrow: string
    title: string
    line: string
    draftLabel: string
    cards: Record<string, { title: string; line: string }>
  }

  // alts are keyed by the photo's id in shared.ts. they are read aloud by
  // screen readers, so say what is in the picture.
  gallery: { title: string; alts: Record<string, string> }

  events: { eyebrow: string; title: string; empty: string; subscribe: string }

  join: {
    title: string
    line: string
    cta: string
    headerCta: string
  }
}
