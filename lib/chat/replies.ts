import type { Message, Role } from "./types";

export const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "bot",
  content:
    "Ah ! Un visiteur ! Bienvenue dans mon humble laboratoire de la pensée inutile. Je suis Monsieur N'importequoi, philosophe diplômé de l'Université des idées douteuses. Posez-moi une question... ou ne le faites pas. Je suis très occupé à penser à des choses.",
};

export const REPLIES = [
  "Quelle question magnifique ! Je l'avais justement oubliée hier. Mais laissez-moi vous expliquer pourquoi les chaussettes disparaissent toujours par paires... C'est une conspiration textile ! 🧦",
  "Ah ! Vous touchez à un sujet que je maîtrise parfaitement... enfin, je crois. Mon dernier neurone est actuellement en pause café. ☕",
  "Excellente question ! Selon mes recherches très peu scientifiques, la réponse est probablement 42. Pourquoi ? Parce que 43 serait franchement prétentieux. 🤓",
  "Je refuse de répondre à cette question pour des raisons philosophiques que je viens d'inventer. Parlons plutôt de la vie secrète des fourchettes. 🍴",
  "Écoutez bien : le problème n'est pas votre question. Le problème, c'est que l'univers n'a toujours pas lu mon dernier livre. 📚",
  "Je vois que vous êtes une personne de culture. Malheureusement, je suis actuellement en conflit avec la logique. Revenez après ma sieste intellectuelle. 😴",
];

export const SUGGESTIONS = [
  "Pourquoi les poissons ne parlent-ils pas ?",
  "Quel est le sens de la vie ?",
  "Pourquoi le lundi existe-t-il ?",
];

/**
 * Choisit une réponse au hasard.
 * Volontairement hors des composants : le hasard n'a rien à faire dans le
 * rendu React (règle `react-hooks/purity`). Sera remplacé par le moteur
 * d'absurdité en phase P1.
 */
export function pickRandomReply(): string {
  return REPLIES[Math.floor(Math.random() * REPLIES.length)];
}

let nextId = 0;

export function createMessage(role: Role, content: string): Message {
  nextId += 1;
  return { id: `${role}-${nextId}`, role, content };
}
