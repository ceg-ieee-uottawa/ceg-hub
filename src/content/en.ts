import type { Copy } from './types'

// The English words. Every string a visitor reads is here. No component holds
// a string of its own, so this file and fr.ts are the whole translation job.
//
// Two rules for anything added here. A heading says what is under it, so a
// reader who skims the headings alone knows what the page holds. A line under
// a heading carries a fact, not a shape: name the thing, the place or the
// year, never a mirror of two clauses that says nothing.

export const en: Copy = {
  langLabel: 'EN',
  htmlLang: 'en',
  documentTitle: 'Computer Engineering · uOttawa',
  documentDescription:
    'The IEEE Computer Engineering Student Chapter at the University of Ottawa. Workshops, a yearly conference, Industry Day, and the four years of the degree.',

  name: 'Computer Engineering Student Chapter',
  shortName: 'Computer Engineering',
  university: 'University of Ottawa',
  society: 'IEEE',

  pages: {
    community: {
      nav: 'Community',
      title: 'What it is to be a computer engineer',
      line: 'Workshops, a conference every spring, and a day with the companies in Kanata North.',
    },
    opportunities: {
      nav: 'Opportunities',
      title: 'Teams, clubs and competitions',
      line: 'A rover, a submarine, a rocket, an FPGA challenge over one weekend. None of it is ours, and all of it is open to you.',
    },
    degree: {
      nav: 'Degree',
      title: 'Four years, course by course',
      line: 'Circuits, then architecture, then a machine you designed yourself. Click a course to see what it needs and what it opens.',
    },
  },

  hero: {
    titleTop: 'Computer',
    titleBottom: 'Engineering',
    eyebrow: 'IEEE · University of Ottawa',
    line: 'Built by engineers, for engineers.',
    cta: 'Join us',
  },

  doorsLabel: 'Start here',

  pillars: {
    workshops: {
      title: 'Workshops',
      line: 'Verilog and FPGA boards, taught from the gate up.',
    },
    conference: {
      title: 'Computer Engineering Conference',
      line: 'Half a day of engineers saying what the job turned out to be.',
    },
    industry: {
      title: 'Industry Day',
      line: 'The companies that hire us, on campus, for an afternoon.',
    },
  },

  conference: {
    eyebrow: 'Every spring',
    title: 'Computer Engineering Conference',
    line: 'Hardware engineers, embedded engineers, data engineers, professors and founders, on what computer engineering looks like past the assignments.',
    applyCta: 'Apply for CEC {year}',
    pastLabel: 'Past years',
    alts: {
      balloons: 'The CEC letters in balloons above a full auditorium',
      failure: 'A speaker in front of a slide reading failure',
      tables: 'Students around a table with laptops open',
      seats: 'A student filming the stage from the seats',
    },
  },

  industryDay: {
    eyebrow: 'Kanata North',
    title: 'Industry Day',
    line: 'Engineers from the companies up the highway spend an afternoon in the building. Bring something you made.',
    alts: {
      drone: 'Three people around a drone on a table',
      mural: 'Two students in front of the engineering mural',
      banner: 'A talk under an IEEE banner',
      demo: 'Two students showing a demo on a laptop',
      room: 'A full room listening to a talk',
      rover: 'The uORover team standing behind their rover',
    },
  },

  team: {
    eyebrow: 'The team',
    title: 'Built by students',
    line: 'An executive of undergraduates runs every event on this page. The roles turn over each spring, and the applications go out on Instagram.',
    alt: 'The chapter executive on the stairs',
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

  opportunities: {
    eyebrow: 'Beyond us',
    title: 'Teams, clubs and competitions',
    line: 'Other people run these. We point at them because they are worth your time.',
    cards: {
      teams: {
        title: 'Competitive teams',
        line: 'A Mars rover, an underwater vehicle, a sounding rocket and an exoskeleton arm. The autonomy, the avionics and the embedded control are undergraduate work.',
        meta: 'Nine teams, recruiting in September',
      },
      uodd: {
        title: 'uODD',
        line: 'The digital design club. Verilog and FPGA workshops, run by students who took the same courses a year before you.',
        meta: 'Club',
      },
      riscv: {
        title: 'RISC-V Ottawa',
        line: 'A feature talk, project updates and people who design silicon for a living. Anyone can walk in.',
        meta: 'A meetup every month',
      },
      fpga: {
        title: 'FPGA Challenge',
        line: 'Ross Video brings video processing in SystemVerilog to uOttaHack, with their own engineers mentoring through the weekend.',
        meta: 'At uOttaHack, every January',
      },
    },
  },

  built: {
    eyebrow: 'Kanata North',
    title: 'What gets built in Ottawa',
    line: 'The largest technology park in the country is a bus ride from campus, and most of it is computer engineering.',
    groups: [
      { title: 'Optical networking', names: 'Ciena, Nokia, Ranovus' },
      { title: 'Broadcast hardware', names: 'Ross Video' },
      { title: 'Embedded systems', names: 'BlackBerry QNX, Ribbon' },
      { title: 'Chip design tools', names: 'Synopsys' },
    ],
    alts: {
      wafer: 'A microscope over a circuit board',
      rack: 'Instruments and monitors on a lab bench',
      bench: 'Two students probing a circuit on a bench',
    },
  },

  degree: {
    eyebrow: 'BASc',
    title: 'Four years, course by course',
    line: 'Every course here leans on the one before it. Pick one and its whole chain lights up.',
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

  articles: {
    eyebrow: 'Writing',
    title: 'Explainers',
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
