"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useChat } from "@/hooks/useChat";
import { useKonami } from "@/hooks/useKonami";

type ChatContextValue = ReturnType<typeof useChat>;

const ChatContext = createContext<ChatContextValue | null>(null);

/**
 * Partage la conversation entre le chat et l'avatar de la présentation, et
 * applique l'humeur courante (`data-mood`) : les couleurs d'accent de toute
 * la page en dépendent (voir globals.css).
 */
export function ChatProvider({ children }: { children: ReactNode }) {
  const chat = useChat();
  useKonami(chat.triggerKonami);

  return (
    <ChatContext.Provider value={chat}>
      <div data-mood={chat.mood} className="contents">
        {children}
      </div>
    </ChatContext.Provider>
  );
}

export function useChatContext(): ChatContextValue {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChatContext doit être utilisé à l'intérieur de <ChatProvider>.");
  }
  return context;
}
