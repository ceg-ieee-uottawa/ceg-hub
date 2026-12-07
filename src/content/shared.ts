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

  // three, no more. the id ties this entry to its words in en.ts and fr.ts.
  pillars: [
    { id: 'verilog', image: '/gallery/verilog.jpg' },
    { id: 'conference', image: '/gallery/conference.jpg', href: '#conference' },
    { id: 'industry', image: '/gallery/industry.jpg' },
  ],

  // `upcoming.href` is this year's Luma. Leave it empty and the button falls
  // back to the calendar. When an edition is over, move it into `past` with
  // the address of the site that was built for it.
  conference: {
    upcoming: { year: '2027', href: '' },
    past: [{ year: '2026', href: 'https://www.cec-uottawa.ca/' }],
  },

  // put the file in public/video/. mp4, h.264, under about 20 MB if you can.
  industryDay: {
    video: '/video/industry-day.mp4',
    poster: '/video/industry-day-poster.jpg',
  },

  // drop files in public/gallery/ and add a line each, then write the alt
  // text under the same id in en.ts and fr.ts. landscape pictures only: the
  // strip crops to one shape and a portrait photo loses its head.
  gallery: [
    { id: 'cec-room', src: '/gallery/01.jpg' },
    { id: 'cec-talk', src: '/gallery/02.jpg' },
    { id: 'cec-floor', src: '/gallery/03.jpg' },
    { id: 'industry-booths', src: '/gallery/04.jpg' },
    { id: 'industry-talk', src: '/gallery/05.jpg' },
    { id: 'community', src: '/gallery/06.jpg' },
  ],
}
