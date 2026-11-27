export function Hero() {
  return (
    <div className="flex flex-col items-center justify-center text-center md:items-start md:text-left">
      <span className="rounded-full bg-accent-soft px-4 py-2 text-xs font-bold uppercase tracking-wider text-accent-strong">
        Votre penseur préféré (ou presque)
      </span>

      <div
        role="img"
        aria-label="Monsieur N’importequoi, sourcil levé"
        className="my-8 flex h-64 w-64 items-center justify-center rounded-full bg-sand text-[125px] shadow-inner"
      >
        🤨
      </div>

      <h2 className="text-4xl font-black leading-tight md:text-5xl">
        Monsieur
        <br />
        <span className="text-accent">N’importequoi.</span>
      </h2>

      <p className="mt-5 max-w-sm text-lg leading-8 text-ink-soft">
        Philosophe du dimanche, expert en raisonnements douteux et
        spécialiste des réponses qui ne servent absolument à rien.
      </p>

      <div className="mt-7 -rotate-2 rounded-xl bg-white px-5 py-4 text-sm font-bold shadow-md">
        « Je pense, donc je suis... probablement. »
      </div>
    </div>
  );
}
