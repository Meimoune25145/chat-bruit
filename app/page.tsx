import { Chat } from "@/components/chat/Chat";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/persona/Hero";

// Composant serveur : seul <Chat /> (et ses enfants) est envoyé au navigateur
// sous forme de JavaScript interactif.
export default function Home() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <SiteHeader />

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-[0.85fr_1.15fr] md:py-20">
        <Hero />
        <Chat />
      </section>

      <SiteFooter />
    </main>
  );
}
