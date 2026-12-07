import type { Copy } from './types'

// The French words. This is a first draft: a French speaker should read it
// through before we lean on it. The shape must stay identical to en.ts, so
// add a field there first and the build will point here.

export const fr: Copy = {
  langLabel: 'FR',
  htmlLang: 'fr',
  documentTitle: 'Génie informatique · uOttawa',
  documentDescription:
    "Le chapitre étudiant IEEE de génie informatique de l'Université d'Ottawa. Ateliers Verilog, un colloque annuel et la Journée de l'industrie.",

  name: 'Chapitre étudiant de génie informatique',
  shortName: 'Génie informatique',
  university: "Université d'Ottawa",
  society: 'IEEE',

  nav: {
    program: 'Programme',
    community: 'Communauté',
    conference: 'Colloque',
    events: 'Événements',
  },

  hero: {
    titleTop: 'Génie',
    titleBottom: 'informatique',
    eyebrow: 'uOttawa',
    line: 'Tout ce qui est ici a été bâti par des étudiants.',
    cta: 'Rejoins-nous',
  },

  pillars: {
    verilog: { title: 'Ateliers', line: 'Le matériel, à partir de la porte logique.' },
    conference: { title: 'Colloque de génie informatique', line: "Un après-midi d'exposés." },
    industry: {
      title: "Journée de l'industrie",
      line: 'Une journée avec les entreprises qui nous embauchent.',
    },
  },

  program: {
    eyebrow: 'Quatre ans',
    title: 'Ce que le programme fait de toi',
    line: "Les circuits, puis l'architecture, puis une machine que tu as conçue toi-même. Chaque cours ici s'appuie sur le précédent.",
    hint: "Choisis un cours pour voir ce qu'il exige et ce qu'il ouvre.",
    termNames: { fall: 'Automne', winter: 'Hiver' },
    yearLabel: 'Année {n}',
    creditsLabel: '{n} crédits',
    needsLabel: 'Exige',
    opensLabel: 'Ouvre',
    clearLabel: 'Effacer',
    streams: {
      ceg: 'Génie informatique',
      elg: 'Circuits et signaux',
      computing: 'Informatique',
      math: 'Maths et sciences',
      other: 'Rédaction et options',
    },
  },

  community: {
    eyebrow: 'Au-delà de nous',
    title: "Ce qu'il y a d'autre",
    line: "Ce sont les projets d'autres gens. Nous les montrons parce qu'ils valent ton temps.",
    cards: {
      uodd: {
        title: 'uODD',
        line: 'Le club de conception numérique. Ateliers Verilog et FPGA, menés par des étudiants.',
        meta: 'Club',
      },
      riscv: {
        title: 'RISC-V Ottawa',
        line: "Une rencontre mensuelle sur le silicium ouvert. Un exposé, des projets, et des gens qui en vivent.",
        meta: 'Mensuel, ouvert à tous',
      },
      teams: {
        title: 'Équipes compétitives',
        line: "Un rover, un sous-marin, une fusée. Autonomie, avionique et contrôle embarqué, bâtis au premier cycle.",
        meta: 'Neuf équipes',
      },
      uottahack: {
        title: 'uOttaHack',
        line: "Le hackathon d'une fin de semaine. Ross Video y a apporté un défi FPGA plus d'une fois.",
        meta: 'Chaque janvier',
      },
    },
  },

  industryHere: {
    eyebrow: 'Kanata Nord',
    title: 'Qui bâtit quoi, ici',
    line: "Le plus grand parc technologique du pays est à un trajet d'autobus du campus. Voici à peu près ce qu'on y fabrique.",
    groups: [
      { title: 'Réseaux optiques', names: 'Ciena, Nokia, Ranovus' },
      { title: 'Matériel de diffusion', names: 'Ross Video' },
      { title: 'Systèmes embarqués', names: 'BlackBerry QNX, Ribbon' },
      { title: 'Outils de conception de puces', names: 'Synopsys' },
    ],
  },

  articles: {
    eyebrow: 'Écrits',
    title: 'Ce qui vaut la peine de savoir',
    line: "Écrit une fois, vrai pendant des années. C'est le seul critère.",
    draftLabel: 'Brouillon',
    cards: {
      'why-verilog': {
        title: 'Pourquoi Verilog',
        line: "Décrire du matériel n'est pas programmer, et cette différence est toute la matière.",
      },
      'what-ceg-is': {
        title: "Ce qu'est vraiment le génie informatique",
        line: "Le terrain entre le génie électrique et l'informatique, et pourquoi cet écart est le métier.",
      },
      'first-fpga': {
        title: 'Ton premier FPGA',
        line: 'Quelle carte, quelle chaîne d\'outils, et quoi bâtir le premier soir.',
      },
    },
  },

  conference: {
    eyebrow: 'Une fois par année',
    title: 'Colloque de génie informatique',
    line: 'Nous invitons des ingénieurs et ils nous racontent le métier.',
    applyCta: 'Postuler au colloque {year}',
    pastLabel: 'Années passées',
  },

  industryDay: {
    eyebrow: 'Kanata Nord',
    title: "Journée de l'industrie",
    line: 'Ils viennent nous rencontrer. Nous montrons ce que nous avons bâti.',
    alts: {
      demo: "Deux étudiants présentent une démo sur un portable à la Journée de l'industrie",
      room: "Une salle pleine écoute un exposé sous une bannière IEEE",
      rover: 'Deux étudiants devant la murale de la faculté',
    },
  },

  gallery: {
    title: 'Communauté de génie informatique',
    alts: {
      'cec-room': 'Un conférencier sur scène, la salle pleine derrière lui',
      'cec-talk': "Un conférencier en pleine phrase devant une diapositive où on lit failure",
      'cec-floor': 'Des étudiants autour d\'une table entre les séances, portables ouverts',
      'industry-booths': "Un drone sur une table à la Journée de l'industrie, trois personnes autour",
      'industry-talk': "Une salle assise qui écoute un exposé à la Journée de l'industrie",
      community: "L'équipe uORover debout derrière son rover",
    },
  },

  events: {
    eyebrow: 'Luma',
    title: 'À venir',
    empty: 'Rien de prévu pour le moment.',
    subscribe: "S'abonner au calendrier",
  },

  join: {
    title: 'Rejoins-nous',
    line: "Rejoins la communauté de génie informatique de l'Université d'Ottawa!",
    cta: 'Rejoindre',
    headerCta: 'Rejoins notre communauté!',
  },
}
