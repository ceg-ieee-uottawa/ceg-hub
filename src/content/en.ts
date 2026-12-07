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
    program: 'Program',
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
    verilog: { title: 'Workshops', line: 'Hardware, taught from the gate up.' },
    conference: { title: 'Computer Engineering Conference', line: 'One afternoon of talks.' },
    industry: { title: 'Industry Day', line: 'A day with the companies that hire us.' },
  },

  program: {
    eyebrow: 'Four years',
    title: 'What the degree makes you',
    line: 'Circuits, then architecture, then a machine you designed yourself. Every course here leans on the one before it.',
    hint: 'Pick a course to see what it needs and what it opens.',
    termNames: { fall: 'Fall', winter: 'Winter' },
    yearLabel: 'Year {n}',
    creditsLabel: '{n} credits',
    needsLabel: 'Needs',
    opensLabel: 'Opens',
    clearLabel: 'Clear',
    streams: {
      ceg: 'Computer engineering',
      elg: 'Circuits and signals',
      computing: 'Computing',
      math: 'Maths and science',
      other: 'Writing and electives',
    },
  },

  community: {
    eyebrow: 'Beyond us',
    title: 'What else there is',
    line: 'Other people run these. We point at them because they are worth your time.',
    cards: {
      uodd: {
        title: 'uODD',
        line: 'The digital design club. Verilog and FPGA workshops, run by students.',
        meta: 'Club',
      },
      riscv: {
        title: 'RISC-V Ottawa',
        line: 'A monthly meetup on open silicon. A talk, project pitches, and people who do this for a living.',
        meta: 'Monthly, open to anyone',
      },
      teams: {
        title: 'Competitive teams',
        line: 'A rover, a submarine, a rocket. Autonomy, avionics and embedded control, built by undergraduates.',
        meta: 'Nine teams',
      },
      uottahack: {
        title: 'uOttaHack',
        line: 'The weekend hackathon. Ross Video has brought an FPGA challenge to it more than once.',
        meta: 'Every January',
      },
    },
  },

  industryHere: {
    eyebrow: 'Kanata North',
    title: 'Who builds what, here',
    line: 'The largest technology park in the country is a bus ride from campus. This is roughly what it makes.',
    groups: [
      { title: 'Optical networking', names: 'Ciena, Nokia, Ranovus' },
      { title: 'Broadcast hardware', names: 'Ross Video' },
      { title: 'Embedded systems', names: 'BlackBerry QNX, Ribbon' },
      { title: 'Chip design tools', names: 'Synopsys' },
    ],
  },

  articles: {
    eyebrow: 'Writing',
    title: 'Things worth knowing',
    line: 'Written once, true for years. That is the only bar.',
    draftLabel: 'Draft',
    cards: {
      'why-verilog': {
        title: 'Why Verilog',
        line: 'Describing hardware is not programming, and the difference is the whole subject.',
      },
      'what-ceg-is': {
        title: 'What computer engineering actually is',
        line: 'The ground between electrical engineering and computer science, and why that gap is the job.',
      },
      'first-fpga': {
        title: 'Your first FPGA',
        line: 'Which board, which toolchain, and what to build on the first evening.',
      },
    },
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
    alts: {
      demo: 'Two students showing a demo on a laptop at Industry Day',
      room: 'A full room listening to a talk under an IEEE banner',
      rover: 'Two students in front of the engineering mural',
    },
  },

  gallery: {
    title: 'Computer engineering community',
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
