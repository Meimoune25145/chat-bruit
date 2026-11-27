"use client";

import { useState } from "react";
import {
  WELCOME_MESSAGE,
  createMessage,
  pickRandomReply,
} from "@/lib/chat/replies";
import type { Message } from "@/lib/chat/types";

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);

  function sendMessage(text: string) {
    const question = text.trim();
    if (!question) return;

    const answer = pickRandomReply();

    setMessages((previous) => [
      ...previous,
      createMessage("user", question),
      createMessage("bot", answer),
    ]);
  }

  return { messages, sendMessage };
}
