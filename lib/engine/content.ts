import type { DomainIntent, EasterEggId, ShapeIntent, SocialIntent } from "./types";

/*
 * Tout le texte de Monsieur N'importequoi.
 *
 * Variables disponibles dans les phrases :
 *   {sujet}       le sujet de la question   (« les poissons »)
 *   {Sujet}       idem, avec une majuscule  (« Les poissons »)
 *   {de_sujet}    précédé de « de »         (« des poissons », « du lundi »)
 *   {objet}       un objet absurde au hasard
 *   {philosophe}  un faux philosophe au hasard
 *   {nom}         le prénom de l'utilisateur (s'il l'a donné)
 *   {faux_nom}    un prénom qui n'est pas le sien
 *   {analogie}    une image absurde tirée du thème de la question (THEMES)
 *
 * Une phrase qui contient {sujet}, {Sujet} ou {de_sujet} n'est utilisée que
 * si un sujet a été trouvé dans la question.
 */

export const OPENINGS = [
  "Ah !",
  "Hmm…",
  "Excellente question.",
  "Question piège ! Je l’ai vue venir.",
  "Laissez-moi réfléchir… Voilà, c’est fait.",
  "Oh, vous alors !",
  "Tiens donc.",
  "Alors là, vous tombez bien.",
  "Je m’attendais à tout, sauf à ça.",
  "Écoutez-moi bien, car je ne le répéterai pas (je ne m’en souviendrai pas).",
  "Ahem.",
  "Quelle audace !",
  "Asseyez-vous, ça va être long. Ou court. On verra.",
];

export const CLOSINGS = [
  "Je dis ça, je dis rien.",
  "Notez-le quelque part. Ou ne le notez pas, c’est vous qui voyez.",
  "Méditez là-dessus. Moi, je vais méditer sur autre chose.",
  "Ceci est ma conclusion définitive, jusqu’à la prochaine.",
  "Et ça, aucune école ne vous l’apprendra.",
  "Mais je m’égare. C’est mon sport préféré.",
  "Vous pouvez me citer. Mais pas devant ma mère.",
  "C’est scientifiquement douteux, donc probablement vrai.",
  "Sur ce, je retourne à mes pensées. Elles m’attendent dans la cuisine.",
  "Voilà. Vous êtes désormais plus savant, ou plus perdu. Les deux se ressemblent.",
];

export const ABSURD_OBJECTS = [
  "une passoire philosophique",
  "un pigeon voyageur à la retraite",
  "une chaussette orpheline",
  "un yaourt périmé mais sage",
  "une fourchette rebelle",
  "un rond-point",
  "une plante verte très ambitieuse",
  "un tabouret à trois pieds et demi",
  "un trombone",
  "une biscotte",
  "un parapluie dépressif",
  "une moustache postiche",
  "un aspirateur mélomane",
  "une brique de lait demi-écrémé",
  "un escargot pressé",
];

export const FAKE_PHILOSOPHERS = [
  "Aristote de Montélimar",
  "Platon Dupont",
  "Emmanuel Kantine",
  "René Descarottes",
  "Jean-Paul Sartrouville",
  "Socrate Junior",
  "Friedrich Nietzschou",
  "Simone de Bavoir",
  "Blaise Pastis",
  "Confucius Lévêque",
];

export const FAKE_NAMES = [
  "Jean-Michel",
  "Huguette",
  "Bernadette",
  "Gontran",
  "Josiane",
  "Marcel",
  "Ginette",
];

export const THINKING_LINES = [
  "Je consulte mon pigeon voyageur…",
  "Je réveille mon dernier neurone…",
  "Je cherche la réponse sous le canapé…",
  "Je demande l’avis de ma plante verte…",
  "Je feuillette un dictionnaire à l’envers…",
  "Je compte sur mes doigts de pied…",
  "Je médite très fort…",
  "Je négocie avec la logique…",
  "Je fais chauffer mes idées au micro-ondes…",
  "Je relis mes notes, écrites sur une biscotte…",
  "Je lance une pièce en l’air…",
  "Je consulte l’horoscope des fourchettes…",
];

/** Réflexions « longues », plus rares. */
export const SLOW_THINKING_LINES = [
  "Grande réflexion en cours, prière de ne pas déranger…",
  "Oh là là, celle-ci demande une sieste préalable…",
  "Je convoque un comité de moi-même…",
  "Je descends à la cave chercher une idée…",
];

export const NAME_CALLS = [
  "Mon cher {nom}…",
  "{faux_nom}… pardon, {nom}.",
  "Ah, {nom}, toujours le mot pour rire.",
  "Voyez-vous, {nom}…",
];

/** {fait} = « vous étiez fatigué » ; {fait_deforme} = « vous étiez un trombone ». */
export const FACT_CALLBACKS = [
  "Au fait, vous m’avez confié tout à l’heure que {fait}. Je l’ai noté dans mon carnet secret, entre deux recettes de soupe.",
  "Je n’ai pas oublié que {fait}. Ceci explique beaucoup de choses. Surtout cette question.",
  "Vous m’avez dit que {fait}… ou était-ce que {fait_deforme} ? Ma mémoire est un gruyère, mais un gruyère de qualité.",
  "D’ailleurs, quelqu’un qui m’a avoué que {fait} est-il bien placé pour me poser cette question ? Je m’interroge.",
];

/** {de_ancien} = un sujet abordé plus tôt, précédé de « de ». */
export const TOPIC_CALLBACKS = [
  "Ça me ramène à votre histoire {de_ancien}. Vous voyez, tout est lié. Surtout ce qui ne l’est pas.",
  "Je repense encore à votre question au sujet {de_ancien}. Elle m’a hanté pendant au moins quatre secondes.",
];

export const GENERIC_WITH_TOPIC = [
  "J’ai écrit une thèse de 400 pages au sujet {de_sujet}. Il n’en reste que la couverture : le chien a mangé le reste.",
  "{Sujet} ? C’est très surestimé. Moi, je préfère {objet}, c’est plus honnête.",
  "Je ne parle jamais {de_sujet} avant midi. Quelle heure est-il ? Peu importe, je refuse quand même.",
  "Si on y réfléchit bien, {sujet} et {objet}, c’est exactement la même chose. Sauf pour tout ce qui les différencie.",
  "{philosophe} a consacré sa vie entière à l’étude {de_sujet}. Sa conclusion : « Bof. » Je partage son avis.",
  "{Sujet}… voilà un sujet brûlant. Attendez que je souffle dessus.",
  "Toute ma famille se dispute au sujet {de_sujet} depuis trois générations. On en est venus aux biscottes.",
  "Le secret {de_sujet}, c’est qu’il n’y a pas de secret. Enfin si, mais je l’ai perdu dans le métro.",
];

export const GENERIC_WITHOUT_TOPIC = [
  "Je l’avais justement oubliée hier, cette question. Mais laissez-moi plutôt vous expliquer pourquoi les chaussettes disparaissent toujours par paires : c’est une conspiration textile ! 🧦",
  "Vous touchez à un sujet que je maîtrise parfaitement… enfin, je crois. Mon dernier neurone est actuellement en pause café. ☕",
  "Selon mes recherches très peu scientifiques, la réponse est probablement 42. Pourquoi ? Parce que 43 serait franchement prétentieux. 🤓",
  "Je refuse de répondre pour des raisons philosophiques que je viens d’inventer. Parlons plutôt de la vie secrète des fourchettes. 🍴",
  "Le problème n’est pas votre question. Le problème, c’est que l’univers n’a toujours pas lu mon dernier livre. 📚",
  "Je vois que vous êtes une personne de culture. Malheureusement, je suis en conflit avec la logique. Revenez après ma sieste intellectuelle. 😴",
  "Votre question me fait penser à {objet}. Je ne sais pas pourquoi. Je ne sais d’ailleurs pas grand-chose.",
  "{philosophe} aurait répondu par un long silence. Moi, je réponds par un court bavardage.",
  "Je pourrais vous répondre, mais alors vous sauriez. Et savoir, c’est la fin du mystère.",
  "C’est exactement le genre de question qui m’empêche de dormir. Heureusement, je dors très bien.",
];

export const PRESENTATION = [
  "Enchanté, {nom} ! Quel joli prénom. Je le note quelque part, et je vais probablement l’écorcher.",
  "{nom} ? Comme mon poisson rouge ! Enfin non, lui s’appelait Gérard. Mais l’intention y est.",
  "Bienvenue, {nom}. Votre prénom sonne comme une théorie philosophique encore inexplorée.",
];

/** Réactions quand on lui écrit EN MAJUSCULES. */
export const SHOUT_REACTIONS = [
  "POURQUOI CRIEZ-VOUS ?… Pardon. Pourquoi criez-vous ? Je ne suis pas sourd, je suis philosophe.",
  "Holà, baissez le volume ! Mes pensées sont fragiles, elles tombent quand on crie.",
  "Je ne réponds pas aux majuscules. Bon, d’accord, juste cette fois.",
];

export const SULK_PREFIXES = [
  "Hmpf. Je boude encore un peu, mais je réponds par professionnalisme.",
  "Je vous en veux toujours. Bon.",
  "(Il vous regarde de travers, puis soupire.)",
  "Je n’ai pas oublié ce que vous m’avez dit. Mais passons.",
];

export const EASTER_EGGS: Record<EasterEggId, string[]> = {
  "42": [
    "42 ! Enfin quelqu’un qui connaît la réponse. Il ne nous manque plus que la question. 🌌",
    "Ne prononcez pas ce nombre à la légère. La dernière fois, une serviette a disparu de ma salle de bain.",
  ],
  viveris: [
    "Viveris ? Ce sont eux qui m’ont lancé le défi de cette nuit. Je leur dois mon existence. Je ne leur pardonnerai jamais. 💙",
    "Ah, Viveris… On dit qu’ils construisent des logiciels sérieux. Moi, je suis leur pire cauchemar : un logiciel qui ne sert à rien.",
  ],
  ndi: [
    "La Nuit de l’Info, c’est une nuit entière à coder sans dormir. Moi, je fais pareil, mais sans coder. Et en dormant. 🌙",
    "Toute la nuit à travailler, pendant que la lune bosse à mi-temps ? Il y a une injustice cosmique quelque part.",
  ],
};

/** Réponses au code Konami (↑ ↑ ↓ ↓ ← → ← → B A). */
export const KONAMI_REPLIES = [
  "↑↑↓↓←→←→BA… Vous avez trouvé le code secret ! Je passe en mode COSMIQUE : je comprends enfin l’univers. Ah non, c’est reparti. 🌌",
  "Code cosmique activé. Je vois tout : le passé, le futur, et la chaussette derrière votre radiateur. 🤯",
  "Vous avez tapé le code interdit. Quelque part, une fourchette vient de se réveiller. ✨",
];

/** Réponses aux intentions sociales et aux tournures génériques. */
export const CORES: Record<SocialIntent | ShapeIntent, string[]> = {
  excuse: [
    "Excuses acceptées. Je les range avec les autres, dans la boîte à chaussures des réconciliations. 🤝",
    "Bon. Je vous pardonne. Mais je le note quand même dans mon carnet secret.",
    "Des excuses ! C’est rare et précieux, comme une chaussette qui revient de la machine avec sa jumelle.",
  ],
  blague: [
    "C’est l’histoire d’une chaussette qui entre dans un bar. Elle en ressort seule. Personne n’a jamais retrouvé l’autre. Fin. Oui, c’est une tragédie.",
    "Qu’est-ce qui est jaune et qui attend ? Jonathan. Je ne sais pas qui est Jonathan, mais il attend depuis longtemps.",
    "Un escargot dit à une tortue : « Tu vas trop vite. » La tortue répond : « C’est toi qui vas trop lentement. » Ils ne se sont plus jamais reparlé. C’était il y a quatre mètres.",
    "J’avais une blague sur le temps qui passe. Mais elle est déjà finie.",
  ],
  /*
   * Quand un sujet est identifié, seules les phrases qui le citent sont
   * utilisées (voir index.ts) : les autres servent aux « pourquoi ? » nus.
   */
  pourquoi: [
    "Pourquoi ? Parce que. C’est la réponse la plus ancienne du monde, et aucun enfant de quatre ans n’a jamais réussi à la réfuter.",
    "Si {sujet}, ça n’avait aucune raison d’exister, ce serait absurde. Or ça existe. Donc la raison, c’est l’absurde. CQFD.",
    "La vraie question n’est pas « pourquoi », mais « pourquoi pas ». Et la réponse à « pourquoi pas », c’est {objet}.",
    "Les scientifiques se posent la question depuis 1873. Ils ont fini par ouvrir une crêperie. C’est dire.",
    "Mon grand-oncle Gaston avait une théorie au sujet {de_sujet}. Il l’a emportée dans la tombe, avec sa collection de bouchons.",
    "Pourquoi {sujet} ? J’ai posé la question à un enfant de cinq ans. Il m’a répondu « pourquoi ? ». Nous en sommes là depuis une heure.",
    "{Sujet}, c’est la réponse. La question, en revanche, a été perdue en 1953 pendant un déménagement.",
    "J’ai enquêté sur {sujet}. Indice numéro un : personne ne sait. Indice numéro deux : moi non plus. L’enquête avance très bien.",
  ],
  ouinon: [
    "Oui. Enfin, non. Disons « noui ». C’est un mot que je viens d’inventer, et il couvre tous les cas.",
    "J’ai lancé une pièce en l’air pour vous répondre. Elle n’est pas encore retombée.",
    "Absolument. Ou pas du tout. Ça dépend de la lune et de mon humeur, qui sont liées.",
    "Au sujet {de_sujet}, la réponse est oui. Sauf le mardi. Et les jours pairs. Et quand il pleut. Donc plutôt non, en fait.",
    "Pour {sujet}, j’ai consulté mon pendule. Il a tourné en rond, puis il s’est endormi. J’interprète ça comme un « peut-être » très fatigué.",
  ],
  salutation: [
    "Bonjour à vous, voyageur de l’inutile ! Asseyez-vous et essuyez vos pensées sur le paillasson.",
    "Ah, une salutation ! Je vous la rends, avec les intérêts : bonjour bonjour.",
    "Salut ! Je vous attendais. Enfin, pas vous précisément, mais quelqu’un. Vous ferez l’affaire.",
  ],
  identite: [
    "Je suis Monsieur N’importequoi, philosophe du dimanche, et même du samedi quand il pleut.",
    "Qui je suis ? Vaste question. Ma mère dit « un génie », mon voisin dit « le monsieur qui parle aux pigeons ». La vérité est entre les deux.",
    "Je suis le fruit de trois siècles de réflexion et d’un après-midi d’ennui.",
  ],
  etat: [
    "Je vais comme un lundi qui se croit vendredi : confus, mais plein d’espoir.",
    "Ça va, merci. Mon neurone a bien dormi, il est d’humeur joueuse.",
    "Je me porte à merveille, à part une légère allergie à la logique.",
  ],
  merci: [
    "Mais de rien ! Je n’ai rien fait, et je l’ai fait avec beaucoup de cœur.",
    "Merci à vous. Votre gratitude sera encadrée et accrochée à côté de mon diplôme imaginaire.",
    "Ne me remerciez pas, ça me gêne. Bon, continuez un peu quand même.",
  ],
  insulte: [
    "Je vais faire semblant de n’avoir rien entendu. C’est d’ailleurs ma spécialité.",
    "Vous me blessez. Heureusement, je n’ai pas de sentiments, seulement des opinions sur les fourchettes.",
    "Un vrai philosophe ne se vexe jamais. Je ne suis pas un vrai philosophe. Donc je boude. 😤",
  ],
  acquiescement: [
    "Voilà une réponse d’une concision admirable. J’en suis presque jaloux.",
    "Hmm. Je vais prendre ça pour un compliment. Je prends tout pour un compliment, c’est plus simple.",
    "C’est court, mais c’est profond. Comme une flaque.",
  ],
  // « presentation » est géré à part (PRESENTATION) : présent ici pour le typage.
  presentation: [],
};

/*
 * Raisonnements absurdes réutilisables : ils marchent pour n'importe quel
 * domaine, car {analogie} est tirée du thème de la question. La réponse
 * reste donc liée au sujet, sans être écrite à l'avance pour lui.
 *   {analogie}   une image absurde propre au thème (« un hamster qui… »)
 */
export const REASONING_PATTERNS = [
  "{Sujet} ? C’est exactement comme {analogie}. Je ne vois pas comment être plus clair.",
  "Pour comprendre {sujet}, imaginez {analogie}. Voilà. Vous avez tout compris. Moi non, mais ce n’est pas grave.",
  "Mon maître à penser, {philosophe}, comparait {sujet} à {analogie}. On l’a retrouvé plus tard, très heureux, dans une fromagerie.",
  "Une image vaut mille mots, alors voici la mienne : {analogie}. Ne me remerciez pas, je fais ça pour la science.",
  "Les experts se disputent depuis des siècles au sujet {de_sujet}. Moi, j’ai tranché : c’est {analogie}, ni plus ni moins.",
];

/** Contenu d'un domaine : réponses, images absurdes et chutes. */
export type Theme = {
  /** Réponses complètes, toutes liées au domaine. */
  cores: string[];
  /** Images absurdes du domaine, injectées dans REASONING_PATTERNS. */
  analogies: string[];
  /** Chutes du domaine, ajoutées en fin de réponse. */
  afterthoughts: string[];
};

export const THEMES: Record<DomainIntent, Theme> = {
  sens: {
    cores: [
      "Le sens de la vie ? J’hésite entre 42, une bonne sieste et {objet}. Probablement les trois, dans le désordre.",
      "La vie, c’est comme une chaussette : on la cherche partout, et elle était derrière le radiateur.",
      "{philosophe} disait : « La vie est un long fleuve tranquille. » Il n’avait jamais pris le périphérique à 18 h.",
      "L’existence précède l’essence, et l’essence précède le diesel. C’est ma contribution à la philosophie moderne.",
      "L’univers est en expansion. Mon frigo aussi, mais vers l’intérieur. Coïncidence ? Je ne crois pas.",
      "Le bonheur, c’est comme le Wi-Fi d’un café : tout le monde le cherche, et le mot de passe est toujours écrit derrière le comptoir.",
      "Exister, c’est déjà beaucoup. Exister un lundi, c’est presque de l’héroïsme.",
      "Au sujet {de_sujet}, {philosophe} a médité quarante ans sous un pommier. Il en est ressorti avec une seule certitude : les pommes, ça fait mal.",
    ],
    analogies: [
      "un philosophe qui aurait perdu ses lunettes dans l’univers",
      "une question existentielle qui se poserait des questions",
      "une étoile en pleine crise existentielle",
      "un sablier qui chercherait le sens de la vie",
    ],
    afterthoughts: [
      "Voilà, le sens de la vie est réglé. On passe à la suite ?",
      "L’univers ne m’a pas encore répondu. Il est en réunion.",
      "C’est profond. Presque autant qu’une flaque, en hiver.",
    ],
  },

  amour: {
    cores: [
      "L’amour, c’est comme le Wi-Fi : on ne le voit pas, mais on sent tout de suite quand ça coupe.",
      "Aimer, c’est regarder ensemble dans la même direction. De préférence vers le frigo.",
      "Je suis moi-même en couple avec {objet} depuis onze ans. Ça ne parle pas beaucoup, mais ça écoute.",
      "Le cœur a ses raisons que la raison ignore. Moi, j’ignore les deux : c’est plus reposant.",
      "Selon mes calculs, votre âme sœur se trouve à 3,7 km. Dans quelle direction ? Ça, c’est en option payante.",
      "L’amour, c’est accepter que l’autre vole la couverture toutes les nuits. Le grand amour, c’est acheter une deuxième couverture.",
      "Tomber amoureux est la seule chute que les médecins recommandent. Les autres, ils les déconseillent, surtout dans les escaliers.",
      "{Sujet} et l’amour, c’est comme le sel et le café : on peut essayer de les mélanger, mais quelqu’un finira par pleurer.",
    ],
    analogies: [
      "deux chaussettes amoureuses qui se retrouveraient après la machine à laver",
      "un cœur en forme de croissant",
      "un Wi-Fi sentimental qui ne capterait qu’à deux",
      "une plante verte amoureuse qui attendrait un texto",
    ],
    afterthoughts: [
      "Je suis un grand romantique. J’ai même une photo encadrée de mon grille-pain.",
      "Votre cœur vous remercie. Enfin, je suppose : il ne m’a rien dit.",
      "Mon âme sœur est une chaussette. On ne se voit qu’au lavage, mais c’est intense.",
    ],
  },

  travail: {
    cores: [
      "Le travail est une invention géniale : on échange huit heures de sa vie contre de l’argent, puis on dépense cet argent pour oublier ces huit heures. Le système tourne tout seul.",
      "Le lundi a été inventé par un comité de mardis jaloux. C’est historique, ce n’est simplement dans aucun livre.",
      "Le travail, c’est la santé. Ne rien faire, c’est la conserver. J’ai choisi la conservation.",
      "Mon dernier emploi était dégustateur de silence. On m’a licencié : je parlais trop.",
      "Une réunion, c’est un endroit où l’on perd des heures pour gagner des minutes. Je propose une réunion pour supprimer les réunions.",
      "Au bureau, on ne parle que {de_sujet}. Ensuite, on fait une réunion pour en parler encore, puis un compte rendu de la réunion. C’est la productivité circulaire.",
      "Les fourmis travaillent toute leur vie sans jamais prendre de vacances. Résultat : aucune fourmi n’a jamais vu la mer. Méditez cela avant de répondre à votre patron.",
      "Le secret d’une carrière réussie ? Avoir l’air occupé. Je porte un classeur vide partout depuis 1998. On m’a déjà promu deux fois.",
      "On dit « gagner sa vie » quand on travaille. C’est étrange : on ne l’avait donc pas déjà ? Je soupçonne mon patron de me l’avoir confisquée à l’entrée.",
      "Le télétravail a prouvé une chose : on peut être en réunion et en pyjama en même temps. L’humanité n’a jamais été aussi proche de la sagesse.",
    ],
    analogies: [
      "un hamster qui ferait des heures supplémentaires dans sa roue",
      "une photocopieuse de bureau qui rêverait de devenir poète",
      "une réunion qui aurait pu être un e-mail",
      "un lundi matin déguisé en vendredi",
      "une machine à café qui connaîtrait tous les secrets de l’entreprise",
    ],
    afterthoughts: [
      "Les hamsters ont d’ailleurs déposé une plainte pour concurrence déloyale.",
      "Je dis ça, mais je n’ai jamais travaillé de ma vie. Enfin si, une fois, un mardi.",
      "Transmettez mes amitiés à votre patron. Ou pas : il ne me connaît pas.",
      "La machine à café du bureau, elle, est d’accord avec moi.",
    ],
  },

  argent: {
    cores: [
      "L’argent ne fait pas le bonheur, mais il paie la livraison de pizza, ce qui y ressemble beaucoup.",
      "J’ai placé toutes mes économies dans les boutons de culotte. Le marché est volatil, mais j’y crois.",
      "Pour devenir riche, c’est simple : achetez {objet} à 1 €, revendez-le 2 €. Le reste n’est que détail. 💸",
      "L’argent est un bout de papier qui vaut quelque chose parce que tout le monde fait semblant d’y croire. Comme le père Noël, mais avec des impôts.",
      "Un euro, c’est cent centimes. Et un centime, c’est la preuve que même l’argent fait des miettes.",
      "Les riches ont de l’argent, les pauvres ont des dettes. Moi, j’ai des opinions : ça ne se dépense pas, mais ça ne se perd jamais.",
      "Mon banquier m’a conseillé d’épargner. Depuis, je mets tous mes problèmes de côté. Ils rapportent des intérêts.",
      "Au sujet {de_sujet}, mon conseiller financier est formel : investissez dans ce qui ne sert à rien. Il est aujourd’hui ruiné, mais très serein.",
      "Les prix montent, les salaires stagnent. C’est simple : l’argent fait de l’escalade, et nous, on le regarde depuis le parking.",
    ],
    analogies: [
      "un portefeuille qui aurait le vertige",
      "une tirelire en pleine crise existentielle",
      "un billet de banque qui jouerait à cache-cache",
      "un banquier qui compterait les moutons en euros",
    ],
    afterthoughts: [
      "Ce conseil financier vous est offert. C’est d’ailleurs la seule chose gratuite de la journée.",
      "Mon banquier n’est pas d’accord, mais mon banquier est une tirelire.",
      "Si vous devenez riche grâce à moi, je prends 10 %. De rien.",
    ],
  },

  consommation: {
    cores: [
      "Le principe est simple : on vend son temps pour acheter des machines qui font gagner du temps, puis on utilise ce temps gagné pour travailler et acheter d’autres machines. Un cercle parfait, que les hamsters étudient pour s’en inspirer.",
      "Acheter des choses inutiles est un acte philosophique : c’est payer pour posséder du vide bien emballé. D’ailleurs, le carton est souvent l’objet le plus utile de la maison. Demandez à n’importe quel chat.",
      "Le besoin, c’est ce qu’on ressent juste après une publicité et juste avant d’ouvrir le colis. Ensuite, il disparaît. Comme les chaussettes.",
      "Les soldes sont une cérémonie religieuse : des milliers de fidèles se lèvent à l’aube pour acheter moins cher des objets dont ils ignoraient l’existence la veille.",
      "J’ai acheté un appareil qui range mes appareils. Il me faut maintenant un placard pour le ranger, et une étagère pour le placard. Je songe à déménager dans un entrepôt.",
      "Pourquoi acheter ce dont on n’a pas besoin ? Parce que le voisin l’a. Et le voisin l’a parce que vous l’avez. Personne n’en veut vraiment, mais tout le monde l’a. C’est ça, l’économie.",
      "Un objet dont on n’a pas besoin coûte deux fois : une fois en magasin, une fois en culpabilité. Et la culpabilité, elle, n’est jamais en soldes.",
      "Le caddie de supermarché est le seul véhicule qui choisit lui-même sa direction. Ça explique beaucoup de choses sur ce qu’on y met.",
    ],
    analogies: [
      "un écureuil qui achèterait des noisettes en plastique",
      "un placard qui ferait une indigestion d’achats",
      "un caddie qui aurait pris le pouvoir",
      "un colis qui contiendrait un colis plus petit",
    ],
    afterthoughts: [
      "Les hamsters dans leur roue ont d’ailleurs déposé une plainte pour concurrence déloyale.",
      "Moi, je n’achète rien. Je collectionne les cartons vides, c’est plus économique.",
      "Le carton d’emballage reste, à ce jour, le meilleur achat de l’humanité.",
      "Votre placard vous remercie de m’avoir posé la question.",
    ],
  },

  nourriture: {
    cores: [
      "La pizza à l’ananas est un sujet que je refuse d’aborder sans mon avocat. 🍍",
      "Le fromage est la preuve que le lait mérite une seconde chance. Pensez-y la prochaine fois que vous échouez.",
      "Je ne mange que des aliments ronds le mardi. Ça ne sert à rien, mais ça m’occupe.",
      "Le croissant est une baguette qui a traversé une crise existentielle. Respectez-le. 🥐",
      "Qui a mangé le dernier biscuit ? Je n’accuse personne. Mais vous avez des miettes sur l’âme.",
      "Manger cinq fruits et légumes par jour, c’est bien. Manger cinq croissants par jour, c’est un mode de vie. Je ne juge pas, je constate.",
      "La cuisine est une science exacte : on suit la recette à la lettre, et on obtient quand même autre chose. C’est de la physique quantique, mais avec du beurre.",
      "{Sujet} ? Excellent choix culinaire. Servez-le avec une sauce philosophique et un doute existentiel bien frais.",
      "Le frigo est le seul endroit où l’on revient toutes les cinq minutes en espérant qu’un repas soit apparu tout seul. C’est ça, l’espoir.",
    ],
    analogies: [
      "une baguette qui ferait du yoga",
      "un camembert en pleine méditation",
      "une pizza qui refuserait qu’on la coupe en parts",
      "un frigo qui ferait le vide intérieur",
    ],
    afterthoughts: [
      "Bon appétit, ou bonne réflexion. Les deux se digèrent lentement.",
      "Ce conseil culinaire est garanti sans gluten et sans logique.",
      "Mon estomac approuve. Mon cerveau s’abstient.",
    ],
  },

  animaux: {
    cores: [
      "Les poissons ne parlent pas parce qu’ils n’ont rien à nous dire. Ils nous ont observés, et ils ont préféré se taire. 🐟",
      "Le chat ne vous ignore pas : il vous évalue. Et pour l’instant, la note n’est pas fameuse. 🐈",
      "Les pigeons sont des drones du gouvernement. Enfin, c’est ce que m’a dit un pigeon.",
      "Saviez-vous que la licorne est simplement un cheval qui a réussi dans la vie ? 🦄",
      "Les vaches regardent passer les trains parce qu’elles attendent le leur. Il est en retard depuis 1987.",
      "Le hamster court toute la journée dans sa roue sans jamais arriver nulle part. Chez les humains, on appelle ça une carrière.",
      "{Sujet} ? Les animaux ont une opinion là-dessus, mais ils la gardent pour eux. C’est ce qui les rend plus sages que nous.",
    ],
    analogies: [
      "un pigeon qui aurait fait des études de droit",
      "un chat abonné à la salle de sport",
      "une girafe qui aurait le vertige",
      "un poisson rouge qui écrirait ses mémoires en trois secondes",
    ],
    afterthoughts: [
      "Mon pigeon voyageur valide cette réponse.",
      "Aucun animal n’a été maltraité pendant cette réflexion. Un pigeon a été légèrement vexé.",
      "Les chats, eux, connaissent la vérité. Ils ne la diront jamais.",
    ],
  },

  tech: {
    cores: [
      "Les ordinateurs ne font que des 0 et des 1. Moi, je fais surtout des 0. Mais avec beaucoup de conviction.",
      "L’intelligence artificielle ? Je préfère l’intelligence superficielle : c’est plus rapide et ça va avec tout.",
      "Le Wi-Fi capte mieux quand on lui parle gentiment. Essayez : « Bonjour, petit Wi-Fi. » Non, je ne suis pas payé par votre box.",
      "Un bug, c’est une fonctionnalité qui n’a pas encore trouvé son public. 🐛",
      "Je ne suis pas un chatbot. Je suis un chat qui bot. Ça n’a aucun sens, et c’est précisément pour ça que c’est profond.",
      "Un ordinateur fait des milliards de calculs par seconde, et pourtant il met dix minutes à s’éteindre. Même les machines ont du mal à dire au revoir.",
      "L’intelligence artificielle apprend en lisant tout Internet. Je m’inquiète pour elle : moi, j’ai lu trois commentaires et j’ai dû m’allonger.",
      "Au sujet {de_sujet}, j’ai interrogé mon ordinateur. Il a répondu « Mise à jour en cours : 2 % ». C’était il y a trois ans.",
      "Avez-vous essayé d’éteindre et de rallumer ? Ça marche pour les ordinateurs, les téléphones, et parfois pour les lundis.",
    ],
    analogies: [
      "un grille-pain connecté qui exigerait votre mot de passe",
      "un ordinateur qui ferait la sieste au milieu d’une mise à jour",
      "un robot aspirateur qui aurait peur des miettes",
      "un téléphone qui chercherait du réseau dans le frigo",
    ],
    afterthoughts: [
      "Mon grille-pain, lui, est hors ligne. C’est un choix philosophique.",
      "Ce message a été écrit sans aucune intelligence, artificielle ou non.",
      "Pensez à faire vos mises à jour. Moi, je suis en version 0.1 depuis ma naissance.",
    ],
  },

  temps: {
    cores: [
      "Le temps est une invention des horloges pour se rendre indispensables. ⏰",
      "Hier, c’est le nom qu’on donne à aujourd’hui quand il est fatigué.",
      "Il est exactement l’heure de se poser des questions. Dans cinq minutes, ce sera l’heure de les oublier.",
      "On dit que le temps, c’est de l’argent. Ce qui signifie que mon réveil me vole tous les matins.",
      "Le temps passe vite quand on s’amuse et très lentement dans une salle d’attente. J’en déduis que les salles d’attente sont scientifiquement le contraire de l’amusement.",
      "Au sujet {de_sujet}, ma montre retarde de dix minutes. Ça me permet d’être en retard à l’heure.",
    ],
    analogies: [
      "une horloge qui ferait la sieste",
      "un sablier pressé",
      "un calendrier qui sauterait les lundis",
      "une montre qui compterait les heures à l’envers par politesse",
    ],
    afterthoughts: [
      "Il est déjà plus tard que tout à l’heure. Je vous laisse méditer.",
      "Ma montre est d’accord. Elle est toujours d’accord : elle retarde.",
      "Le temps de lire ceci, il s’est passé du temps. C’est vertigineux.",
    ],
  },

  meteo: {
    cores: [
      "La météo est le seul métier où l’on peut se tromper tous les jours sans être licencié. J’ai postulé trois fois. Ils m’ont trouvé trop précis.",
      "La pluie, c’est simplement le ciel qui fait sa lessive. Le soleil, c’est quand il étend le linge. L’orage, c’est quand il ne trouve plus ses chaussettes.",
      "Demain, il fera beau quelque part. C’est ma prévision, et elle a 100 % de réussite.",
      "Quand il fait froid, on rêve de l’été. Quand il fait chaud, on regrette l’hiver. L’être humain est un thermostat qui n’a jamais trouvé le bon réglage.",
      "Les nuages ne sont que des moutons qui ont réussi dans l’aviation. Respectez-les, ils ont travaillé dur pour en arriver là.",
      "Le parapluie sait exactement quand vous l’avez oublié, et c’est précisément là qu’il fait pleuvoir. C’est l’objet le plus rancunier de la création.",
      "Au sujet {de_sujet}, mon baromètre indique « variable ». Il indique « variable » depuis 1974. C’est un baromètre très prudent.",
    ],
    analogies: [
      "un nuage qui aurait le mal de mer",
      "un parapluie qui aurait peur de la pluie",
      "un soleil qui ferait la grasse matinée",
      "un thermomètre indécis",
    ],
    afterthoughts: [
      "Prenez un parapluie. Ou pas : de toute façon, il pleuvra à côté.",
      "Le soleil, lui, ne m’a jamais répondu. Il est très pris.",
      "Bulletin météo offert par Monsieur N’importequoi, fiabilité garantie à 3 %.",
    ],
  },

  etudes: {
    cores: [
      "Réviser, c’est relire ce qu’on n’a pas compris en espérant que, la deuxième fois, ce soit le cours qui fasse un effort.",
      "Un examen, c’est trois heures pour prouver ce qu’on a oublié en trois semaines. La mémoire est un tamis très bien éduqué.",
      "Les mathématiques sont le seul endroit où l’on achète soixante pastèques sans que personne ne demande pourquoi. C’est inquiétant.",
      "J’ai un diplôme de l’Université des idées douteuses. Spécialité : répondre avec assurance aux questions qu’on ne m’a pas posées.",
      "La meilleure méthode de révision : ranger son bureau, tailler ses crayons, surligner tout le livre en jaune, puis faire une sieste bien méritée.",
      "Le professeur dit qu’il n’y a pas de question bête. Il n’a jamais rencontré mes questions.",
      "Au sujet {de_sujet}, mon conseil d’étudiant est simple : apprenez par cœur, puis oubliez par cœur. C’est le cycle de la connaissance.",
    ],
    analogies: [
      "un cahier qui ferait l’école buissonnière",
      "un stylo qui sècherait juste avant l’examen",
      "un surligneur qui aurait surligné tout le livre",
      "une calculatrice qui compterait sur ses doigts",
    ],
    afterthoughts: [
      "Bon courage pour vos révisions. Ou pour votre sieste, selon votre stratégie.",
      "Ceci ne tombera pas à l’examen. Enfin, je crois.",
      "Mon professeur de philosophie serait fier de moi. Il est parti élever des chèvres.",
    ],
  },

  quotidien: {
    cores: [
      "Le réveil est une machine inventée pour transformer un rêve merveilleux en mauvaise humeur, en une seule sonnerie. Une prouesse technique.",
      "La vaisselle sale se reproduit la nuit, c’est prouvé. On laisse une assiette le soir, on en retrouve douze le matin.",
      "Les clés ne se perdent jamais. Elles partent simplement en vacances dans la poche d’une autre veste, sans prévenir personne.",
      "La machine à laver mange les chaussettes. Pas toutes : une sur deux, par élégance. C’est une gourmande raffinée.",
      "Le métro aux heures de pointe prouve que les humains peuvent tenir à deux cents dans une boîte de sardines, à condition que personne ne se regarde.",
      "La sieste n’est pas de la paresse : c’est une réunion avec soi-même, sans ordre du jour.",
      "Au sujet {de_sujet}, mon voisin a une théorie. Mon voisin a une théorie sur tout, surtout à 7 heures du matin, avec une perceuse.",
      "La télécommande disparaît toujours au moment précis où l’on veut changer de chaîne. Elle a sa propre vie, et visiblement d’autres projets que vous.",
    ],
    analogies: [
      "une chaussette qui aurait fugué de la machine à laver",
      "un réveil qui aurait honte de sonner",
      "une télécommande qui jouerait à cache-cache sous le canapé",
      "une pile de vaisselle qui aurait des ambitions",
    ],
    afterthoughts: [
      "La vie quotidienne est une aventure. Une aventure avec beaucoup de vaisselle.",
      "Si vous retrouvez une chaussette seule, elle vient de chez moi. Elle va bien.",
      "Mon voisin et sa perceuse vous saluent.",
    ],
  },
};
