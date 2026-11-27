"use client";

import { useChatContext } from "@/components/chat/ChatProvider";
import { MOODS } from "@/lib/engine";

export function PersonaAvatar() {
  const { mood, isThinking } = useChatContext();
  const { emoji, label } = MOODS[mood];

  return (
    <div className="relative my-8">
      <div
        role="img"
        aria-label={`Monsieur N’importequoi, humeur : ${label}`}
        className="flex h-64 w-64 items-center justify-center rounded-full bg-sand text-[125px] shadow-inner transition-colors duration-700"
      >
        {/* La clé change avec l'humeur : l'emoji est recréé et l'animation rejouée. */}
        <span
          key={isThinking ? "thinking" : mood}
          aria-hidden="true"
          className={mood === "cosmique" ? "motion-safe:animate-cosmic" : "motion-safe:animate-wobble"}
        >
          {isThinking ? "🤔" : emoji}
        </span>
      </div>

      <span
        aria-live="polite"
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold text-accent-strong shadow-md transition-colors duration-700"
      >
        Humeur : {label}
      </span>
    </div>
  );
}
