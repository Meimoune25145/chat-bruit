import {
  ABSURD_OBJECTS,
  CLOSINGS,
  CORES,
  FACT_CALLBACKS,
  FAKE_NAMES,
  FAKE_PHILOSOPHERS,
  GENERIC_WITH_TOPIC,
  GENERIC_WITHOUT_TOPIC,
  NAME_CALLS,
  OPENINGS,
  PRESENTATION,
  SLOW_THINKING_LINES,
  THINKING_LINES,
  TOPIC_CALLBACKS,
} from "./content";
import { INTENTS_WITHOUT_OPENING, detectIntent } from "./intents";
import { chance, defaultRng, pick, pickFresh } from "./random";
import {
  capitalize,
  extractFacts,
  extractName,
  extractTopic,
  meaningfulWords,
} from "./text";
import type { EngineReply, EngineState, IntentId, Rng, Topic } from "./types";

export type { EngineReply, EngineState, IntentId, Rng } from "./types";
export { createSeededRng, defaultRng } from "./random";

/** Nombre de phrases mémorisées pour éviter les répétitions. */
const RECENT_LIMIT = 40;
const MEMORY_LIMIT = 10;

export function createEngineState(): EngineState {
  return { turn: 0, recent: [], facts: [], topics: [], userName: null };
}

function needsTopic(template: string): boolean {
  return /\{(sujet|Sujet|de_sujet)\}/.test(template);
}

type FillContext = { rng: Rng; topic: Topic | null; userName: string | null };

function fill(template: string, { rng, topic, userName }: FillContext): string {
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

function corePool(intent: IntentId, topic: Topic | null, rng: Rng): string[] {
  if (intent === "presentation") return PRESENTATION;
  if (intent === "general") {
    return topic && chance(rng, 0.75) ? GENERIC_WITH_TOPIC : GENERIC_WITHOUT_TOPIC;
  }
  return CORES[intent];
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
  // « Je m'appelle X » : X est un prénom, pas un sujet de conversation.
  const topic = introducedName ? null : extractTopic(question);
  const intent = detectIntent(question, introducedName !== null);
  const userName = introducedName ?? state.userName;
  const context: FillContext = { rng, topic, userName };

  const recent = [...state.recent];
  const take = (pool: readonly string[]) => {
    const choice = pickFresh(rng, pool, recent);
    recent.push(choice);
    return choice;
  };

  const parts: string[] = [];

  // 1. Il interpelle parfois l'utilisateur par son prénom (ou presque).
  if (userName && intent !== "presentation" && chance(rng, 0.2)) {
    parts.push(fill(take(NAME_CALLS), context));
  }

  // 2. Une entrée en matière, sauf quand ce serait hors de propos.
  if (!INTENTS_WITHOUT_OPENING.has(intent) && chance(rng, 0.6)) {
    parts.push(take(OPENINGS));
  }

  // 3. Le cœur de la réponse, qui rebondit sur la question.
  const pool = corePool(intent, topic, rng).filter(
    (template) => topic !== null || !needsTopic(template),
  );
  const relevant = relevantTemplates(question, pool, recent);
  const corePick = relevant.length > 0 && chance(rng, 0.8) ? relevant : pool;
  parts.push(fill(take(corePick.length > 0 ? corePick : GENERIC_WITHOUT_TOPIC), context));

  // 4. Mauvaise foi : il ressort (et déforme) ce qu'on lui a dit avant…
  const callback = memoryCallback(state, topic, rng, take);
  if (callback) {
    parts.push(callback);
  } else if (chance(rng, 0.4)) {
    // … ou conclut avec une sentence définitive.
    parts.push(take(CLOSINGS));
  }

  // 5. Le temps de « réflexion » : plus la question est longue, plus il réfléchit.
  const slow = chance(rng, 0.12);
  const thinkingLine = take(slow ? SLOW_THINKING_LINES : THINKING_LINES);
  const thinkingMs = Math.round(
    Math.min(
      4500,
      700 + Math.min(question.length * 12, 900) + rng() * 1000 + (slow ? 1800 : 0),
    ),
  );

  const nextState: EngineState = {
    turn: state.turn + 1,
    recent: recent.slice(-RECENT_LIMIT),
    facts: [...state.facts, ...extractFacts(question)].slice(-MEMORY_LIMIT),
    topics: topic ? [...state.topics, topic].slice(-MEMORY_LIMIT) : state.topics,
    userName,
  };

  return { reply: parts.join(" "), intent, thinkingLine, thinkingMs, state: nextState };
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
  const questionWords = meaningfulWords(question);
  if (questionWords.size === 0) return [];
  return pool.filter((template) => {
    if (recent.includes(template)) return false;
    for (const word of meaningfulWords(template)) {
      if (questionWords.has(word)) return true;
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
  if (state.turn === 0 || !chance(rng, 0.3)) return null;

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
