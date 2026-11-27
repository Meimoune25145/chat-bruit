import type { Message } from "@/lib/chat/types";
import { MOODS } from "@/lib/engine";

type MessageBubbleProps = {
  message: Message;
  /** Fourni seulement si la synthèse vocale est disponible. */
  onSpeak?: (text: string) => void;
};

export function MessageBubble({ message, onSpeak }: MessageBubbleProps) {
  const isBot = message.role === "bot";

  return (
    <div
      className={`flex items-start gap-3 ${isBot ? "" : "flex-row-reverse"}`}
    >
      <div
        aria-hidden="true"
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl ${
          isBot ? "bg-sand" : "bg-avatar-user"
        }`}
      >
        {isBot ? MOODS[message.mood ?? "neutre"].emoji : "👤"}
      </div>

      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${
          isBot
            ? "rounded-tl-none bg-bubble-bot"
            : "rounded-tr-none bg-bubble-user"
        }`}
      >
        <span className="sr-only">
          {isBot ? "Monsieur N’importequoi : " : "Vous : "}
        </span>
        {message.content}
        {isBot && onSpeak && (
          <button
            type="button"
            onClick={() => onSpeak(message.content)}
            aria-label="Écouter cette réponse"
            title="Écouter"
            className="ml-2 inline-block rounded-full px-1 align-middle text-xs opacity-50 transition hover:bg-white hover:opacity-100"
          >
            🔊
          </button>
        )}
      </div>
    </div>
  );
}
