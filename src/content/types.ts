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

export type PhotoRef = { id: string; src: string }

export type CardRef = {
  id: string
  image?: string // no picture draws the board instead
  href?: string // empty renders the card without a link
}

export type Edition = { year: string; href: string }

export type ArticleRef = {
  id: string
  href: string // empty marks it a draft and greys the card out
  date: string // yyyy-mm-dd, or empty while it is a draft
}

export type Person = {
  id: string
  photo: string
  href: string
}

export type Shared = {
  links: { instagram: string; linkedin: string; luma: string }
  hero: { image: string }
  doors: { id: string; to: string; image: string }[]
  workshops: { image: string }
  communityHero: { video: string; poster: string }
  campus: { image: string }
  opportunitiesHero: { video: string; poster: string }
  degreeHero: { video: string; poster: string }
  riscv: { poster: string; site: string; luma: string; linkedin: string }
  faculty: Person[]
  conference: {
    upcoming: { year: string; href: string }
    past: Edition[]
    photos: PhotoRef[]
  }
  industryDay: { photos: PhotoRef[] }
  team: PhotoRef[]
  gallery: PhotoRef[]
  opportunities: CardRef[]
  built: {
    id: string
    image: string
    companies: { name: string; href: string }[]
  }[]
  articles: ArticleRef[]
}

// ---------- copy: one of these per language ----------

type Titled = { title: string; line: string }

export type Copy = {
  langLabel: string
  htmlLang: string
  documentTitle: string
  documentDescription: string

  name: string
  shortName: string
  university: string
  society: string

  // the three pages, named once and used in the header, the doors and the tabs
  pages: Record<string, { nav: string; card?: string; title: string; mark?: string; sub?: string; line: string }>

  hero: {
    titleTop: string
    titleBottom: string
    eyebrow: string
    line: string
    cta: string
  }

  doorsLabel: string
  menuLabel: string
  soundLabel: { on: string; off: string }
  campusAlt: string

  communityHero: { eyebrow: string; title: string; mark: string; line: string; alt: string }

  workshops: {
    eyebrow: string
    title: string
    line: string
    alt: string
    // what a term of workshops actually covers, shown as a row of tags
    tags: string[]
  }

  riscv: {
    eyebrow: string
    title: string
    line: string
    alt: string
    site: string
    luma: string
    linkedin: string
  }

  faculty: {
    eyebrow: string
    title: string
    line: string
    waiting: string
    people: Record<string, { name: string; role: string; line: string }>
  }

  conference: {
    eyebrow: string
    title: string
    line: string
    applyCta: string
    pastLabel: string
    alts: Record<string, string>
  }

  industryDay: {
    eyebrow: string
    title: string
    line: string
    alts: Record<string, string>
  }

  team: {
    eyebrow: string
    title: string
    line: string
    alts: Record<string, string>
  }

  gallery: { title: string; alts: Record<string, string> }

  opportunities: {
    eyebrow: string
    title: string
    line: string
    cards: Record<string, { title: string; line: string; meta: string }>
  }

  built: {
    eyebrow: string
    title: string
    line: string
    // keyed by the entry's id in shared.built
    groups: Record<string, { title: string; alt: string }>
  }

  degree: {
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

  articles: {
    eyebrow: string
    title: string
    // the word inside `title` that is set in red
    mark: string
    draftLabel: string
    cards: Record<string, Titled>
  }

  events: { eyebrow: string; title: string; empty: string; subscribe: string }

  carousel: { prev: string; next: string; dot: string }

  join: { title: string; line: string; cta: string; headerCta: string }
}
