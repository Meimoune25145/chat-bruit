"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { QUOTES, quoteForDay } from "@/lib/chat/quotes";

const noopSubscribe = () => () => {};

/** Date du jour « AAAA-MM-JJ », lue uniquement dans le navigateur. */
function todayKey(): string {
  return new Date().toLocaleDateString("sv-SE");
}

export function QuoteOfTheDay() {
  // Côté serveur : pensée par défaut. Dans le navigateur : celle du jour.
  const dayKey = useSyncExternalStore(noopSubscribe, todayKey, () => null);
  const quote = dayKey ? quoteForDay(dayKey) : QUOTES[0];

  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  async function share() {
    const text = `« ${quote} » — Monsieur N’importequoi, Chat’bruit`;
    try {
      if (navigator.share) {
        await navigator.share({ text });
        return;
      }
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (resetTimer.current) clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Partage annulé ou presse-papiers refusé : rien de grave.
    }
  }

  return (
    <figure className="mt-7 -rotate-2 rounded-xl bg-white px-5 py-4 shadow-md">
      <figcaption className="mb-1 text-[10px] font-bold uppercase tracking-widest text-accent-strong">
        Pensée du jour
      </figcaption>
      <blockquote className="text-sm font-bold">« {quote} »</blockquote>
      <button
        type="button"
        onClick={share}
        className="mt-2 text-xs font-bold text-ink-soft underline decoration-dotted underline-offset-4 hover:text-accent-strong"
      >
        {copied ? "Copiée ! ✓" : "Partager cette sagesse ↗"}
      </button>
    </figure>
  );
}
