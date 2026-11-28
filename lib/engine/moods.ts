import { chance, pick } from "./random";
import type { EasterEggId, IntentId, MoodId, Rng } from "./types";

export const MOODS: Record<MoodId, { emoji: string; label: string }> = {
  neutre: { emoji: "🤨", label: "Neutre (en apparence)" },
  inspire: { emoji: "🧐", label: "Inspiré" },
  vexe: { emoji: "😤", label: "Vexé" },
  endormi: { emoji: "😴", label: "Somnolent" },
  complotiste: { emoji: "🕵️", label: "Complotiste" },
  ravi: { emoji: "😄", label: "Ravi" },
  confus: { emoji: "😵‍💫", label: "Confus" },
  cosmique: { emoji: "🤯", label: "Cosmique" },
};

const EGG_MOODS: Record<EasterEggId, MoodId> = {
  "42": "cosmique",
  viveris: "ravi",
  ndi: "endormi",
};

type MoodInput = {
  intent: IntentId;
  egg: EasterEggId | null;
  shouting: boolean;
  sulking: boolean;
};

export function decideMood(
  { intent, egg, shouting, sulking }: MoodInput,
  rng: Rng,
): MoodId {
  if (shouting || sulking || intent === "insulte") return "vexe";
  if (egg) return EGG_MOODS[egg];

  switch (intent) {
    case "excuse":
    case "merci":
    case "presentation":
    case "salutation":
    case "blague":
      return "ravi";
    case "sens":
    case "pourquoi":
      return chance(rng, 0.7) ? "inspire" : "confus";
    case "tech":
    case "argent":
    case "consommation":
      return chance(rng, 0.7) ? "complotiste" : "confus";
    case "meteo":
    case "etudes":
    case "quotidien":
      return chance(rng, 0.5) ? "endormi" : "confus";
    case "travail":
      return chance(rng, 0.5) ? "endormi" : "complotiste";
    case "acquiescement":
      return chance(rng, 0.6) ? "endormi" : "neutre";
    default:
      return pick(rng, ["neutre", "neutre", "confus", "inspire", "complotiste"] as const);
  }
}
