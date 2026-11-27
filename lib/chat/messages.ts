import type { MoodId, Rng } from "@/lib/engine";
import type { Message, Role } from "./types";

export const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "bot",
  mood: "neutre",
  content:
    "Ah ! Un visiteur ! Bienvenue dans mon humble laboratoire de la pensée inutile. Je suis Monsieur N’importequoi, philosophe diplômé de l’Université des idées douteuses. Posez-moi une question... ou ne le faites pas. Je suis très occupé à penser à des choses.",
};

/**
 * Réservoir de suggestions. Les trois premières sont affichées au chargement
 * (identiques côté serveur et client) ; les suivantes arrivent au fil de la
 * conversation. Certaines mènent volontairement à des easter eggs.
 */
export const SUGGESTION_POOL = [
  "Pourquoi les poissons ne parlent-ils pas ?",
  "Quel est le sens de la vie ?",
  "Pourquoi le lundi existe-t-il ?",
  "Raconte-moi une blague",
  "Que penses-tu de 42 ?",
  "C’est quoi la Nuit de l’Info ?",
  "Tu connais Viveris ?",
  "Est-ce que mon chat m’aime ?",
  "Comment devenir riche ?",
  "Qui es-tu vraiment ?",
  "Quel temps fera-t-il demain ?",
  "Faut-il mettre de l’ananas sur la pizza ?",
  "L’intelligence artificielle va-t-elle nous remplacer ?",
  "Pourquoi les pigeons nous regardent-ils ?",
  "Comment survivre à une réunion ?",
  "C’est quoi l’amour ?",
  "Je m’appelle Camille",
  "Je suis fatigué",
  "Comment ça va ?",
  "Les licornes existent-elles ?",
];

export const INITIAL_SUGGESTIONS = SUGGESTION_POOL.slice(0, 3);

/** Tire `count` nouvelles suggestions, différentes de celles affichées. */
export function drawSuggestions(current: readonly string[], rng: Rng, count = 3): string[] {
  const available = SUGGESTION_POOL.filter((suggestion) => !current.includes(suggestion));
  const drawn: string[] = [];
  while (drawn.length < count && available.length > 0) {
    const index = Math.floor(rng() * available.length);
    drawn.push(...available.splice(index, 1));
  }
  return drawn;
}

let nextId = 0;

/**
 * L'horodatage rend l'identifiant unique même après un rechargement de page,
 * quand des messages sauvegardés côtoient de nouveaux messages.
 */
export function createMessage(role: Role, content: string, mood?: MoodId): Message {
  nextId += 1;
  return { id: `${role}-${Date.now().toString(36)}-${nextId}`, role, content, mood };
}
