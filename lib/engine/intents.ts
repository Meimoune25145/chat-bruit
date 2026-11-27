import { normalize, singular } from "./text";
import type { EasterEggId, IntentId } from "./types";

type IntentDefinition = {
  id: IntentId;
  /** Mots ou expressions déjà normalisés (minuscules, sans accents). */
  keywords: string[];
  /** Débuts de phrase qui déclenchent l'intention. */
  startsWith?: string[];
  /** Ne s'applique qu'aux messages courts (en nombre de mots). */
  maxWords?: number;
};

/**
 * Ordre = priorité en cas d'égalité de score. Les sujets précis passent
 * avant les intentions génériques (« pourquoi », « est-ce que »).
 */
const INTENTS: IntentDefinition[] = [
  {
    id: "excuse",
    keywords: ["pardon", "desole", "desolee", "excuse", "excusez", "je m excuse"],
  },
  {
    id: "blague",
    keywords: ["blague", "drole", "fais moi rire", "faites moi rire", "humour", "rigoler", "marrant"],
  },
  {
    id: "insulte",
    keywords: ["nul", "idiot", "bete", "stupide", "debile", "imbecile", "naze", "ridicule", "con", "abruti", "inutile"],
  },
  {
    id: "identite",
    keywords: ["qui es tu", "t es qui", "tu es qui", "qui etes vous", "vous etes qui", "ton nom", "votre nom", "comment tu t appelle", "comment vous appelez"],
  },
  {
    id: "etat",
    keywords: ["ca va", "comment vas", "comment allez", "la forme", "tu vas bien", "vous allez bien"],
  },
  {
    id: "salutation",
    keywords: ["bonjour", "salut", "coucou", "hello", "bonsoir", "hey", "yo", "wesh"],
    maxWords: 5,
  },
  {
    id: "merci",
    keywords: ["merci", "thanks", "trop gentil", "c est gentil"],
  },
  {
    id: "acquiescement",
    keywords: ["ok", "oui", "non", "d accord", "mouais", "bof", "ah", "hmm", "mdr", "lol", "ouais", "super", "cool"],
    maxWords: 3,
  },
  {
    id: "sens",
    keywords: ["sens de la vie", "vie", "mort", "existence", "exister", "bonheur", "heureux", "univers", "philosophie", "verite", "destin"],
  },
  {
    id: "amour",
    keywords: ["amour", "aimer", "aime", "amoureux", "amoureuse", "coeur", "couple", "celibataire", "crush", "mariage", "bisou"],
  },
  {
    id: "travail",
    keywords: ["travail", "travailler", "boulot", "lundi", "patron", "chef", "job", "reunion", "bureau", "ecole", "examen", "devoir", "cours", "etude", "prof", "stage", "vacance"],
  },
  {
    id: "nourriture",
    keywords: ["manger", "pizza", "faim", "repas", "cuisine", "fromage", "chocolat", "croissant", "cafe", "pate", "frite", "ananas", "gateau", "biscuit", "boire"],
  },
  {
    id: "animaux",
    keywords: ["chat", "chien", "poisson", "oiseau", "pigeon", "animal", "animaux", "vache", "licorne", "canard", "lapin", "girafe", "dinosaure"],
  },
  {
    id: "tech",
    keywords: ["ordinateur", "ia", "intelligence artificielle", "robot", "internet", "code", "bug", "chatgpt", "telephone", "wifi", "informatique", "chatbot", "bot", "programme", "ordi"],
  },
  {
    id: "temps",
    keywords: ["heure", "temps", "meteo", "pluie", "soleil", "demain", "hier", "futur", "passe", "aujourd hui", "annee"],
  },
  {
    id: "argent",
    keywords: ["argent", "riche", "sou", "euro", "salaire", "payer", "pauvre", "banque", "loto", "million"],
  },
  {
    id: "pourquoi",
    keywords: [],
    startsWith: ["pourquoi"],
  },
  {
    id: "ouinon",
    keywords: [],
    startsWith: ["est ce que", "est ce qu", "tu crois que", "vous croyez que", "peut on", "faut il", "peux tu", "pouvez vous"],
  },
];

export function detectIntent(text: string, introducesName: boolean): IntentId {
  if (introducesName) return "presentation";

  const normalized = normalize(text);
  const words = normalized.split(" ").filter(Boolean);
  // On cherche dans le texte tel quel ET dans sa version au singulier.
  const haystack = ` ${words.join(" ")} | ${words.map(singular).join(" ")} `;

  let best: IntentId = "general";
  let bestScore = 0;

  for (const intent of INTENTS) {
    if (intent.maxWords && words.length > intent.maxWords) continue;

    let score = intent.keywords.filter((keyword) =>
      haystack.includes(` ${keyword} `),
    ).length;
    if (intent.startsWith?.some((start) => normalized.startsWith(start))) {
      score += 1;
    }

    if (score > bestScore) {
      best = intent.id;
      bestScore = score;
    }
  }

  return best;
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
