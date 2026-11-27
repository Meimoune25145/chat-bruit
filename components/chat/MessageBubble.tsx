import type { Message } from "@/lib/chat/types";

export function MessageBubble({ message }: { message: Message }) {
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
        {isBot ? "🤨" : "👤"}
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
      </div>
    </div>
  );
}
