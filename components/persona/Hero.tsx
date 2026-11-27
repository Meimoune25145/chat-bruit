import { PersonaAvatar } from "./PersonaAvatar";
import { QuoteOfTheDay } from "./QuoteOfTheDay";

export function Hero() {
  return (
    <div className="flex flex-col items-center justify-center text-center md:items-start md:text-left">
      <span className="rounded-full bg-accent-soft px-4 py-2 text-xs font-bold uppercase tracking-wider text-accent-strong transition-colors duration-700">
        Votre penseur préféré (ou presque)
      </span>

      <PersonaAvatar />

      <h2 className="text-4xl font-black leading-tight md:text-5xl">
        Monsieur
        <br />
        <span className="text-accent transition-colors duration-700">N’importequoi.</span>
      </h2>

      <p className="mt-5 max-w-sm text-lg leading-8 text-ink-soft">
        Philosophe du dimanche, expert en raisonnements douteux et
        spécialiste des réponses qui ne servent absolument à rien.
      </p>

      <QuoteOfTheDay />
    </div>
  );
}
