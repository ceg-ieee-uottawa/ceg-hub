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

  // the picture at the top of the community page, and the one beside the
  // workshops block
  communityHero: { video: '/video/tinkering.mp4', poster: '/video/tinkering.jpg' },

  // the strip above the footer, and the clip beside the opportunities title
  campus: { image: '/brand/campus.jpg' },
  opportunitiesHero: { video: '/video/projects.mp4', poster: '/video/projects.jpg' },
  degreeHero: { video: '/video/display.mp4', poster: '/video/display.jpg' },
  workshops: { image: '/gallery/verilog.jpg' },

  // RISC-V Ottawa is ours, so it sits with the community and not with other
  // people's clubs.
  riscv: {
    poster: '/riscv/poster.jpg',
    site: 'https://riscvottawa.ca/',
    luma: 'https://luma.com/riscv-ottawa',
    linkedin: 'https://www.linkedin.com/company/riscv-ottawa/',
  },

  // Faculty photographs come from the uOttawa directory pages linked here.
  // More names are shortlisted in _claude/faculty-shortlist.md.
  faculty: [
    {
      id: 'bolic',
      photo: '/faculty/bolic.jpg',
      href: 'https://www.uottawa.ca/faculty-engineering/school-electrical-engineering-computer-science/directory/miodrag-bolic',
    },
    {
      id: 'abielmona',
      photo: '/faculty/abielmona.jpg',
      href: 'https://www.uottawa.ca/faculty-engineering/school-electrical-engineering-computer-science/directory/rami-abielmona',
    },
  ],

  // `upcoming.href` is this year's Luma. Leave it empty and the button falls
  // back to the calendar. When an edition is over, move it into `past` with
  // the address of the site that was built for it.
  conference: {
    upcoming: { year: '2027', href: '' },
    // the 2026 site is served from the chapter's own repository. cec-uottawa.ca
    // is rented and the lease runs out, so the address that outlives it is the
    // github one. for that to hold, the custom domain has to come off the
    // cec-webpage Pages settings, or this link redirects to a dead name.
    past: [{ year: '2026', href: 'https://ceg-ieee-uottawa.github.io/cec-webpage/' }],
    // the whole set from the last edition, in the order they sit in the
    // folder. add a file and a line and the carousel grows with it.
    photos: [
      { id: 'seats', src: '/conference/01.jpg' },
      { id: 'tables', src: '/conference/02.jpg' },
      { id: 'verifier', src: '/conference/03.jpg' },
      { id: 'speaker', src: '/conference/04.jpg' },
      { id: 'ml', src: '/conference/05.jpg' },
      { id: 'hallway', src: '/conference/06.jpg' },
      { id: 'microscope', src: '/conference/07.jpg' },
      { id: 'audience', src: '/conference/08.jpg' },
      { id: 'filming', src: '/conference/09.jpg' },
      { id: 'failure', src: '/conference/10.jpg' },
      { id: 'podium', src: '/conference/11.jpg' },
    ],
  },

  industryDay: {
    photos: [
      { id: 'mural', src: '/industry-day/04.jpg' },
      { id: 'room', src: '/industry-day/01.jpg' },
      { id: 'rover', src: '/industry-day/02.jpg' },
      { id: 'drone', src: '/industry-day/03.jpg' },
      { id: 'banner', src: '/industry-day/05.jpg' },
      { id: 'demo', src: '/industry-day/06.jpg' },
    ],
  },

  // in the order she named them
  team: [
    { id: 'poster', src: '/team/01.jpg' },
    { id: 'stairwell', src: '/team/02.jpg' },
  ],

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
  opportunities: [
    {
      id: 'teams',
      image: '/opportunities/teams.jpg',
      href: 'https://www.uottawa.ca/faculty-engineering/student-hub/competitive-teams',
    },
    {
      id: 'uodd',
      image: '/opportunities/uodd.jpg',
      // a channel address: it opens for people already in the server. swap in
      // an invite link and it works for everybody.
      href: 'https://discord.com/channels/1307579156132921405/1307579156132921408',
    },
    { id: 'fpga', image: '/opportunities/fpga.jpg', href: 'https://uottahack.ca/' },
    {
      id: 'ceed',
      image: '/opportunities/ceed.jpg',
      // the workshop calendar, where the training sessions are booked
      href: 'https://simpli.events/u/uottawaceed',
    },
  ],

  // one picture per kind of work. these four come from Unsplash; every other
  // photograph on the site is ours. see public/built/CREDITS.txt.
  built: [
    {
      id: 'optical',
      image: '/built/optical.jpg',
      companies: [
        { name: 'Ciena', href: 'https://www.ciena.com/' },
        { name: 'Nokia', href: 'https://www.nokia.com/' },
        { name: 'Ranovus', href: 'https://ranovus.com/' },
      ],
    },
    {
      id: 'broadcast',
      image: '/built/broadcast.jpg',
      companies: [{ name: 'Ross Video', href: 'https://www.rossvideo.com/' }],
    },
    {
      id: 'embedded',
      image: '/built/embedded.jpg',
      companies: [
        { name: 'BlackBerry QNX', href: 'https://blackberry.qnx.com/' },
        { name: 'Ribbon', href: 'https://ribboncommunications.com/' },
      ],
    },
    {
      id: 'chips',
      image: '/built/chips.jpg',
      companies: [{ name: 'Synopsys', href: 'https://www.synopsys.com/' }],
    },
  ],

  // Give one an href and a date and it stops being a draft.
  articles: [
    { id: 'why-verilog', href: '', date: '' },
    { id: 'what-ceg-is', href: '', date: '' },
    { id: 'first-fpga', href: '', date: '' },
  ],
}
