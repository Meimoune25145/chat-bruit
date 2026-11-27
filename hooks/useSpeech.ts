"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/** Retire emojis et guillemets, que la synthèse vocale lit très mal. */
function cleanForSpeech(text: string): string {
  return text
    .replace(/\p{Extended_Pictographic}|‍|️/gu, "")
    .replace(/[«»()]/g, "")
    .trim();
}

/**
 * Lecture à voix haute via l'API Web Speech du navigateur (aucune
 * dépendance). Voix grave et posée, comme il sied à un philosophe.
 */
export function useSpeech() {
  // `false` au rendu serveur, vraie valeur une fois dans le navigateur.
  const supported = useSyncExternalStore(
    noopSubscribe,
    () => "speechSynthesis" in window,
    () => false,
  );
  const [enabled, setEnabled] = useState(false);

  const speak = useCallback(
    (text: string) => {
      if (!supported) return;
      const synth = window.speechSynthesis;
      synth.cancel();

      const utterance = new SpeechSynthesisUtterance(cleanForSpeech(text));
      utterance.lang = "fr-FR";
      const frenchVoice = synth.getVoices().find((voice) => voice.lang.startsWith("fr"));
      if (frenchVoice) utterance.voice = frenchVoice;
      utterance.rate = 0.9;
      utterance.pitch = 0.6;
      synth.speak(utterance);
    },
    [supported],
  );

  const toggle = useCallback(() => {
    if (enabled && supported) window.speechSynthesis.cancel();
    setEnabled(!enabled);
  }, [enabled, supported]);

  // Coupe la parole si on quitte la page en pleine tirade.
  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  return { supported, enabled, toggle, speak };
}
