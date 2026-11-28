import type { Fact, Topic } from "./types";

/** Minuscules, sans accents ni ponctuation : « Ça va ?! » → « ca va ». */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    // Les ligatures ne se décomposent pas en NFD : « cœur » deviendrait « c ur ».
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Met une majuscule à la première lettre, en sautant un éventuel « « ». */
export function capitalize(text: string): string {
  return text.replace(/^(«\s*)?(\p{L})/u, (_, quote = "", letter: string) => {
    return quote + letter.toUpperCase();
  });
}

function replaceWord(text: string, from: string, to: string): string {
  const pattern = new RegExp(`(^|[^\\p{L}])${from}(?=[^\\p{L}]|$)`, "giu");
  return text.replace(pattern, (_, before: string) => before + to);
}

/** « mon chat » dit par l'utilisateur devient « votre chat » dans la bouche du bot. */
export function flipPossessives(text: string): string {
  // L'ordre compte : on traite « mon/ma/mes » avant « ton/ta/tes ».
  const swaps: [string, string][] = [
    ["mon", "votre"],
    ["ma", "votre"],
    ["mes", "vos"],
    ["ton", "mon"],
    ["ta", "ma"],
    ["tes", "mes"],
  ];
  return swaps.reduce((result, [from, to]) => replaceWord(result, from, to), text);
}

/** « le lundi » → « du lundi », « les poissons » → « des poissons »… */
export function withDe(plain: string): string {
  const rules: [RegExp, string][] = [
    [/^le\s+/i, "du "],
    [/^les\s+/i, "des "],
    [/^la\s+/i, "de la "],
    [/^l['’]/i, "de l’"],
    [/^du\s+/i, "du "],
    [/^des\s+/i, "des "],
  ];
  for (const [pattern, replacement] of rules) {
    if (pattern.test(plain)) return plain.replace(pattern, replacement);
  }
  if (/^(un|une)\s/i.test(plain)) return `d’${plain}`;
  if (/^[aeiouyhàâéèêëîïôöùûü]/i.test(plain)) return `d’${plain}`;
  return `de ${plain}`;
}

const DETERMINERS =
  "le|la|les|un|une|des|du|mon|ma|mes|ton|ta|tes|son|sa|ses|notre|nos|votre|vos|leur|leurs|ce|cet|cette|ces";

const TOPIC_PATTERN = new RegExp(
  `(?:^|[^\\p{L}])((?:(?:${DETERMINERS})\\s+|l['’])([\\p{L}-]{3,})` +
    `(?:\\s+(?:de|d['’]|du|des)\\s*(?:(?:la|les)\\s+|l['’])?[\\p{L}-]{3,})?)`,
  "giu",
);

/** Mots trop vagues pour faire un bon sujet. */
const STOP_WORDS = new Set(
  [
    "pourquoi", "comment", "quand", "quoi", "quel", "quelle", "quels", "quelles",
    "parce", "est", "sont", "etre", "avoir", "faire", "fait", "peut", "peux",
    "pouvez", "alors", "vraiment", "toujours", "jamais", "encore", "plus",
    "moins", "meme", "aussi", "tres", "trop", "beaucoup", "monsieur",
    "importequoi", "vous", "nous", "elles", "ceux", "cela", "celui", "celle",
    "chose", "choses", "question", "existe", "existent", "pensez", "penses",
    "croyez", "crois", "savez", "sais", "dites", "dire", "bonjour", "salut",
    "merci", "voila", "quelqu", "personne", "rien", "tout", "tous", "toute",
    "que", "qui", "quoi", "penses", "pense",
  ].map(normalize),
);

/** « poissons » → « poisson », pour comparer des mots sans se soucier du pluriel. */
export function singular(word: string): string {
  return word.length > 3 && /[sx]$/.test(word) ? word.slice(0, -1) : word;
}

/** Mots porteurs de sens d'un texte (normalisés, au singulier, sans mots vides). */
export function meaningfulWords(text: string): Set<string> {
  return new Set(
    normalize(text)
      .split(" ")
      // Filtrer AVANT le singulier : « clés » (4 lettres) doit donner « cle ».
      .filter((word) => word.length >= 4 && !STOP_WORDS.has(word))
      .map(singular),
  );
}

/** Même racine ? « perd » / « perdent », « cle » / « cles », mais pas « montagne » / « montre ». */
export function sharesStem(a: string, b: string): boolean {
  const length = Math.min(a.length, b.length, 5);
  return length >= 3 && a.slice(0, length) === b.slice(0, length);
}

/** Groupes nominaux trop vagues pour servir de sujet (« ce soir », « une fois »). */
const VAGUE_HEADS = new Set(["soir", "fois", "coup", "truc", "trucs", "facon", "maniere", "moment"]);

/**
 * Celui qui fait l'action, rarement ce dont parle la question :
 * dans « Pourquoi les humains travaillent… », le sujet, c'est le travail.
 */
const AGENT_HEADS = new Set(
  ["humain", "humains", "gens", "homme", "hommes", "femme", "femmes", "adulte", "adultes", "francais", "personnes"].map(normalize),
);

/** Verbe inversé (« fera-t-il », « pense-t-on ») : pas un sujet. */
const INVERTED_VERB = /-(?:t-)?(?:il|elle|on|ils|elles|je|tu|nous|vous)$/iu;

export type TopicCandidate = Topic & {
  /** Le nom principal, normalisé (« poisson » pour « les poissons »). */
  head: string;
  /** Vrai si c'est l'agent de la phrase (« les humains », « les gens »). */
  agent: boolean;
};

function toCandidate(raw: string, head: string): TopicCandidate {
  const apostrophes = raw.replace(/’/g, "'");
  const plain = flipPossessives(
    apostrophes.charAt(0).toLowerCase() + apostrophes.slice(1),
  ).replace(/'/g, "’");
  const normalizedHead = normalize(head);
  return { plain, de: withDe(plain), head: normalizedHead, agent: AGENT_HEADS.has(normalizedHead) };
}

/** Tous les sujets possibles d'une question, dans leur ordre d'apparition. */
export function extractTopics(text: string): TopicCandidate[] {
  const candidates: TopicCandidate[] = [];

  for (const match of text.matchAll(TOPIC_PATTERN)) {
    const head = normalize(match[2]);
    if (STOP_WORDS.has(head) || VAGUE_HEADS.has(head) || INVERTED_VERB.test(match[2])) continue;

    let raw = match[1].replace(/-+$/, "");
    // Garde un nom propre qui suit : « la tour Eiffel », « le pont Neuf ».
    const after = text.slice(match.index + match[0].length);
    const properNoun = /^\s+(\p{Lu}[\p{L}-]+)/u.exec(after);
    if (properNoun) raw += ` ${properNoun[1]}`;

    candidates.push(toCandidate(raw, match[2]));
  }
  if (candidates.length > 0) return candidates;

  // Pas de groupe nominal : on se rabat sur le mot le plus long et le plus parlant.
  const words = text
    .split(/[^\p{L}-]+/u)
    .map((word) => word.replace(/^-+|-+$/g, ""))
    .filter(
      (word) =>
        word.length >= 5 && !STOP_WORDS.has(normalize(word)) && !INVERTED_VERB.test(word),
    );
  if (words.length === 0) return [];

  const longest = words.reduce((a, b) => (b.length > a.length ? b : a));
  const plain = `« ${longest.toLowerCase()} »`;
  return [{ plain, de: `de ${plain}`, head: normalize(longest), agent: false }];
}

/** Le premier sujet trouvé dans la question (voir aussi `extractTopics`). */
export function extractTopic(text: string): Topic | null {
  const [first] = extractTopics(text);
  return first ? { plain: first.plain, de: first.de } : null;
}

const NAME_PATTERN =
  /(?:je m['’]appelle|mon (?:pr[ée]nom|nom) (?:est|c['’]est)|moi c['’]est)\s+([\p{L}-]{2,20})/iu;

export function extractName(text: string): string | null {
  const match = NAME_PATTERN.exec(text);
  return match ? capitalize(match[1].toLowerCase()) : null;
}

/** Présent (« je … ») → imparfait (« vous … ») pour les citations de mauvaise foi. */
const IMPARFAIT: Record<string, string> = {
  suis: "étiez",
  aime: "aimiez",
  adore: "adoriez",
  deteste: "détestiez",
  prefere: "préfériez",
  pense: "pensiez",
  crois: "croyiez",
  veux: "vouliez",
  ai: "aviez",
  habite: "habitiez",
  travaille: "travailliez",
};

const FACT_PATTERN =
  /(?:^|[^\p{L}])(?:je\s+|j['’]\s*)(suis|aime|adore|déteste|deteste|préfère|prefere|pense|crois|veux|ai|habite|travaille)\s+([^.!?,;\n]{2,80}?)(?=\s+(?:et|mais|car|donc|parce|ou|alors)\s|[.!?,;\n]|$)/giu;

const MAX_COMPLEMENT = 40;

/** Relève ce que l'utilisateur dit de lui (« je suis fatigué », « j'aime les pizzas »). */
export function extractFacts(text: string): Fact[] {
  const facts: Fact[] = [];
  for (const match of text.matchAll(FACT_PATTERN)) {
    const verb = IMPARFAIT[normalize(match[1])];
    let complement = match[2].trim();
    if (complement.length > MAX_COMPLEMENT) {
      const cut = complement.lastIndexOf(" ", MAX_COMPLEMENT);
      complement = complement.slice(0, cut > 0 ? cut : MAX_COMPLEMENT);
    }
    complement = flipPossessives(complement.toLowerCase()).trim();
    if (verb && complement.length >= 2) facts.push({ verb, complement });
  }
  return facts;
}
