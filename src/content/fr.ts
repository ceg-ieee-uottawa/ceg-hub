import type { Copy } from './types'

// The French words. This is a first draft: a French speaker should read it
// through before we lean on it. The shape must stay identical to en.ts, so
// add a field there first and the build will point here.

export const fr: Copy = {
  langLabel: 'FR',
  htmlLang: 'fr',
  documentTitle: 'Génie informatique · uOttawa',
  documentDescription:
    "Le chapitre étudiant IEEE de génie informatique de l'Université d'Ottawa. Ateliers, un colloque annuel, la Journée de l'industrie et les quatre ans du programme.",

  name: 'Chapitre étudiant de génie informatique',
  shortName: 'Génie informatique',
  university: "Université d'Ottawa",
  society: 'IEEE',

  pages: {
    community: {
      nav: 'Communauté',
      title: "Ce que c'est, être ingénieur informatique",
      line: "Des ateliers, un colloque chaque printemps, et une journée avec les entreprises de Kanata Nord.",
    },
    opportunities: {
      nav: 'Occasions',
      title: 'Équipes, clubs et concours',
      line: "Un rover, un sous-marin, une fusée, un défi FPGA en une fin de semaine. Rien de tout cela n'est à nous, et tout t'est ouvert.",
    },
    degree: {
      nav: 'Programme',
      title: 'Quatre ans, cours par cours',
      line: "Les circuits, puis l'architecture, puis une machine que tu as conçue toi-même. Clique un cours pour voir ce qu'il exige et ce qu'il ouvre.",
    },
  },

  hero: {
    titleTop: 'Génie',
    titleBottom: 'informatique',
    eyebrow: "IEEE · Université d'Ottawa",
    line: 'Bâti par des ingénieurs, pour des ingénieurs.',
    cta: 'Rejoins-nous',
  },

  doorsLabel: 'Commence ici',

  pillars: {
    workshops: {
      title: 'Ateliers',
      line: 'Verilog et cartes FPGA, à partir de la porte logique.',
    },
    conference: {
      title: 'Colloque de génie informatique',
      line: "Une demi-journée d'ingénieurs qui disent ce que le métier s'est avéré être.",
    },
    industry: {
      title: "Journée de l'industrie",
      line: 'Les entreprises qui nous embauchent, sur le campus, un après-midi.',
    },
  },

  conference: {
    eyebrow: 'Chaque printemps',
    title: 'Colloque de génie informatique',
    line: "Ingénieurs matériel, ingénieurs embarqués, ingénieurs de données, professeurs et fondateurs, sur ce qu'est le génie informatique au-delà des travaux.",
    applyCta: 'Postuler au colloque {year}',
    pastLabel: 'Années passées',
    alts: {
      balloons: 'Les lettres CEC en ballons au-dessus de la salle pleine',
      failure: "Un conférencier devant une diapositive où on lit failure",
      tables: 'Des étudiants autour d\'une table, portables ouverts',
      seats: 'Un étudiant filme la scène depuis les gradins',
    },
  },

  industryDay: {
    eyebrow: 'Kanata Nord',
    title: "Journée de l'industrie",
    line: "Des ingénieurs des entreprises du nord passent un après-midi dans le pavillon. Apporte quelque chose que tu as fait.",
    alts: {
      drone: 'Trois personnes autour d\'un drone sur une table',
      mural: 'Deux étudiants devant la murale de la faculté',
      banner: 'Un exposé sous une bannière IEEE',
      demo: 'Deux étudiants présentent une démo sur un portable',
      room: 'Une salle pleine écoute un exposé',
      rover: "L'équipe uORover debout derrière son rover",
    },
  },

  team: {
    eyebrow: "L'équipe",
    title: 'Bâti par des étudiants',
    line: "Un exécutif de premier cycle mène chaque événement de cette page. Les postes changent chaque printemps, et les candidatures passent par Instagram.",
    alt: "L'exécutif du chapitre dans l'escalier",
  },

  gallery: {
    title: 'Communauté de génie informatique',
    alts: {
      'cec-room': 'Un conférencier sur scène, la salle pleine derrière lui',
      'cec-talk': "Un conférencier en pleine phrase devant une diapositive où on lit failure",
      'cec-floor': "Des étudiants autour d'une table entre les séances, portables ouverts",
      'industry-booths': "Un drone sur une table à la Journée de l'industrie, trois personnes autour",
      'industry-talk': "Une salle assise qui écoute un exposé à la Journée de l'industrie",
      community: "L'équipe uORover debout derrière son rover",
    },
  },

  opportunities: {
    eyebrow: 'Au-delà de nous',
    title: 'Équipes, clubs et concours',
    line: "Ce sont les projets d'autres gens. Nous les montrons parce qu'ils valent ton temps.",
    cards: {
      teams: {
        title: 'Équipes compétitives',
        line: "Un rover martien, un véhicule sous-marin, une fusée et un bras exosquelette. L'autonomie, l'avionique et le contrôle embarqué sont du travail de premier cycle.",
        meta: 'Neuf équipes, recrutement en septembre',
      },
      uodd: {
        title: 'uODD',
        line: "Le club de conception numérique. Ateliers Verilog et FPGA, menés par des étudiants qui ont fait les mêmes cours un an avant toi.",
        meta: 'Club',
      },
      riscv: {
        title: 'RISC-V Ottawa',
        line: "Un exposé vedette, des nouvelles des projets, et des gens qui conçoivent du silicium pour vivre. Tout le monde peut entrer.",
        meta: 'Une rencontre chaque mois',
      },
      fpga: {
        title: 'Défi FPGA',
        line: "Ross Video apporte du traitement vidéo en SystemVerilog à uOttaHack, avec ses propres ingénieurs comme mentors toute la fin de semaine.",
        meta: 'À uOttaHack, chaque janvier',
      },
    },
  },

  built: {
    eyebrow: 'Kanata Nord',
    title: "Ce qui se bâtit à Ottawa",
    line: "Le plus grand parc technologique du pays est à un trajet d'autobus du campus, et la majeure partie est du génie informatique.",
    groups: [
      { title: 'Réseaux optiques', names: 'Ciena, Nokia, Ranovus' },
      { title: 'Matériel de diffusion', names: 'Ross Video' },
      { title: 'Systèmes embarqués', names: 'BlackBerry QNX, Ribbon' },
      { title: 'Outils de conception de puces', names: 'Synopsys' },
    ],
    alts: {
      wafer: 'Un microscope au-dessus d\'une carte de circuit',
      rack: 'Instruments et écrans sur un banc de laboratoire',
      bench: 'Deux étudiants sondent un circuit sur un banc',
    },
  },

  degree: {
    eyebrow: 'BSc.A',
    title: 'Quatre ans, cours par cours',
    line: "Chaque cours ici s'appuie sur le précédent. Choisis-en un et toute sa chaîne s'allume.",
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

  articles: {
    eyebrow: 'Écrits',
    title: 'Explications',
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
        line: "Quelle carte, quelle chaîne d'outils, et quoi bâtir le premier soir.",
      },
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
