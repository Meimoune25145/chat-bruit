import { PersonaAvatar } from "./PersonaAvatar";
import { QuoteOfTheDay } from "./QuoteOfTheDay";

/** Haut de la présentation : badge, avatar et nom. Toujours au-dessus du chat. */
export function HeroIntro() {
  return (
    <div className="flex flex-col items-center text-center md:items-start md:text-left">
      <span className="rounded-full bg-accent-soft px-4 py-2 text-xs font-bold uppercase tracking-wider text-accent-strong transition-colors duration-700">
        Votre penseur préféré (ou presque)
      </span>

      <PersonaAvatar />

      <h2 className="text-3xl font-black leading-tight md:text-5xl">
        Monsieur
        <br className="hidden md:block" />{" "}
        <span className="text-accent-strong transition-colors duration-700">N’importequoi.</span>
      </h2>
    </div>
  );
}

/** Bas de la présentation : description et pensée du jour. Sous le chat sur mobile. */
export function HeroDetails() {
  return (
    <div className="flex flex-col items-center text-center md:items-start md:text-left">
      <p className="max-w-sm text-lg leading-8 text-ink-soft">
        Philosophe du dimanche, expert en raisonnements douteux et
        spécialiste des réponses qui ne servent absolument à rien.
      </p>

      <QuoteOfTheDay />
    </div>
  );
}
