/** Pensées absurdes du jour. La première sert de valeur par défaut (rendu serveur). */
export const QUOTES = [
  "Je pense, donc je suis... probablement.",
  "Qui vole un œuf vole un œuf. C’est tout, il n’y a pas de suite.",
  "Le doute m’habite. Il ne paie pas de loyer.",
  "Rien ne sert de courir, il faut partir à point. Ou ne pas partir du tout.",
  "Tout ce qui monte redescend, sauf les prix et mon ambition.",
  "Si la vie vous donne des citrons, demandez-lui pourquoi.",
  "L’important, ce n’est pas la destination, c’est de savoir où sont les toilettes.",
  "Un tiens vaut mieux que deux tu l’auras, mais trois tu l’auras, c’est déjà beaucoup.",
  "La nuit porte conseil. Le jour, elle se repose.",
  "On n’est jamais mieux servi que par soi-même, sauf au restaurant.",
  "Il n’y a pas de sot métier. Il n’y a que des chaussettes dépareillées.",
  "Le silence est d’or. Je suis donc très pauvre.",
];

/** Une pensée différente chaque jour, la même pour tout le monde ce jour-là. */
export function quoteForDay(dayKey: string): string {
  let hash = 0;
  for (const char of dayKey) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return QUOTES[hash % QUOTES.length];
}
