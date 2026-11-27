"use client";

import { useEffect, useRef, useState } from "react";
import {
  INITIAL_SUGGESTIONS,
  WELCOME_MESSAGE,
  createMessage,
  drawSuggestions,
} from "@/lib/chat/messages";
import {
  clearConversation,
  loadConversation,
  saveConversation,
} from "@/lib/chat/storage";
import type { Message } from "@/lib/chat/types";
import {
  createEngineState,
  defaultRng,
  konamiReply,
  respond,
  type EngineState,
  type MoodId,
} from "@/lib/engine";

/**
 * @param restore  `true` une fois dans le navigateur : l'état initial est alors
 * relu depuis la sauvegarde. Au rendu serveur (et pendant l'hydratation), il
 * vaut `false` et l'on part du message d'accueil, identique des deux côtés.
 */
export function useChat(restore: boolean) {
  // Initialiseurs paresseux : la sauvegarde n'est lue qu'une fois, au montage.
  const [saved] = useState(() => (restore ? loadConversation() : null));
  const [messages, setMessages] = useState<Message[]>(
    () => saved?.messages ?? [WELCOME_MESSAGE],
  );
  /** Phrase affichée pendant la réflexion, ou `null` quand il est disponible. */
  const [thinkingLine, setThinkingLine] = useState<string | null>(null);
  const [mood, setMood] = useState<MoodId>(() => saved?.mood ?? "neutre");
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [initialEngine] = useState<EngineState>(
    () => saved?.engine ?? createEngineState(),
  );

  // La mémoire du moteur ne sert pas à l'affichage : un ref suffit.
  const engineState = useRef(initialEngine);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isThinking = thinkingLine !== null;

  // Sauvegarde après chaque réponse (jamais au milieu d'une réflexion, ni
  // avant d'avoir relu la sauvegarde existante).
  useEffect(() => {
    if (!restore || isThinking) return;
    saveConversation({ messages, engine: engineState.current, mood });
  }, [restore, isThinking, messages, mood]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  function sendMessage(text: string) {
    const question = text.trim();
    if (!question || isThinking) return;

    const result = respond(question, engineState.current);
    engineState.current = result.state;

    setMessages((previous) => [...previous, createMessage("user", question)]);
    setThinkingLine(result.thinkingLine);
    setSuggestions((current) => drawSuggestions(current, defaultRng));

    timer.current = setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        createMessage("bot", result.reply, result.mood),
      ]);
      setMood(result.mood);
      setThinkingLine(null);
      timer.current = null;
    }, result.thinkingMs);
  }

  function shuffleSuggestions() {
    setSuggestions((current) => drawSuggestions(current, defaultRng));
  }

  /** Code Konami : réponse immédiate, en mode cosmique. */
  function triggerKonami() {
    if (isThinking) return;
    const result = konamiReply(engineState.current);
    engineState.current = result.state;
    setMessages((previous) => [
      ...previous,
      createMessage("bot", result.reply, result.mood),
    ]);
    setMood(result.mood);
  }

  /** Efface tout : messages, mémoire de mauvaise foi, humeur et sauvegarde. */
  function resetConversation() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    engineState.current = createEngineState();
    clearConversation();
    setMessages([WELCOME_MESSAGE]);
    setMood("neutre");
    setThinkingLine(null);
    setSuggestions(INITIAL_SUGGESTIONS);
  }

  return {
    messages,
    thinkingLine,
    isThinking,
    mood,
    suggestions,
    sendMessage,
    shuffleSuggestions,
    triggerKonami,
    resetConversation,
  };
}
