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
    verilog: { title: 'Verilog', line: 'Le matériel, à partir de la porte logique.' },
    conference: { title: 'Colloque', line: "Un après-midi d'exposés." },
    industry: {
      title: "Journée de l'industrie",
      line: 'Une journée avec les entreprises qui nous embauchent.',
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
    soundOn: 'Son activé',
    soundOff: 'Son coupé',
  },

  gallery: {
    title: 'Où nous sommes passés',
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
