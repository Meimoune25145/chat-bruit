"use client";

import { useEffect, useRef, useState } from "react";
import { WELCOME_MESSAGE, createMessage } from "@/lib/chat/messages";
import type { Message } from "@/lib/chat/types";
import { createEngineState, respond } from "@/lib/engine";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  /** Phrase affichée pendant la réflexion, ou `null` quand il est disponible. */
  const [thinkingLine, setThinkingLine] = useState<string | null>(null);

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

    timer.current = setTimeout(() => {
      setMessages((previous) => [...previous, createMessage("bot", result.reply)]);
      setThinkingLine(null);
      timer.current = null;
    }, result.thinkingMs);
  }

  return { messages, thinkingLine, isThinking, sendMessage };
}
