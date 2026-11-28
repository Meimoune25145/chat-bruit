import {
  ABSURD_OBJECTS,
  CLOSINGS,
  CORES,
  EASTER_EGGS,
  FACT_CALLBACKS,
  FAKE_NAMES,
  FAKE_PHILOSOPHERS,
  GENERIC_WITH_TOPIC,
  GENERIC_WITHOUT_TOPIC,
  KONAMI_REPLIES,
  NAME_CALLS,
  OPENINGS,
  PRESENTATION,
  REASONING_PATTERNS,
  SHOUT_REACTIONS,
  SLOW_THINKING_LINES,
  SULK_PREFIXES,
  THEMES,
  THINKING_LINES,
  TOPIC_CALLBACKS,
} from "./content";
import {
  INTENTS_WITHOUT_OPENING,
  detectEasterEgg,
  isDomainIntent,
  isShouting,
  phraseMatchesIntent,
  rankIntents,
} from "./intents";
import { decideMood } from "./moods";
import { chance, defaultRng, pick, pickFresh } from "./random";
import {
  capitalize,
  extractFacts,
  extractName,
  extractTopics,
  meaningfulWords,
  sharesStem,
  type TopicCandidate,
} from "./text";
import type {
  EasterEggId,
  EngineReply,
  EngineState,
  IntentId,
  MoodId,
  Rng,
  Topic,
} from "./types";

export type { EngineReply, EngineState, IntentId, MoodId, Rng } from "./types";
export { MOODS } from "./moods";
export { createSeededRng, defaultRng } from "./random";

/** Nombre de phrases mémorisées pour éviter les répétitions. */
const RECENT_LIMIT = 40;
const MEMORY_LIMIT = 10;
/** Nombre de messages pendant lesquels il boude après une insulte. */
const SULK_DURATION = 2;

export function createEngineState(): EngineState {
  return {
    turn: 0,
    recent: [],
    facts: [],
    topics: [],
    userName: null,
    mood: "neutre",
    sulk: 0,
  };
}

function needsTopic(template: string): boolean {
  return /\{(sujet|Sujet|de_sujet)\}/.test(template);
}

type FillContext = {
  rng: Rng;
  topic: Topic | null;
  userName: string | null;
  /** Images absurdes du thème de la question, pour {analogie}. */
  analogies: readonly string[];
};

function fill(template: string, { rng, topic, userName, analogies }: FillContext): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) => {
    switch (key) {
      case "sujet":
        return topic?.plain ?? placeholder;
      case "Sujet":
        return topic ? capitalize(topic.plain) : placeholder;
      case "de_sujet":
        return topic?.de ?? placeholder;
      case "objet":
        return pick(rng, ABSURD_OBJECTS);
      case "analogie":
        return pick(rng, analogies);
      case "philosophe":
        return pick(rng, FAKE_PHILOSOPHERS);
      case "nom":
        return userName ?? "cher ami";
      case "faux_nom":
        return pick(rng, FAKE_NAMES.filter((name) => name !== userName));
      default:
        return placeholder;
    }
  });
}

/**
 * Choisit, parmi les sujets possibles, celui qui parle vraiment du domaine :
 * dans « Pourquoi les humains travaillent… pour acheter… », on préfère un
 * groupe nominal lié à la consommation plutôt que « les humains ».
 */
function chooseTopic(candidates: TopicCandidate[], intent: IntentId): Topic | null {
  let best: TopicCandidate | null = null;
  let bestScore = -Infinity;
  for (const candidate of candidates) {
    let value = 0;
    if (isDomainIntent(intent) && phraseMatchesIntent(candidate.plain, intent)) value += 2;
    if (candidate.agent) value -= 1;
    if (value > bestScore) {
      best = candidate;
      bestScore = value;
    }
  }
  return best ? { plain: best.plain, de: best.de } : null;
}

/**
 * Les réponses possibles pour le cœur. Règle de pertinence :
 *   - domaine connu → réponses du thème + raisonnements nourris de ses images ;
 *   - tournure ou question libre AVEC sujet → uniquement des phrases qui le citent ;
 *   - sans domaine ni sujet → seulement là, des réponses passe-partout.
 */
function corePool(intent: IntentId, egg: EasterEggId | null, topic: Topic | null): string[] {
  if (egg) return EASTER_EGGS[egg];
  if (intent === "presentation") return PRESENTATION;

  const usable = (pool: readonly string[]) =>
    pool.filter((template) => topic !== null || !needsTopic(template));

  if (isDomainIntent(intent)) {
    return usable([...THEMES[intent].cores, ...REASONING_PATTERNS]);
  }

  if (intent === "general" || intent === "easterEgg" || intent === "pourquoi" || intent === "ouinon") {
    const shaped = intent === "pourquoi" || intent === "ouinon" ? CORES[intent] : [];
    if (topic) {
      // Avec un sujet, on refuse les phrases qui ne le citent pas.
      return [...shaped, ...GENERIC_WITH_TOPIC, ...REASONING_PATTERNS].filter(needsTopic);
    }
    return shaped.length > 0 ? usable(shaped) : GENERIC_WITHOUT_TOPIC;
  }

  return usable(CORES[intent]);
}

/** Sélecteur qui mémorise chaque phrase choisie, pour ne pas la resservir trop vite. */
function createPicker(rng: Rng, recentBefore: readonly string[]) {
  const recent = [...recentBefore];
  const take = (pool: readonly string[]) => {
    const choice = pickFresh(rng, pool, recent);
    recent.push(choice);
    return choice;
  };
  return { recent, take };
}

/**
 * Le cerveau de Monsieur N'importequoi. Fonction pure : elle ne modifie pas
 * `state`, elle en renvoie une nouvelle version. Avec un `rng` à graine fixe,
 * les réponses sont reproductibles (pratique pour les tests).
 */
export function respond(
  question: string,
  state: EngineState,
  rng: Rng = defaultRng,
): EngineReply {
  const introducedName = extractName(question);
  const egg = detectEasterEgg(question);
  const ranking = rankIntents(question, introducedName !== null);
  const intent: IntentId = egg ? "easterEgg" : ranking.primary;
  const secondaryIntent = egg ? null : ranking.secondary;
  // « Je m'appelle X » : X est un prénom, pas un sujet de conversation.
  const topic = introducedName ? null : chooseTopic(extractTopics(question), intent);

  const shouting = isShouting(question);
  const sulking = state.sulk > 0 && intent !== "excuse" && intent !== "merci";
  const userName = introducedName ?? state.userName;
  const analogies = isDomainIntent(intent) ? THEMES[intent].analogies : ABSURD_OBJECTS;
  const context: FillContext = { rng, topic, userName, analogies };
  const { recent, take } = createPicker(rng, state.recent);

  const parts: string[] = [];

  // 1. Réaction d'humeur : on lui crie dessus, ou il boude encore.
  if (shouting) parts.push(take(SHOUT_REACTIONS));
  else if (sulking) parts.push(take(SULK_PREFIXES));

  // 2. Il interpelle parfois l'utilisateur par son prénom (ou presque).
  if (userName && intent !== "presentation" && chance(rng, 0.2)) {
    parts.push(fill(take(NAME_CALLS), context));
  }

  // 3. Une entrée en matière, sauf quand ce serait hors de propos.
  const calm = !shouting && !sulking;
  if (calm && !INTENTS_WITHOUT_OPENING.has(intent) && chance(rng, 0.6)) {
    parts.push(take(OPENINGS));
  }

  // 4. Le cœur de la réponse, toujours lié au sujet ou au domaine.
  const pool = corePool(intent, egg, topic);
  const relevant = relevantTemplates(question, pool, recent);
  const corePick = relevant.length > 0 && chance(rng, 0.8) ? relevant : pool;
  const core = fill(take(corePick.length > 0 ? corePick : GENERIC_WITHOUT_TOPIC), context);
  parts.push(core);

  // 5. La chute : mauvaise foi (souvenir déformé), chute du thème, ou sentence.
  const callback = egg ? null : memoryCallback(state, topic, rng, take);
  if (callback) {
    parts.push(callback);
  } else if (calm) {
    const afterthought = themedAfterthought(intent, secondaryIntent, rng);
    if (afterthought && chance(rng, 0.55)) {
      parts.push(take(afterthought));
    } else if (chance(rng, isDomainIntent(intent) ? 0.2 : 0.4)) {
      parts.push(take(CLOSINGS));
    }
  }

  // 6. Le temps de « réflexion » : plus la question est longue, plus il réfléchit.
  const slow = chance(rng, 0.12);
  const thinkingLine = take(slow ? SLOW_THINKING_LINES : THINKING_LINES);
  const thinkingMs = Math.round(
    Math.min(
      4500,
      700 + Math.min(question.length * 12, 900) + rng() * 1000 + (slow ? 1800 : 0),
    ),
  );

  const mood = decideMood({ intent, egg, shouting, sulking }, rng);
  let sulk = state.sulk;
  if (intent === "insulte" || shouting) sulk = SULK_DURATION;
  else if (intent === "excuse" || intent === "merci") sulk = 0;
  else if (sulking) sulk -= 1;

  const nextState: EngineState = {
    turn: state.turn + 1,
    recent: recent.slice(-RECENT_LIMIT),
    facts: [...state.facts, ...extractFacts(question)].slice(-MEMORY_LIMIT),
    topics: topic ? [...state.topics, topic].slice(-MEMORY_LIMIT) : state.topics,
    userName,
    mood,
    sulk,
  };

  return {
    reply: parts.join(" "),
    intent,
    secondaryIntent,
    core,
    mood,
    thinkingLine,
    thinkingMs,
    state: nextState,
  };
}

/**
 * Chute liée au thème. Si la question mêle deux domaines (travail +
 * consommation), la chute vient une fois sur deux du second : les deux
 * facettes de la question sont alors évoquées.
 */
function themedAfterthought(
  intent: IntentId,
  secondary: IntentId | null,
  rng: Rng,
): readonly string[] | null {
  if (isDomainIntent(secondary) && chance(rng, 0.5)) return THEMES[secondary].afterthoughts;
  if (isDomainIntent(intent)) return THEMES[intent].afterthoughts;
  return null;
}

/** Réponse au code Konami : pas de question, pas de réflexion, juste du cosmique. */
export function konamiReply(
  state: EngineState,
  rng: Rng = defaultRng,
): { reply: string; mood: MoodId; state: EngineState } {
  const { recent, take } = createPicker(rng, state.recent);
  const reply = take(KONAMI_REPLIES);
  return {
    reply,
    mood: "cosmique",
    state: { ...state, recent: recent.slice(-RECENT_LIMIT), mood: "cosmique" },
  };
}

/**
 * Phrases pas encore utilisées qui partagent un mot avec la question :
 * une question sur les poissons appelle d'abord la réplique sur les poissons.
 */
function relevantTemplates(
  question: string,
  pool: readonly string[],
  recent: readonly string[],
): string[] {
  const questionWords = [...meaningfulWords(question)];
  if (questionWords.length === 0) return [];
  return pool.filter((template) => {
    if (recent.includes(template)) return false;
    for (const word of meaningfulWords(template)) {
      if (questionWords.some((questionWord) => sharesStem(word, questionWord))) return true;
    }
    return false;
  });
}

function memoryCallback(
  state: EngineState,
  topic: Topic | null,
  rng: Rng,
  take: (pool: readonly string[]) => string,
): string | null {
  if (state.turn === 0 || !chance(rng, 0.25)) return null;

  if (state.facts.length > 0 && chance(rng, 0.6)) {
    const fact = pick(rng, state.facts);
    return take(FACT_CALLBACKS)
      .replace("{fait}", `vous ${fact.verb} ${fact.complement}`)
      .replace("{fait_deforme}", `vous ${fact.verb} ${pick(rng, ABSURD_OBJECTS)}`);
  }

  const olderTopics = state.topics.filter((old) => old.plain !== topic?.plain);
  if (olderTopics.length > 0) {
    return take(TOPIC_CALLBACKS).replace("{de_ancien}", pick(rng, olderTopics).de);
  }

  return null;
}
