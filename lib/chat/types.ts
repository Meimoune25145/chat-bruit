import type { MoodId } from "@/lib/engine";

export type Role = "user" | "bot";

export type Message = {
  id: string;
  role: Role;
  content: string;
  /** Humeur de Monsieur au moment de la réponse (messages du bot uniquement). */
  mood?: MoodId;
};
