import type { Copy } from './types'

// The English words. Every string a visitor reads is here. No component holds
// a string of its own, so this file and fr.ts are the whole translation job.

export const en: Copy = {
  langLabel: 'EN',
  htmlLang: 'en',
  documentTitle: 'Computer Engineering · uOttawa',
  documentDescription:
    'The IEEE Computer Engineering Student Chapter at the University of Ottawa. Verilog workshops, a yearly conference, and Industry Day.',

  name: 'Computer Engineering Student Chapter',
  shortName: 'Computer Engineering',
  university: 'University of Ottawa',
  society: 'IEEE',

  nav: {
    community: 'Community',
    conference: 'Conference',
    events: 'Events',
  },

  hero: {
    titleTop: 'Computer',
    titleBottom: 'Engineering',
    eyebrow: 'uOttawa',
    line: 'Everything here was built by students.',
    cta: 'Join us',
  },

  pillars: {
    verilog: { title: 'Verilog', line: 'Hardware, taught from the gate up.' },
    conference: { title: 'Conference', line: 'One afternoon of talks.' },
    industry: { title: 'Industry Day', line: 'A day with the companies that hire us.' },
  },

  conference: {
    eyebrow: 'Once a year',
    title: 'Computer Engineering Conference',
    line: 'We bring in engineers and they tell us what the job is like.',
    applyCta: 'Apply for CEC {year}',
    pastLabel: 'Past years',
  },

  industryDay: {
    eyebrow: 'Kanata North',
    title: 'Industry Day',
    line: 'They come to meet us. We show them what we built.',
    soundOn: 'Sound on',
    soundOff: 'Sound off',
  },

  gallery: {
    title: 'Where we have been',
    alts: {
      'cec-room': 'A speaker on stage at the conference, the room full behind him',
      'cec-talk': 'A speaker mid-sentence in front of a slide reading failure',
      'cec-floor': 'Students around a table between sessions, laptops open',
      'industry-booths': 'A drone on a table at Industry Day, three people around it',
      'industry-talk': 'A seated room listening to a talk at Industry Day',
      community: 'The uORover team standing behind their rover',
    },
  },

  events: {
    eyebrow: 'Luma',
    title: 'What is next',
    empty: 'Nothing scheduled right now.',
    subscribe: 'Subscribe to the calendar',
  },

  join: {
    title: 'Join us',
    line: 'Join the uOttawa computer engineering community!',
    cta: 'Join',
    headerCta: 'Join our community!',
  },
}
