import { Chat } from "@/components/chat/Chat";
import { ChatProvider } from "@/components/chat/ChatProvider";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Hero } from "@/components/persona/Hero";

// Composant serveur : seuls <ChatProvider> et les composants interactifs
// (chat, avatar, pensée du jour) sont envoyés au navigateur en JavaScript.
export default function Home() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      <ChatProvider>
        <SiteHeader />

        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 md:grid-cols-[0.85fr_1.15fr] md:py-20">
          <Hero />
          <Chat />
        </section>

        <SiteFooter />
      </ChatProvider>
    </main>
  );
}
