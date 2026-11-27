/** Générateur de nombres aléatoires dans [0, 1). Injectable pour les tests. */
export type Rng = () => number;

export type IntentId =
  | "presentation"
  | "insulte"
  | "identite"
  | "etat"
  | "salutation"
  | "merci"
  | "acquiescement"
  | "sens"
  | "amour"
  | "travail"
  | "nourriture"
  | "animaux"
  | "tech"
  | "temps"
  | "argent"
  | "pourquoi"
  | "ouinon"
  | "excuse"
  | "blague"
  | "easterEgg"
  | "general";

export type MoodId =
  | "neutre"
  | "inspire"
  | "vexe"
  | "endormi"
  | "complotiste"
  | "ravi"
  | "confus"
  | "cosmique";

export type EasterEggId = "42" | "viveris" | "ndi";

/** Sujet extrait de la question, prêt à être réinjecté dans une phrase. */
export type Topic = {
  /** « les poissons », « votre chat », « « pizza » » */
  plain: string;
  /** Forme précédée de « de » : « des poissons », « du lundi », « de la vie » */
  de: string;
};

/** Ce que l'utilisateur a dit de lui-même, conjugué pour être resservi. */
export type Fact = {
  /** Verbe à l'imparfait, 2e personne du pluriel : « étiez », « aimiez »… */
  verb: string;
  /** « fatigué », « les pizzas », « votre chat »… */
  complement: string;
};

/** Mémoire de Monsieur N'importequoi entre deux messages. */
export type EngineState = {
  turn: number;
  /** Phrases utilisées récemment, pour éviter les répétitions. */
  recent: string[];
  facts: Fact[];
  topics: Topic[];
  userName: string | null;
  mood: MoodId;
  /** Nombre de messages pendant lesquels il boude encore. */
  sulk: number;
};

export type EngineReply = {
  reply: string;
  intent: IntentId;
  mood: MoodId;
  /** Phrase affichée pendant que Monsieur « réfléchit ». */
  thinkingLine: string;
  /** Durée de la réflexion simulée, en millisecondes. */
  thinkingMs: number;
  state: EngineState;
};
