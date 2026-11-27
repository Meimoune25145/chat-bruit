"use client";

import { useEffect, useRef } from "react";

const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** Appelle `onUnlock` quand l'utilisateur tape ↑ ↑ ↓ ↓ ← → ← → B A. */
export function useKonami(onUnlock: () => void) {
  // Toujours la dernière version du callback, sans réabonner l'écouteur.
  const callback = useRef(onUnlock);
  useEffect(() => {
    callback.current = onUnlock;
  });

  useEffect(() => {
    let progress = 0;

    function handleKey(event: KeyboardEvent) {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === SEQUENCE[progress]) {
        progress += 1;
        if (progress === SEQUENCE.length) {
          progress = 0;
          callback.current();
        }
      } else {
        progress = key === SEQUENCE[0] ? 1 : 0;
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);
}
