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
      title: 'Carrières, équipes et concours',
      mark: 'équipes',
      line: "Les entreprises sur l'autoroute, un rover, un sous-marin, une fusée, et un défi FPGA en une fin de semaine.",
    },
    degree: {
      nav: 'Programme',
      card: 'Baccalauréat en génie informatique',
      title: 'Baccalauréat en génie informatique',
      mark: 'génie informatique',
      sub: '@ uOttawa',
      line: "Les circuits, puis l'architecture, puis une machine que tu as conçue toi-même. Clique un cours pour voir ce qu'il exige et ce qu'il ouvre.",
    },
  },

  hero: {
    titleTop: 'Génie',
    titleBottom: 'informatique',
    eyebrow: 'uOttawa',
    line: 'Bâti par des ingénieurs, pour des ingénieurs.',
    cta: 'Rejoins-nous',
  },

  campusAlt: "Le pavillon de génie au crépuscule, sa façade de verre éclairée de l'intérieur",
  menuLabel: 'Menu',
  soundLabel: { on: 'Activer le son', off: 'Couper le son' },
  doorsLabel: 'Commence ici',

  communityHero: {
    eyebrow: 'De Kanata Nord au campus',
    title: "Qu'est-ce que c'est,\nau juste,\nun ingénieur informatique ?",
    mark: 'ingénieur informatique',
    line: "La carte sous l'écran, la logique dans la puce, le code qui tourne avant même le système d'exploitation. Quatre ans de cela ici, et une ville qui embauche pour cela à vingt minutes de route.",
    alt: 'Un étudiant qui soude à une table, fils et ruban étalés autour de la carte',
  },

  workshops: {
    eyebrow: 'Chaque session',
    title: 'Ateliers',
    line: "Verilog et cartes FPGA, à partir de la porte logique, enseignés par des étudiants qui ont suivi les mêmes cours un an plus tôt. Personne n'est censé arriver en sachant déjà.",
    alt: "Un étudiant devant un portable, une carte FPGA câblée sur le bureau",
    tags: [
      'Portes et bascules',
      'Verilog',
      'Bancs de test',
      'Cartes Basys 3',
      'Machines à états',
      'Chronologie',
    ],
  },

  riscv: {
    eyebrow: 'Chaque mois',
    title: 'RISC-V Ottawa',
    line: "RISC-V est un jeu d'instructions ouvert : le contrat entre un processeur et le logiciel qui tourne dessus, publié pour que n'importe qui puisse bâtir dessus, sans licence à acheter. Le groupe est né de notre propre conférence, de gens qui s'y sont rencontrés. Ottawa conçoit du silicium autour de RISC-V, et une fois par mois les gens qui le font donnent une conférence, écoutent les projets en cours et répondent aux questions des étudiants.",
    alt: "L'affiche d'une rencontre RISC-V Ottawa",
    site: 'riscvottawa.ca',
    luma: 'Prochaine rencontre',
    linkedin: 'LinkedIn',
  },

  faculty: {
    eyebrow: 'Qui enseigne',
    title: 'Les patrons du GI',
    line: 'Les professeurs à connaître avant de choisir un projet de quatrième année.',
    waiting: 'La suite arrive.',
    people: {
      bolic: {
        name: 'Miodrag Bolić',
        role: "Professeur, École de science informatique et de génie électrique",
        line: "Il enseigne l'architecture des ordinateurs ici depuis 2004 et dirige deux groupes de recherche à la fois, un sur le matériel et un sur les dispositifs médicaux. Son laboratoire mesure le rythme cardiaque et la pression artérielle sans toucher personne, avec un radar et une caméra. Si un de tes cours explique comment un processeur est réellement construit, la piste remonte jusqu'à lui.",
      },
      abielmona: {
        name: 'Rami Abielmona',
        role: "Professeur auxiliaire, et vice-président recherche et ingénierie chez Larus Technologies",
        line: "Il a fait son doctorat dans ce pavillon, puis il est allé bâtir le bras de recherche d'une entreprise, où ses équipes posent de l'apprentissage automatique sur des flux de capteurs en direct et disent quoi faire de ce qu'ils voient. Il revient enseigner, ce qui veut dire que ses exemples sont ce qu'il a fait au travail ce mois-là.",
      },
    },
  },

  conference: {
    eyebrow: 'Chaque printemps',
    title: 'Colloque de génie informatique',
    line: "Ingénieurs matériel, ingénieurs embarqués, ingénieurs de données, professeurs et fondateurs, sur ce qu'est le génie informatique au-delà des travaux.",
    applyCta: 'Postuler au colloque {year}',
    pastLabel: 'Années passées',
    alts: {
      seats: 'Des étudiants dans les gradins, un portable ouvert entre eux',
      tables: 'Deux étudiants à une table, leurs portables ouverts',
      verifier: "Une présentation sous une diapositive qui dit I am a verifier",
      speaker: "Un conférencier sur scène, son nom à l'écran derrière lui",
      ml: "Une diapositive qui demande ce qu'est l'ingénierie de l'apprentissage automatique",
      hallway: 'Quatre personnes qui discutent dans la salle à côté',
      microscope: 'Un microscope USB au-dessus une carte de circuit sur un bureau',
      audience: "La salle vue de côté",
      filming: 'Une étudiante qui photographie la salle depuis la table du fond',
      failure: 'Un conférencier devant une diapositive qui dit failure',
      podium: 'Une conférencière au lutrin qui présente ses diapositives',
    },
  },

  industryDay: {
    eyebrow: 'Kanata Nord',
    title: "Journée de l'industrie",
    line: "Des ingénieurs des entreprises du nord passent un après-midi dans le pavillon. Apporte quelque chose que tu as fait.",
    alts: {
      room: 'Une salle pleine qui écoute la première présentation',
      rover: "L'équipe uORover debout derrière son rover",
      drone: "Trois personnes autour d'un support de caméra sur une table",
      mural: 'Deux étudiants à une table de démonstration devant la murale',
      banner: "Une présentation au lutrin à côté d'une bannière IEEE",
      demo: 'Deux personnes à une table de démonstration, leurs écrans allumés',
    },
  },

  team: {
    eyebrow: "L'équipe",
    title: 'Bâti par des étudiants',
    line: "La façon la plus rapide d'apprendre le matériel, c'est à l'établi à côté de quelqu'un qui le fait déjà, et c'est ainsi que tout se déroule ici. Nous sommes des ingénieurs, des designers et des bâtisseurs, et toute personne qui veut fabriquer quelque chose est la bienvenue, y compris celles à qui on ne l'a jamais montré.",
    alts: {
      poster: "L'exécutif du chapitre sur les marches, sous les lettres CEGSC",
      stairwell: "L'exécutif dans la passerelle du pavillon de génie",
    },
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
        title: "Club de conception numérique de l'Université d'Ottawa",
        line: "Verilog et cartes FPGA, enseignés par des étudiants qui ont un an d'avance sur toi, sur un programme ouvert écrit avec Ciena et Synopsys.",
        meta: 'Sur Discord',
      },
      riscv: {
        title: 'RISC-V Ottawa',
        line: "Un exposé vedette, des nouvelles des projets, et des gens qui conçoivent du silicium pour vivre.",
        meta: 'Une rencontre chaque mois',
      },
      ceed: {
        title: 'CEED',
        line: "Huit espaces de prototypage, et la formation sur les machines qui s'y trouvent: soudure, impression 3D, découpe au laser, tours, microcontrôleurs. Les étudiants en génie en sont déjà membres, par les frais accessoires.",
        meta: 'Ateliers pendant la session',
      },
      fpga: {
        title: 'Défi FPGA à uOttaHack',
        line: "Ross Video apporte du traitement vidéo en SystemVerilog à uOttaHack, avec ses propres ingénieurs comme mentors toute la fin de semaine.",
        meta: 'À uOttaHack, chaque janvier',
      },
    },
  },

  built: {
    eyebrow: 'Kanata Nord',
    title: "Les entreprises de matériel au coeur d'Ottawa",
    line: "Le plus grand parc technologique du pays est à un trajet d'autobus du campus, et la majeure partie est du génie informatique.",
    groups: {
      optical: {
        title: 'Réseaux optiques',
        alt: 'Des brins de fibre allumés dans un panneau de brassage',
      },
      broadcast: {
        title: 'Matériel de diffusion',
        alt: 'Une console de diffusion, ses curseurs et ses écrans',
      },
      embedded: {
        title: 'Systèmes embarqués',
        alt: 'Une carte à microcontrôleur câblée sur un banc',
      },
      chips: {
        title: 'Outils de conception de puces',
        alt: 'Une puce de silicium vue au grossissement',
      },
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
    title: 'Blogue de génie informatique',
    mark: 'Blogue',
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
    title: 'Événements à venir',
    empty: 'Rien de prévu pour le moment.',
    subscribe: "S'abonner au calendrier",
  },

  carousel: {
    prev: 'Image précédente',
    next: 'Image suivante',
    dot: 'Image {n}',
  },

  join: {
    title: "Rejoins la communauté de génie informatique de l'Université d'Ottawa!",
    line: "Viens à un atelier et tu es des nôtres. On ne demande à personne ce qu'il sait déjà.",
    cta: 'Rejoindre',
    headerCta: 'Rejoins notre communauté!',
  },
}
