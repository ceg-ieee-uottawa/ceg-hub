import type { Shared } from './types'

// Addresses, image paths and years. The same in every language, so a
// translation can never break a link.

export const shared: Shared = {
  links: {
    instagram: 'https://www.instagram.com/cegsc.ieee.uottawa/',
    linkedin: 'https://www.linkedin.com/in/cegsc-ieee-uottawa-25879139b/',
    luma: 'https://luma.com/user/cegsc',
  },

  hero: { image: '/brand/hero.jpg' },

  // the three doors on the front page, in the order of the header
  doors: [
    { id: 'community', to: '/community', image: '/doors/community.jpg' },
    { id: 'opportunities', to: '/opportunities', image: '/doors/opportunities.jpg' },
    { id: 'degree', to: '/degree', image: '/doors/degree.jpg' },
  ],

  // what we run. the id ties this entry to its words in en.ts and fr.ts.
  pillars: [
    { id: 'workshops', image: '/gallery/verilog.jpg' },
    { id: 'conference', image: '/gallery/conference.jpg', href: '#conference' },
    { id: 'industry', image: '/gallery/industry.jpg', href: '#industry-day' },
  ],

  // `upcoming.href` is this year's Luma. Leave it empty and the button falls
  // back to the calendar. When an edition is over, move it into `past` with
  // the address of the site that was built for it.
  conference: {
    upcoming: { year: '2027', href: '' },
    past: [{ year: '2026', href: 'https://www.cec-uottawa.ca/' }],
    photos: [
      { id: 'balloons', src: '/conference/01.jpg' },
      { id: 'failure', src: '/conference/02.jpg' },
      { id: 'tables', src: '/conference/03.jpg' },
      { id: 'seats', src: '/conference/04.jpg' },
    ],
  },

  industryDay: {
    photos: [
      { id: 'drone', src: '/industry-day/01.jpg' },
      { id: 'mural', src: '/industry-day/02.jpg' },
      { id: 'banner', src: '/industry-day/03.jpg' },
      { id: 'demo', src: '/industry-day/04.jpg' },
      { id: 'room', src: '/industry-day/05.jpg' },
      { id: 'rover', src: '/industry-day/06.jpg' },
    ],
  },

  team: { photo: '/team/team.jpg' },

  // landscape pictures only: the strip crops to one shape and a portrait
  // photo loses its head.
  gallery: [
    { id: 'cec-room', src: '/gallery/01.jpg' },
    { id: 'cec-talk', src: '/gallery/02.jpg' },
    { id: 'cec-floor', src: '/gallery/03.jpg' },
    { id: 'industry-booths', src: '/gallery/04.jpg' },
    { id: 'industry-talk', src: '/gallery/05.jpg' },
    { id: 'community', src: '/gallery/06.jpg' },
  ],

  // Other people run all of these, so we link and stop. Nothing here needs
  // touching when they change a date, a room or an executive.
  // uODD has no public address we could confirm. Paste one in and the card
  // becomes a link; until then it is a card that still says the club exists.
  opportunities: [
    {
      id: 'teams',
      image: '/opportunities/teams.jpg',
      href: 'https://www.uottawa.ca/faculty-engineering/student-hub/competitive-teams',
    },
    { id: 'uodd', image: '/opportunities/uodd.jpg', href: '' },
    { id: 'riscv', image: '/opportunities/riscv.jpg', href: 'https://riscvottawa.ca/' },
    { id: 'fpga', image: '/opportunities/fpga.jpg', href: 'https://uottahack.ca/' },
  ],

  built: [
    { id: 'wafer', src: '/built/01.jpg' },
    { id: 'rack', src: '/built/02.jpg' },
    { id: 'bench', src: '/built/03.jpg' },
  ],

  // Give one an href and a date and it stops being a draft.
  articles: [
    { id: 'why-verilog', href: '', date: '' },
    { id: 'what-ceg-is', href: '', date: '' },
    { id: 'first-fpga', href: '', date: '' },
  ],
}
