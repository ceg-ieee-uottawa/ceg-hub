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
      title: 'Careers, teams and competitions',
      mark: 'teams',
      line: 'The companies up the highway, a rover, a submarine, a rocket, and an FPGA challenge over one weekend.',
    },
    degree: {
      nav: 'Degree',
      card: 'Computer engineering degree',
      title: 'Computer Engineering Degree',
      mark: 'Computer Engineering',
      sub: '@ uOttawa',
      line: 'Circuits, then architecture, then a machine you designed yourself. Click a course to see what it needs and what it opens.',
    },
  },

  hero: {
    titleTop: 'Computer',
    titleBottom: 'Engineering',
    eyebrow: 'uOttawa',
    line: 'Built by engineers, for engineers.',
    cta: 'Join us',
  },

  campusAlt: 'The engineering building at dusk, its glass front lit from inside',
  menuLabel: 'Menu',
  soundLabel: { on: 'Turn the sound on', off: 'Turn the sound off' },
  doorsLabel: 'Start here',

  communityHero: {
    eyebrow: 'Kanata North to campus',
    title: 'What does it mean\nto be a\ncomputer engineer?',
    mark: 'computer engineer',
    line: 'The board under the screen, the logic inside the chip, the code that runs before an operating system does. Four years of it here, and a city that hires for it twenty minutes up the highway.',
    alt: 'A student soldering at a table, leads and tape spread around the board',
  },

  workshops: {
    eyebrow: 'Every term',
    title: 'Workshops',
    line: 'Verilog and FPGA boards, taught from the gate up by students who took the same courses a year earlier. Nobody is expected to arrive knowing it.',
    alt: 'A student at a laptop with an FPGA board wired on the desk',
    tags: [
      'Gates and flip-flops',
      'Verilog',
      'Testbenches',
      'Basys 3 boards',
      'State machines',
      'Timing',
    ],
  },

  riscv: {
    eyebrow: 'Every month',
    title: 'RISC-V Ottawa',
    line: 'RISC-V is an open instruction set: the contract between a processor and the software on it, published for anyone to build on, with no licence to buy. The group started at our own conference, from people who met each other in that room. Ottawa designs silicon around it, and once a month the people doing that give a talk, hear project updates and take questions from undergraduates.',
    alt: 'The poster for a RISC-V Ottawa meetup',
    site: 'riscvottawa.ca',
    luma: 'Next meetup',
    linkedin: 'LinkedIn',
  },

  faculty: {
    eyebrow: 'Who teaches it',
    title: 'The bosses of CEG',
    line: 'The professors worth knowing before you pick a fourth year project.',
    waiting: 'More to come.',
    people: {
      bolic: {
        name: 'Miodrag Bolić',
        role: 'Professor, School of Electrical Engineering and Computer Science',
        line: 'He has been teaching computer architecture here since 2004 and runs two research groups at once, one on the hardware and one on medical devices. His lab measures heart rate and blood pressure without touching anybody, using radar and a camera. If a course of yours explains how a processor is actually built, the trail leads back to him.',
      },
      abielmona: {
        name: 'Rami Abielmona',
        role: 'Adjunct professor, and Vice President of Research and Engineering at Larus Technologies',
        line: 'He did his doctorate in this building and then went and built a company research arm, where his teams put machine learning on live sensor feeds and tell somebody what to do about what they see. He comes back to teach, which means his examples are the thing he did at work that month.',
      },
    },
  },

  conference: {
    eyebrow: 'Every spring',
    title: 'Computer Engineering Conference',
    line: 'Hardware engineers, embedded engineers, data engineers, professors and founders, on what computer engineering looks like past the assignments.',
    applyCta: 'Apply for CEC {year}',
    pastLabel: 'Past years',
    alts: {
      seats: 'Students in the lecture seats, one laptop open between them',
      tables: 'Two students at a table with their laptops open',
      verifier: 'A talk under a slide reading I am a verifier',
      speaker: 'A speaker on stage with his name on the screen behind him',
      ml: 'A slide asking what machine learning engineering is',
      hallway: 'Four people talking in the room beside the hall',
      microscope: 'A USB microscope over a circuit board on a desk',
      audience: 'The audience from the side of the hall',
      filming: 'A student photographing the room from the back table',
      failure: 'A speaker in front of a slide reading failure',
      podium: 'A speaker at the podium taking the room through her slides',
    },
  },

  industryDay: {
    eyebrow: 'Kanata North',
    title: 'Industry Day',
    line: 'Engineers from the companies up the highway spend an afternoon in the building. Bring something you made.',
    alts: {
      room: 'A full room listening to the first talk',
      rover: 'The uORover team standing behind their rover',
      drone: 'Three people around a camera rig on a table',
      mural: 'Two students at a demo table in front of the tech mural',
      banner: 'A talk at the podium beside an IEEE banner',
      demo: 'Two people at a demo table with their screens running',
    },
  },

  team: {
    eyebrow: 'The team',
    title: 'Built by students',
    line: 'The fastest way to learn hardware is at a bench next to somebody already doing it, and that is how everything here is run. We are engineers, designers and builders, and anybody who wants to make something is welcome, including people who have never been shown how.',
    alts: {
      poster: 'The chapter executive on the steps, under the CEGSC letters',
      stairwell: 'The executive in the engineering building walkway',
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
        title: 'uOttawa Digital Design Club',
        line: 'Verilog and FPGA boards, taught by students a year ahead of you, on open curriculum written with Ciena and Synopsys.',
        meta: 'On Discord',
      },
      riscv: {
        title: 'RISC-V Ottawa',
        line: 'A feature talk, project updates and people who design silicon for a living.',
        meta: 'A meetup every month',
      },
      ceed: {
        title: 'CEED',
        line: 'Eight prototyping spaces, and training on the machines in them: soldering, 3D printing, laser cutting, lathes, microcontrollers. Engineering students are members already, through the ancillary fee.',
        meta: 'Workshops through the term',
      },
      fpga: {
        title: 'FPGA Challenge at uOttaHack',
        line: 'Ross Video brings video processing in SystemVerilog to uOttaHack, with their own engineers mentoring through the weekend.',
        meta: 'At uOttaHack, every January',
      },
    },
  },

  built: {
    eyebrow: 'Kanata North',
    title: 'Hardware companies in the heart of Ottawa',
    line: 'The largest technology park in the country is a bus ride from campus, and most of it is computer engineering.',
    groups: {
      optical: {
        title: 'Optical networking',
        alt: 'Fibre strands lit up inside a patch panel',
      },
      broadcast: {
        title: 'Broadcast hardware',
        alt: 'A broadcast control surface with its faders and monitors',
      },
      embedded: {
        title: 'Embedded systems',
        alt: 'A microcontroller board wired on a bench',
      },
      chips: {
        title: 'Chip design tools',
        alt: 'A silicon die under magnification',
      },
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
    title: 'Computer engineering blog',
    // the word in the title that takes the red
    mark: 'blog',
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
    title: 'Upcoming events',
    empty: 'Nothing scheduled right now.',
    subscribe: 'Subscribe to the calendar',
  },

  carousel: {
    prev: 'Previous picture',
    next: 'Next picture',
    dot: 'Picture {n}',
  },

  join: {
    title: 'Join the uOttawa computer engineering community!',
    line: 'Come to one workshop and you are in. Nobody is asked what they already know.',
    cta: 'Join',
    headerCta: 'Join our community!',
  },
}
