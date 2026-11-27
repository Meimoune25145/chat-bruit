"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { useChat } from "@/hooks/useChat";
import { useKonami } from "@/hooks/useKonami";

type ChatContextValue = ReturnType<typeof useChat>;

const ChatContext = createContext<ChatContextValue | null>(null);

const noopSubscribe = () => () => {};

/**
 * Partage la conversation entre le chat et l'avatar de la présentation.
 *
 * `hydrated` vaut `false` au rendu serveur et pendant l'hydratation, puis
 * `true`. Le changement de `key` recrée alors la session, qui relit la
 * conversation sauvegardée dans le navigateur : pas de décalage serveur/client.
 */
export function ChatProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);

  return (
    <ChatSession key={hydrated ? "client" : "server"} restore={hydrated}>
      {children}
    </ChatSession>
  );
}

function ChatSession({ restore, children }: { restore: boolean; children: ReactNode }) {
  const chat = useChat(restore);
  useKonami(chat.triggerKonami);

  return (
    <ChatContext.Provider value={chat}>
      {/* L'humeur courante pilote les couleurs d'accent de la page (globals.css). */}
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
