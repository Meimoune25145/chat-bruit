"use client";

import { useEffect } from "react";
import { useSpeech } from "@/hooks/useSpeech";
import { MOODS } from "@/lib/engine";
import { useChatContext } from "./ChatProvider";
import { Composer } from "./Composer";
import { MessageList } from "./MessageList";
import { Suggestions } from "./Suggestions";

export function Chat() {
  const {
    messages,
    thinkingLine,
    isThinking,
    mood,
    suggestions,
    sendMessage,
    shuffleSuggestions,
    resetConversation,
  } = useChatContext();
  const speech = useSpeech();

  // Voix activée : il lit à voix haute chaque nouvelle réponse.
  const lastMessage = messages[messages.length - 1];
  const { enabled: voiceOn, speak } = speech;
  useEffect(() => {
    if (voiceOn && lastMessage.role === "bot") speak(lastMessage.content);
  }, [voiceOn, speak, lastMessage]);

  return (
    // Hauteur fixe (bornée par l'écran) : c'est elle qui permet à la liste
    // de messages de défiler au lieu d'allonger la carte indéfiniment.
    <div className="flex h-[640px] max-h-[85svh] min-h-[480px] flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-xl shadow-[#6c4a2c]/10">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-line-soft px-4 py-4 md:px-6 md:py-5">
        <div>
          <h3 className="font-black">Le salon des idées douteuses</h3>
          <p className="mt-1 hidden text-xs text-muted sm:block">
            Une conversation parfaitement inutile.
          </p>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {isThinking ? (
            <div className="flex items-center gap-2 text-xs font-bold text-accent-strong">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent motion-safe:animate-ping" />
              En pleine réflexion…
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs font-bold text-green-700">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-green-500" />
              {MOODS[mood].label}
            </div>
          )}

          {speech.supported && (
            <button
              type="button"
              onClick={speech.toggle}
              aria-pressed={speech.enabled}
              title={speech.enabled ? "Couper la voix" : "Lire les réponses à voix haute"}
              className={`rounded-full border px-3 py-1 text-xs font-bold transition ${
                speech.enabled
                  ? "border-accent bg-accent-tint text-accent-strong"
                  : "border-line text-muted hover:border-accent"
              }`}
            >
              {speech.enabled ? "🔊 Voix" : "🔈 Voix"}
            </button>
          )}

          {messages.length > 1 && (
            <button
              type="button"
              onClick={() => {
                if (speech.supported) window.speechSynthesis.cancel();
                resetConversation();
              }}
              aria-label="Nouvelle conversation (efface l’historique)"
              title="Nouvelle conversation"
              className="rounded-full border border-line px-2 py-1 text-xs font-bold text-muted transition hover:border-accent hover:text-accent-strong"
            >
              ↺
            </button>
          )}
        </div>
      </div>

      <MessageList
        messages={messages}
        thinkingLine={thinkingLine}
        onSpeak={speech.supported ? speech.speak : undefined}
      />

      <div className="border-t border-line-soft p-4 md:p-5">
        <Suggestions
          suggestions={suggestions}
          onPick={sendMessage}
          onShuffle={shuffleSuggestions}
          disabled={isThinking}
        />
        <Composer onSend={sendMessage} busy={isThinking} />

        <p className="mt-3 text-center text-[11px] text-muted">
          Attention : toute ressemblance avec un raisonnement logique serait
          purement accidentelle. Psst : ↑ ↑ ↓ ↓ ← → ← → B A.
        </p>
      </div>
    </div>
  );
}
