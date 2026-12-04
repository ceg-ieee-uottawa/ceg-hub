import type { Site, NavItem } from './types'

// Everything a human needs to change lives here: words, links, photos, video.
// No component holds a string of its own. Edit this file, save, done.

export const site: Site = {
  // ---- the name, used in the header, the tab title and the footer ----
  name: 'Computer Engineering Chapter',
  shortName: 'Computer Engineering',
  university: 'University of Ottawa',

  // ---- links ----
  links: {
    instagram: 'https://www.instagram.com/cegsc.ieee.uottawa/',
    linkedin: 'https://www.linkedin.com/in/cegsc-ieee-uottawa-25879139b/',
    luma: 'https://lu.ma/',            // TODO the chapter's Luma calendar
    lumaSubscribe: 'https://lu.ma/',   // TODO subscribe link for the calendar
    email: 'fabdo006@uottawa.ca',
    conference: 'https://www.cec-uottawa.ca/',
  },

  // ---- first screen ----
  hero: {
    // the two words the whole page is built around
    titleTop: 'Computer',
    titleBottom: 'Engineering',
    // one line, and only one
    line: 'A community at the University of Ottawa.',
    cta: 'Join us',
    // full-bleed photo behind the title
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
      line: 'Once a year, the whole community in one room.',
      image: '/gallery/conference.jpg',
      href: 'https://www.cec-uottawa.ca/',
    },
    {
      id: 'industry',
      title: 'Industry Day',
      line: 'The people who do the job, in the room.',
      image: '/gallery/industry.jpg',
    },
  ],

  // ---- Industry Day gets its own screen, with the video ----
  industryDay: {
    title: 'Industry Day',
    line: 'This year, the floor was theirs.',
    // put the file in public/video/. mp4, h.264, under ~20 MB if you can.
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

  // ---- what is coming, pulled from Luma ----
  events: {
    title: 'What is next',
    empty: 'Nothing scheduled yet.',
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
  { label: 'Events', href: '#events' },
]
