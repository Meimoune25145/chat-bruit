"use client";

import { useChat } from "@/hooks/useChat";
import { SUGGESTIONS } from "@/lib/chat/replies";
import { Composer } from "./Composer";
import { MessageList } from "./MessageList";
import { Suggestions } from "./Suggestions";

export function Chat() {
  const { messages, sendMessage } = useChat();

  return (
    // Hauteur fixe (bornée par l'écran) : c'est elle qui permet à la liste
    // de messages de défiler au lieu d'allonger la carte indéfiniment.
    <div className="flex h-[640px] max-h-[85svh] min-h-[480px] flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-[#6c4a2c]/10">
      <div className="flex items-center justify-between border-b border-line-soft px-6 py-5">
        <div>
          <h3 className="font-black">Le salon des idées douteuses</h3>
          <p className="mt-1 text-xs text-muted">
            Une conversation parfaitement inutile.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-green-700">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-green-500" />
          En pleine réflexion
        </div>
      </div>

      <MessageList messages={messages} />

      <div className="border-t border-line-soft p-5">
        <Suggestions suggestions={SUGGESTIONS} onPick={sendMessage} />
        <Composer onSend={sendMessage} />

        <p className="mt-3 text-center text-[10px] text-faint">
          Attention : toute ressemblance avec un raisonnement logique serait
          purement accidentelle.
        </p>
      </div>
    </div>
  );
}
