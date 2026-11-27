"use client";

import { useEffect, useRef, useState } from "react";
import {
  INITIAL_SUGGESTIONS,
  WELCOME_MESSAGE,
  createMessage,
  drawSuggestions,
} from "@/lib/chat/messages";
import type { Message } from "@/lib/chat/types";
import {
  createEngineState,
  defaultRng,
  konamiReply,
  respond,
  type MoodId,
} from "@/lib/engine";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  /** Phrase affichée pendant la réflexion, ou `null` quand il est disponible. */
  const [thinkingLine, setThinkingLine] = useState<string | null>(null);
  const [mood, setMood] = useState<MoodId>("neutre");
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);

  // La mémoire du moteur ne sert pas à l'affichage : un ref suffit.
  const engineState = useRef(createEngineState());
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const isThinking = thinkingLine !== null;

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

  return {
    messages,
    thinkingLine,
    isThinking,
    mood,
    suggestions,
    sendMessage,
    shuffleSuggestions,
    triggerKonami,
  };
}
