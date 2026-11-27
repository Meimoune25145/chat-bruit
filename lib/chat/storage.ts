import { MOODS, type EngineState, type MoodId } from "@/lib/engine";
import type { Message } from "./types";

/** Changer la version invalide les sauvegardes d'un ancien format. */
const STORAGE_KEY = "chatbruit:conversation:v1";
/** Au-delà, on ne garde que les derniers messages. */
const MAX_SAVED_MESSAGES = 100;

export type SavedConversation = {
  messages: Message[];
  engine: EngineState;
  mood: MoodId;
};

function isMood(value: unknown): value is MoodId {
  return typeof value === "string" && value in MOODS;
}

function isMessage(value: unknown): value is Message {
  if (typeof value !== "object" || value === null) return false;
  const message = value as Record<string, unknown>;
  return (
    typeof message.id === "string" &&
    (message.role === "user" || message.role === "bot") &&
    typeof message.content === "string" &&
    (message.mood === undefined || isMood(message.mood))
  );
}

function isEngineState(value: unknown): value is EngineState {
  if (typeof value !== "object" || value === null) return false;
  const state = value as Record<string, unknown>;
  return (
    typeof state.turn === "number" &&
    typeof state.sulk === "number" &&
    Array.isArray(state.recent) &&
    state.recent.every((item) => typeof item === "string") &&
    Array.isArray(state.facts) &&
    Array.isArray(state.topics) &&
    (state.userName === null || typeof state.userName === "string") &&
    isMood(state.mood)
  );
}

/** Lit la conversation sauvegardée ; `null` si absente, corrompue ou d'un autre format. */
export function loadConversation(): SavedConversation | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const data: unknown = JSON.parse(raw);
    if (typeof data !== "object" || data === null) return null;

    const { messages, engine, mood } = data as Record<string, unknown>;
    if (!Array.isArray(messages) || messages.length === 0 || !messages.every(isMessage)) {
      return null;
    }
    if (!isEngineState(engine) || !isMood(mood)) return null;

    return { messages, engine, mood };
  } catch {
    // Stockage indisponible (navigation privée…) ou JSON invalide.
    return null;
  }
}

export function saveConversation({ messages, engine, mood }: SavedConversation): void {
  try {
    const data: SavedConversation = {
      messages: messages.slice(-MAX_SAVED_MESSAGES),
      engine,
      mood,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Quota dépassé ou stockage refusé : la conversation reste en mémoire.
  }
}

export function clearConversation(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Rien à faire.
  }
}
