import type { Message, Role } from "./types";

export const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "bot",
  content:
    "Ah ! Un visiteur ! Bienvenue dans mon humble laboratoire de la pensée inutile. Je suis Monsieur N’importequoi, philosophe diplômé de l’Université des idées douteuses. Posez-moi une question... ou ne le faites pas. Je suis très occupé à penser à des choses.",
};

export const SUGGESTIONS = [
  "Pourquoi les poissons ne parlent-ils pas ?",
  "Quel est le sens de la vie ?",
  "Pourquoi le lundi existe-t-il ?",
];

let nextId = 0;

export function createMessage(role: Role, content: string): Message {
  nextId += 1;
  return { id: `${role}-${nextId}`, role, content };
}
