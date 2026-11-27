import { Chat } from "@/components/chat/Chat";
import { ChatProvider } from "@/components/chat/ChatProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeroDetails, HeroIntro } from "@/components/persona/Hero";

// Composant serveur : seuls <ChatProvider> et les composants interactifs
// (chat, avatar, pensée du jour) sont envoyés au navigateur en JavaScript.
export default function Home() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <ChatProvider>
        <SiteHeader />

        {/*
          Mobile : présentation compacte → chat → détails (le chat arrive vite).
          Desktop : présentation à gauche, chat à droite sur toute la hauteur.
        */}
        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-8 [grid-template-areas:'intro'_'chat'_'details'] md:grid-cols-[0.85fr_1.15fr] md:gap-x-10 md:gap-y-6 md:px-6 md:py-20 md:[grid-template-areas:'intro_chat'_'details_chat']">
          <div className="[grid-area:intro] md:self-end">
            <HeroIntro />
          </div>
          <div className="[grid-area:chat] md:self-center">
            <Chat />
          </div>
          <div className="[grid-area:details] md:self-start">
            <HeroDetails />
          </div>
        </section>

        <SiteFooter />
      </ChatProvider>
    </main>
  );
}
