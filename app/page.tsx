
"use client";

import { useState } from "react";

type Message = {
  role: "user" | "bot";
  content: string;
};

const replies = [
  "Quelle question magnifique ! Je l'avais justement oubliée hier. Mais laissez-moi vous expliquer pourquoi les chaussettes disparaissent toujours par paires... C'est une conspiration textile ! 🧦",
  "Ah ! Vous touchez à un sujet que je maîtrise parfaitement... enfin, je crois. Mon dernier neurone est actuellement en pause café. ☕",
  "Excellente question ! Selon mes recherches très peu scientifiques, la réponse est probablement 42. Pourquoi ? Parce que 43 serait franchement prétentieux. 🤓",
  "Je refuse de répondre à cette question pour des raisons philosophiques que je viens d'inventer. Parlons plutôt de la vie secrète des fourchettes. 🍴",
  "Écoutez bien : le problème n'est pas votre question. Le problème, c'est que l'univers n'a toujours pas lu mon dernier livre. 📚",
  "Je vois que vous êtes une personne de culture. Malheureusement, je suis actuellement en conflit avec la logique. Revenez après ma sieste intellectuelle. 😴",
];

const suggestions = [
  "Pourquoi les poissons ne parlent-ils pas ?",
  "Quel est le sens de la vie ?",
  "Pourquoi le lundi existe-t-il ?",
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      content:
        "Ah ! Un visiteur ! Bienvenue dans mon humble laboratoire de la pensée inutile. Je suis Monsieur N'importequoi, philosophe diplômé de l'Université des idées douteuses. Posez-moi une question... ou ne le faites pas. Je suis très occupé à penser à des choses.",
    },
  ]);

  const [input, setInput] = useState("");

  function sendMessage(text: string) {
    const question = text.trim();
    if (!question) return;

    const answer = replies[Math.floor(Math.random() * replies.length)];

    setMessages((previous) => [
      ...previous,
      { role: "user", content: question },
      { role: "bot", content: answer },
    ]);

    setInput("");
  }

  return (
    <main className="min-h-screen bg-[#f6f0e7] text-[#30251f]">
      <header className="flex items-center justify-between border-b border-[#e7d9c8] px-6 py-5 md:px-12">
        <div>
          <h1 className="text-2xl font-black tracking-tight">
            CHAT<span className="text-[#e87950]">'</span>BRUIT
          </h1>
          <p className="text-xs tracking-widest text-[#927b69]">
            LE CHATBOT QUI PENSE DE TRAVERS
          </p>
        </div>

        <div className="rounded-full border border-[#ddcbb7] bg-white px-4 py-2 text-xs font-bold">
          PHILOSOPHIE NON GARANTIE
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[0.85fr_1.15fr] md:py-20">
        <div className="flex flex-col items-center justify-center text-center md:items-start md:text-left">
          <span className="rounded-full bg-[#f4d7c5] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#a94d31]">
            Votre penseur préféré (ou presque)
          </span>

          <div className="my-8 flex h-64 w-64 items-center justify-center rounded-full bg-[#f0d4a9] text-[125px] shadow-inner">
            🤨
          </div>

          <h2 className="text-4xl font-black leading-tight md:text-5xl">
            Monsieur
            <br />
            <span className="text-[#e87950]">N'importequoi.</span>
          </h2>

          <p className="mt-5 max-w-sm text-lg leading-8 text-[#806c5c]">
            Philosophe du dimanche, expert en raisonnements douteux et
            spécialiste des réponses qui ne servent absolument à rien.
          </p>

          <div className="mt-7 rotate-[-2deg] rounded-xl bg-white px-5 py-4 text-sm font-bold shadow-md">
            « Je pense, donc je suis... probablement. »
          </div>
        </div>

        <div className="flex min-h-[600px] flex-col overflow-hidden rounded-3xl border border-[#e7d9c8] bg-white shadow-xl shadow-[#6c4a2c]/10">
          <div className="flex items-center justify-between border-b border-[#eee5dc] px-6 py-5">
            <div>
              <h3 className="font-black">Le salon des idées douteuses</h3>
              <p className="mt-1 text-xs text-[#9b897a]">
                Une conversation parfaitement inutile.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-green-700">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              En pleine réflexion
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-5 overflow-y-auto bg-[#fdfbf8] p-5">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex items-start gap-3 ${
                  message.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl ${
                    message.role === "bot"
                      ? "bg-[#f0d4a9]"
                      : "bg-[#e8e1f5]"
                  }`}
                >
                  {message.role === "bot" ? "🤨" : "👤"}
                </div>

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${
                    message.role === "bot"
                      ? "rounded-tl-none bg-[#f1e8dd]"
                      : "rounded-tr-none bg-[#e9e1f6]"
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-[#eee5dc] p-5">
            <p className="mb-3 text-xs font-bold text-[#9b897a]">
              BESOIN D'INSPIRATION ?
            </p>

            <div className="mb-5 flex flex-wrap gap-2">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                  className="rounded-full border border-[#e7d9c8] px-3 py-2 text-xs transition hover:border-[#e87950] hover:bg-[#fff1e9]"
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Posez une question... quelle qu'elle soit !"
                className="min-w-0 flex-1 rounded-xl border border-[#e7d9c8] bg-[#fdfbf8] px-4 py-3 text-sm outline-none transition focus:border-[#e87950]"
              />

              <button
                type="submit"
                className="rounded-xl bg-[#e87950] px-5 py-3 font-bold text-white transition hover:bg-[#c95f39] disabled:opacity-40"
                disabled={!input.trim()}
              >
                Envoyer ↗
              </button>
            </form>

            <p className="mt-3 text-center text-[10px] text-[#a99a8d]">
              Attention : toute ressemblance avec un raisonnement logique
              serait purement accidentelle.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e7d9c8] px-6 py-6 text-center text-xs text-[#9b897a]">
        CHAT'BRUIT © 2025 — La créativité avant la logique.
      </footer>
    </main>
  );
}
