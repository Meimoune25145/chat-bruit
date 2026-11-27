import { useEffect, useRef } from "react";
import type { Message } from "@/lib/chat/types";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";

type MessageListProps = {
  messages: Message[];
  thinkingLine: string | null;
  onSpeak?: (text: string) => void;
};

export function MessageList({ messages, thinkingLine, onSpeak }: MessageListProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Fait défiler le conteneur (et lui seul, pas la page) jusqu'en bas.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, [messages, thinkingLine]);

  return (
    <div
      ref={containerRef}
      role="log"
      aria-live="polite"
      aria-label="Conversation avec Monsieur N’importequoi"
      className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto bg-paper p-5"
    >
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} onSpeak={onSpeak} />
      ))}
      {thinkingLine && <TypingIndicator line={thinkingLine} />}
    </div>
  );
}
