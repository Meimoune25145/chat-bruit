import { normalize, singular } from "./text";
import type { DomainIntent, EasterEggId, IntentId } from "./types";

/*
 * Syntaxe des mots-clés (déjà normalisés : minuscules, sans accents) :
 *   "lundi"            mot exact (le pluriel « lundis » est aussi reconnu)
 *   "travail*"         racine : travail, travailler, travaillent, travailleur…
 *   "sens de la vie"   expression exacte
 */
type IntentDefinition = {
  id: IntentId;
  /** Mots-clés forts : 1 point chacun. */
  keywords: string[];
  /** Mots-clés faibles, trop courants pour décider seuls : 0,4 point. */
  weak?: string[];
  /** Débuts de phrase qui signalent une tournure (0,3 point). */
  startsWith?: string[];
  /** Ne s'applique qu'aux messages courts (en nombre de mots). */
  maxWords?: number;
  /** Ne compte que si le message s'adresse à Monsieur (court, ou « tu es… »). */
  addressed?: boolean;
};

const STRONG = 1;
const WEAK = 0.4;
/** Plus faible qu'un mot-clé faible : un vrai domaine l'emporte toujours. */
const SHAPE = 0.3;

/** Tournures qui visent l'interlocuteur. */
const ADDRESS_PHRASES = ["tu es", "t es", "vous etes", "espece de", "t as l air", "tu fais", "vous faites"];

/**
 * Ordre = priorité en cas d'égalité de score. Les intentions sociales passent
 * en premier, puis les domaines, puis les tournures génériques.
 */
const INTENTS: IntentDefinition[] = [
  // — Sociales —
  { id: "excuse", keywords: ["pardon", "desole", "desolee", "excuse", "excusez", "je m excuse"] },
  {
    id: "blague",
    keywords: ["blague*", "drole", "fais moi rire", "faites moi rire", "humour", "rigoler", "marrant"],
  },
  {
    id: "insulte",
    keywords: ["nul", "nulle", "idiot*", "tu es bete", "t es bete", "vous etes bete", "stupide*", "debile*", "imbecile*", "naze", "con", "conne", "abruti*", "ridicule"],
    addressed: true,
  },
  {
    id: "identite",
    keywords: ["qui es tu", "t es qui", "tu es qui", "qui etes vous", "vous etes qui", "ton nom", "votre nom", "comment tu t appelle", "comment vous appelez"],
  },
  { id: "etat", keywords: ["ca va", "comment vas", "comment allez", "la forme", "tu vas bien", "vous allez bien"] },
  { id: "salutation", keywords: ["bonjour", "salut", "coucou", "hello", "bonsoir", "hey", "yo", "wesh"], maxWords: 5 },
  { id: "merci", keywords: ["merci", "thanks", "trop gentil", "c est gentil"] },
  {
    id: "acquiescement",
    keywords: ["ok", "oui", "non", "d accord", "mouais", "bof", "ah", "hmm", "mdr", "lol", "ouais", "super", "cool"],
    maxWords: 3,
  },

  // — Domaines —
  {
    id: "consommation",
    keywords: ["achet*", "achat*", "consomm*", "shopping", "magasin*", "solde", "soldes", "publicite*", "pub", "marque", "marques", "supermarche*", "commander", "colis", "objet", "objets", "gadget*"],
    weak: ["besoin", "besoins", "inutile*", "choses", "truc", "trucs", "acquerir"],
  },
  {
    id: "argent",
    keywords: ["argent", "riche*", "fortune", "sou", "sous", "euro", "euros", "salaire*", "payer", "paie", "paye", "banque*", "banquier*", "loto", "million*", "milliard*", "pauvre*", "econom*", "credit*", "impot*", "prix", "dette*", "facture*", "inflation", "budget*", "epargn*"],
    weak: ["cher", "chere", "chers", "couter", "coute", "coutent"],
  },
  {
    id: "travail",
    keywords: ["travail*", "boulot", "lundi", "patron*", "job", "jobs", "reunion*", "bureau", "bureaux", "collegue*", "entreprise*", "stage", "stagiaire*", "emploi*", "carriere*", "metier*", "retraite*", "teletravail", "chomage", "boss", "manager*"],
    weak: ["chef", "chefs", "heures sup"],
  },
  {
    id: "etudes",
    keywords: ["examen*", "partiel*", "revis*", "etudi*", "etude", "etudes", "ecole*", "universite*", "fac", "bac", "lycee*", "college", "professeur*", "prof", "profs", "cours", "devoirs", "diplome*", "math", "maths", "mathematique*", "apprendre", "lecon*", "classe"],
    weak: ["note", "notes", "reussir", "echouer"],
  },
  {
    id: "meteo",
    keywords: ["meteo", "pluie*", "pleut", "pleuvoir", "pleuvra", "soleil", "neige*", "orage*", "nuage*", "vent", "climat*", "canicule", "parapluie*", "quel temps", "temps fera", "temps fait", "fera t il beau", "beau temps", "mauvais temps", "il fait beau", "il fait froid", "il fait chaud", "temperature*", "grele", "brouillard", "tempete*"],
    weak: ["froid", "chaud", "chaleur", "hiver", "saison*", "ciel"],
  },
  {
    id: "temps",
    keywords: ["heure", "heures", "horloge*", "minute*", "seconde", "secondes", "demain", "hier", "futur", "aujourd hui", "annee*", "retard*", "le temps passe", "calendrier*", "vieillir", "sablier"],
    weak: ["temps", "passe", "montre", "age", "vieux", "jour", "jours"],
  },
  {
    id: "quotidien",
    keywords: ["reveil*", "vaisselle", "chaussette*", "lessive", "linge", "machine a laver", "metro", "bus", "embouteillage*", "bouchons", "voisin*", "menage", "douche", "sieste", "telecommande*", "quotidien*", "routine", "ranger", "rangement", "dormir", "sommeil", "matin", "perdre", "perds", "perd", "trouve pas"],
    weak: ["cle", "cles", "lit", "maison", "appartement", "courses", "lever"],
  },
  {
    id: "sens",
    keywords: ["sens de la vie", "existence", "exister", "bonheur", "heureux", "heureuse", "univers", "philosophi*", "verite", "destin", "mourir", "pourquoi vivre", "sens a la vie"],
    weak: ["vie", "mort", "humanite"],
  },
  {
    id: "amour",
    keywords: ["amour*", "aimer", "amoureu*", "coeur", "couple*", "celibat*", "crush", "mariage*", "marier", "bisou*", "rupture*", "relation amoureuse", "ame soeur", "seduire", "drague*", "rendez vous galant"],
    weak: ["aime", "aimes", "aimez", "copain", "copine", "rencontre*", "relation", "relations"],
  },
  {
    id: "nourriture",
    keywords: ["mang*", "pizza*", "faim", "repas", "cuisin*", "fromage*", "chocolat*", "croissant*", "cafe", "pate", "pates", "frite*", "ananas", "gateau*", "biscuit*", "legume*", "dessert*", "restaurant*", "recette*", "sandwich*", "soupe*", "diner", "dejeuner", "gouter", "frigo", "nourriture", "aliment*"],
    weak: ["boire", "soir", "midi"],
  },
  {
    id: "animaux",
    keywords: ["chat", "chats", "chaton*", "chien*", "poisson*", "oiseau*", "pigeon*", "animal", "animaux", "vache*", "licorne*", "canard*", "lapin*", "girafe*", "dinosaure*", "hamster*", "betes", "cheval", "chevaux", "fourmi*", "souris"],
  },
  {
    id: "tech",
    keywords: ["ordinateur*", "ordi", "ia", "intelligence artificielle", "robot*", "internet", "code", "coder", "bug", "bugs", "chatgpt", "telephone*", "smartphone*", "wifi", "wi fi", "informati*", "chatbot*", "bot", "programm*", "appli", "application*", "ecran*", "reseaux sociaux", "technologi*", "numerique", "logiciel*", "mise a jour", "batterie*"],
  },

  // — Tournures génériques —
  { id: "pourquoi", keywords: [], startsWith: ["pourquoi"] },
  {
    id: "ouinon",
    keywords: [],
    startsWith: ["est ce que", "est ce qu", "tu crois que", "vous croyez que", "peut on", "faut il", "peux tu", "pouvez vous"],
  },
];

const DEFINITIONS = new Map(INTENTS.map((definition) => [definition.id, definition]));

export const DOMAIN_INTENTS: ReadonlySet<IntentId> = new Set<DomainIntent>([
  "sens", "amour", "travail", "argent", "consommation", "nourriture",
  "animaux", "tech", "temps", "meteo", "etudes", "quotidien",
]);

export function isDomainIntent(intent: IntentId | null): intent is DomainIntent {
  return intent !== null && DOMAIN_INTENTS.has(intent);
}

/** Texte prêt pour la recherche de mots-clés. */
type Prepared = { words: string[]; singulars: string[]; padded: string; normalized: string };

function prepare(text: string): Prepared {
  const normalized = normalize(text);
  const words = normalized.split(" ").filter(Boolean);
  const singulars = words.map(singular);
  return {
    words,
    singulars,
    normalized,
    padded: ` ${words.join(" ")} | ${singulars.join(" ")} `,
  };
}

function matches(prepared: Prepared, keyword: string): boolean {
  if (keyword.includes(" ")) return prepared.padded.includes(` ${keyword} `);
  if (keyword.endsWith("*")) {
    const stem = keyword.slice(0, -1);
    return prepared.words.some((word) => word.startsWith(stem));
  }
  return prepared.words.includes(keyword) || prepared.singulars.includes(keyword);
}

function score(definition: IntentDefinition, prepared: Prepared): number {
  const count = (keywords: string[] | undefined) =>
    (keywords ?? []).filter((keyword) => matches(prepared, keyword)).length;

  let total = count(definition.keywords) * STRONG + count(definition.weak) * WEAK;
  if (definition.startsWith?.some((start) => prepared.normalized.startsWith(start))) {
    total += SHAPE;
  }
  return total;
}

function isAddressed(prepared: Prepared): boolean {
  return (
    prepared.words.length <= 6 ||
    ADDRESS_PHRASES.some((phrase) => prepared.padded.includes(` ${phrase} `))
  );
}

export type IntentRanking = {
  primary: IntentId;
  /** Deuxième domaine présent dans la question (pour la chute), sinon `null`. */
  secondary: IntentId | null;
};

/** Classe les intentions d'un message par score décroissant. */
export function rankIntents(text: string, introducesName: boolean): IntentRanking {
  if (introducesName) return { primary: "presentation", secondary: null };

  const prepared = prepare(text);
  const scored: { id: IntentId; score: number }[] = [];

  for (const definition of INTENTS) {
    if (definition.maxWords && prepared.words.length > definition.maxWords) continue;
    if (definition.addressed && !isAddressed(prepared)) continue;
    const value = score(definition, prepared);
    if (value > 0) scored.push({ id: definition.id, score: value });
  }

  // Tri stable : à score égal, l'ordre de priorité de INTENTS est conservé.
  scored.sort((a, b) => b.score - a.score);
  const primary = scored[0]?.id ?? "general";
  const secondary =
    scored.slice(1).find((entry) => isDomainIntent(entry.id) && entry.score >= STRONG)?.id ?? null;

  return { primary, secondary };
}

export function detectIntent(text: string, introducesName: boolean): IntentId {
  return rankIntents(text, introducesName).primary;
}

/** Une expression (ex. un sujet candidat) relève-t-elle de ce domaine ? */
export function phraseMatchesIntent(phrase: string, intent: IntentId): boolean {
  const definition = DEFINITIONS.get(intent);
  if (!definition) return false;
  const prepared = prepare(phrase);
  return [...definition.keywords, ...(definition.weak ?? [])].some((keyword) =>
    matches(prepared, keyword),
  );
}

/** Intentions pour lesquelles une intro du type « Excellente question ! » serait hors sujet. */
export const INTENTS_WITHOUT_OPENING: ReadonlySet<IntentId> = new Set([
  "presentation",
  "insulte",
  "identite",
  "etat",
  "salutation",
  "merci",
  "acquiescement",
  "excuse",
  "blague",
  "easterEgg",
]);

/** Mots secrets qui court-circuitent la conversation normale. */
export function detectEasterEgg(text: string): EasterEggId | null {
  const padded = ` ${normalize(text)} `;
  if (padded.includes(" 42 ")) return "42";
  if (padded.includes(" viveris ")) return "viveris";
  if (padded.includes(" nuit de l info ") || padded.includes(" ndi ")) return "ndi";
  return null;
}

/** Message écrit en majuscules (au moins 6 lettres, 80 % de capitales). */
export function isShouting(text: string): boolean {
  const letters = text.match(/\p{L}/gu) ?? [];
  const capitals = text.match(/\p{Lu}/gu) ?? [];
  return letters.length >= 6 && capitals.length / letters.length >= 0.8;
}
