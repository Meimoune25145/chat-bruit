import type { Rng } from "./types";

export const defaultRng: Rng = () => Math.random();

/** Générateur déterministe (mulberry32) : même graine, mêmes réponses. */
export function createSeededRng(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function chance(rng: Rng, probability: number): boolean {
  return rng() < probability;
}

export function pick<T>(rng: Rng, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)];
}

/**
 * Choisit un élément absent de `recent`. Si tout a déjà servi, prend celui
 * utilisé il y a le plus longtemps : jamais deux fois de suite la même phrase.
 */
export function pickFresh(
  rng: Rng,
  items: readonly string[],
  recent: readonly string[],
): string {
  const fresh = items.filter((item) => !recent.includes(item));
  if (fresh.length > 0) return pick(rng, fresh);

  let oldest = items[0];
  let oldestIndex = Infinity;
  for (const item of items) {
    const index = recent.lastIndexOf(item);
    if (index < oldestIndex) {
      oldest = item;
      oldestIndex = index;
    }
  }
  return oldest;
}
