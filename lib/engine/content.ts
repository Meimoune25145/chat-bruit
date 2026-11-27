import type { EasterEggId, IntentId } from "./types";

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

/** Réponses propres à chaque intention (hors « general » et « presentation »). */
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

export const CORES: Record<
  Exclude<IntentId, "general" | "presentation" | "easterEgg">,
  string[]
> = {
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
  pourquoi: [
    "Pourquoi ? Parce que. C’est la réponse la plus ancienne du monde, et aucun enfant de quatre ans n’a jamais réussi à la réfuter.",
    "Si {sujet}, ça n’avait aucune raison d’exister, ce serait absurde. Or ça existe. Donc la raison, c’est l’absurde. CQFD.",
    "La vraie question n’est pas « pourquoi », mais « pourquoi pas ». Et la réponse à « pourquoi pas », c’est {objet}.",
    "Les scientifiques se posent la question depuis 1873. Ils ont fini par ouvrir une crêperie. C’est dire.",
    "Mon grand-oncle Gaston avait une théorie au sujet {de_sujet}. Il l’a emportée dans la tombe, avec sa collection de bouchons.",
  ],
  sens: [
    "Le sens de la vie ? J’hésite entre 42, une bonne sieste et {objet}. Probablement les trois, dans le désordre.",
    "La vie, c’est comme une chaussette : on la cherche partout, et elle était derrière le radiateur.",
    "{philosophe} disait : « La vie est un long fleuve tranquille. » Il n’avait jamais pris le périphérique à 18 h.",
    "L’existence précède l’essence, et l’essence précède le diesel. C’est ma contribution à la philosophie moderne.",
    "L’univers est en expansion. Mon frigo aussi, mais vers l’intérieur. Coïncidence ? Je ne crois pas.",
  ],
  amour: [
    "L’amour, c’est comme le Wi-Fi : on ne le voit pas, mais on sent tout de suite quand ça coupe.",
    "Aimer, c’est regarder ensemble dans la même direction. De préférence vers le frigo.",
    "Je suis moi-même en couple avec {objet} depuis onze ans. Ça ne parle pas beaucoup, mais ça écoute.",
    "Le cœur a ses raisons que la raison ignore. Moi, j’ignore les deux : c’est plus reposant.",
    "Selon mes calculs, votre âme sœur se trouve à 3,7 km. Dans quelle direction ? Ça, c’est en option payante.",
  ],
  travail: [
    "Le lundi a été inventé par un comité de mardis jaloux. C’est historique, ce n’est simplement dans aucun livre.",
    "Le travail, c’est la santé. Ne rien faire, c’est la conserver. J’ai choisi la conservation.",
    "Mon dernier emploi était dégustateur de silence. On m’a licencié : je parlais trop.",
    "Une réunion, c’est un endroit où l’on perd des heures pour gagner des minutes. Je propose une réunion pour supprimer les réunions.",
    "Si {sujet}, ça vous fatigue, imaginez la fatigue {de_sujet} face à vous.",
  ],
  nourriture: [
    "La pizza à l’ananas est un sujet que je refuse d’aborder sans mon avocat. 🍍",
    "Le fromage est la preuve que le lait mérite une seconde chance. Pensez-y la prochaine fois que vous échouez.",
    "Je ne mange que des aliments ronds le mardi. Ça ne sert à rien, mais ça m’occupe.",
    "Le croissant est une baguette qui a traversé une crise existentielle. Respectez-le. 🥐",
    "Qui a mangé le dernier biscuit ? Je n’accuse personne. Mais vous avez des miettes sur l’âme.",
  ],
  animaux: [
    "Les poissons ne parlent pas parce qu’ils n’ont rien à nous dire. Ils nous ont observés, et ils ont préféré se taire. 🐟",
    "Le chat ne vous ignore pas : il vous évalue. Et pour l’instant, la note n’est pas fameuse. 🐈",
    "Les pigeons sont des drones du gouvernement. Enfin, c’est ce que m’a dit un pigeon.",
    "Saviez-vous que la licorne est simplement un cheval qui a réussi dans la vie ? 🦄",
    "Les vaches regardent passer les trains parce qu’elles attendent le leur. Il est en retard depuis 1987.",
  ],
  tech: [
    "Les ordinateurs ne font que des 0 et des 1. Moi, je fais surtout des 0. Mais avec beaucoup de conviction.",
    "L’intelligence artificielle ? Je préfère l’intelligence superficielle : c’est plus rapide et ça va avec tout.",
    "Le Wi-Fi capte mieux quand on lui parle gentiment. Essayez : « Bonjour, petit Wi-Fi. » Non, je ne suis pas payé par votre box.",
    "Un bug, c’est une fonctionnalité qui n’a pas encore trouvé son public. 🐛",
    "Je ne suis pas un chatbot. Je suis un chat qui bot. Ça n’a aucun sens, et c’est précisément pour ça que c’est profond.",
  ],
  temps: [
    "Le temps est une invention des horloges pour se rendre indispensables. ⏰",
    "Demain, il fera beau quelque part. C’est ma prévision, et elle a 100 % de réussite.",
    "Hier, c’est le nom qu’on donne à aujourd’hui quand il est fatigué.",
    "Il est exactement l’heure de se poser des questions. Dans cinq minutes, ce sera l’heure de les oublier.",
  ],
  argent: [
    "L’argent ne fait pas le bonheur, mais il paie la livraison de pizza, ce qui y ressemble beaucoup.",
    "J’ai placé toutes mes économies dans les boutons de culotte. Le marché est volatil, mais j’y crois.",
    "Pour devenir riche, c’est simple : achetez {objet} à 1 €, revendez-le 2 €. Le reste n’est que détail. 💸",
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
  ouinon: [
    "Oui. Enfin, non. Disons « noui ». C’est un mot que je viens d’inventer, et il couvre tous les cas.",
    "J’ai lancé une pièce en l’air pour vous répondre. Elle n’est pas encore retombée.",
    "Absolument. Ou pas du tout. Ça dépend de la lune et de mon humeur, qui sont liées.",
  ],
  acquiescement: [
    "Voilà une réponse d’une concision admirable. J’en suis presque jaloux.",
    "Hmm. Je vais prendre ça pour un compliment. Je prends tout pour un compliment, c’est plus simple.",
    "C’est court, mais c’est profond. Comme une flaque.",
  ],
};
