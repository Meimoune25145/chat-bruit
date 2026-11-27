export function SiteHeader() {
  return (
    <header className="flex items-center justify-between border-b border-line px-6 py-5 md:px-12">
      <div>
        <h1 className="text-2xl font-black tracking-tight">
          CHAT<span className="text-accent">&apos;</span>BRUIT
        </h1>
        <p className="text-xs tracking-widest text-muted-strong">
          LE CHATBOT QUI PENSE DE TRAVERS
        </p>
      </div>

      <div className="rounded-full border border-line-strong bg-white px-4 py-2 text-xs font-bold">
        PHILOSOPHIE NON GARANTIE
      </div>
    </header>
  );
}
