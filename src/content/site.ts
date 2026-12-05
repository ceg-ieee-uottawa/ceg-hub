import type { Site, NavItem } from './types'

// Everything a human needs to change lives here: words, links, photos, video.
// No component holds a string of its own. Edit this file, save, done.

export const site: Site = {
  // ---- who we are ----
  name: 'Computer Engineering Student Chapter',
  shortName: 'Computer Engineering',
  university: 'University of Ottawa',
  society: 'IEEE',

  // ---- links ----
  links: {
    instagram: 'https://www.instagram.com/cegsc.ieee.uottawa/',
    linkedin: 'https://www.linkedin.com/in/cegsc-ieee-uottawa-25879139b/',
    luma: 'https://luma.com/user/cegsc',
  },

  // ---- first screen ----
  hero: {
    // the two words the whole page is built around
    titleTop: 'Computer',
    titleBottom: 'Engineering',
    eyebrow: 'uOttawa',
    line: 'Everything here was built by students.',
    cta: 'Join us',
    image: '/brand/hero.jpg',
  },

  // ---- what we are here for: three, no more ----
  pillars: [
    {
      id: 'verilog',
      title: 'Verilog',
      line: 'Hardware, taught from the gate up.',
      image: '/gallery/verilog.jpg',
    },
    {
      id: 'conference',
      title: 'Conference',
      line: 'One afternoon of talks.',
      image: '/gallery/conference.jpg',
      href: '#conference',
    },
    {
      id: 'industry',
      title: 'Industry Day',
      line: 'A day with the companies that hire us.',
      image: '/gallery/industry.jpg',
    },
  ],

  // ---- the conference, one edition a year ----
  // `upcoming.href` is this year's Luma. Leave it empty and the button
  // falls back to the calendar. When an edition is over, move it into
  // `past` with the address of the site that was built for it.
  conference: {
    eyebrow: 'Once a year',
    title: 'Computer Engineering Conference',
    line: 'We bring in engineers and they tell us what the job is like.',
    upcoming: { year: '2027', cta: 'Apply for CEC 2027', href: '' },
    pastLabel: 'Past years',
    past: [{ year: '2026', href: 'https://www.cec-uottawa.ca/' }],
  },

  // ---- Industry Day gets its own screen, with the video ----
  industryDay: {
    eyebrow: 'Kanata North',
    title: 'Industry Day',
    line: 'They come to meet us. We show them what we built.',
    // put the file in public/video/. mp4, h.264, under about 20 MB if you can.
    video: '/video/industry-day.mp4',
    poster: '/video/industry-day-poster.jpg',
  },

  // ---- past events, pictures only ----
  gallery: {
    title: 'Where we have been',
    // drop files in public/gallery/ and add a line each. alt is read aloud
    // by screen readers, so say what is in the picture.
    photos: [
      { src: '/gallery/01.jpg', alt: 'Verilog workshop, full room' },
      { src: '/gallery/02.jpg', alt: 'Conference talk from the front row' },
      { src: '/gallery/03.jpg', alt: 'Industry Day, speaker and students' },
      { src: '/gallery/04.jpg', alt: 'Members around a workbench' },
      { src: '/gallery/05.jpg', alt: 'Team photo after the conference' },
      { src: '/gallery/06.jpg', alt: 'Hands on an FPGA board' },
    ],
  },

  // ---- what is coming, read from Luma at build time ----
  events: {
    eyebrow: 'Luma',
    title: 'What is next',
    empty: 'Nothing scheduled right now.',
    subscribe: 'Subscribe to the calendar',
  },

  // ---- the last screen ----
  join: {
    title: 'Join us',
    line: 'Come to one thing. That is the whole ask.',
    cta: 'Join',
  },
}

// nav items, in the order they appear in the sticky header
export const nav: NavItem[] = [
  { label: 'Community', href: '#community' },
  { label: 'Conference', href: '#conference' },
  { label: 'Events', href: '#events' },
]
