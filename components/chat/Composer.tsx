import { useState } from "react";

export function Composer({ onSend }: { onSend: (text: string) => void }) {
  const [input, setInput] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSend(input);
        setInput("");
      }}
      className="flex gap-2"
    >
      <label htmlFor="chat-input" className="sr-only">
        Votre question pour Monsieur N’importequoi
      </label>
      <input
        id="chat-input"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder="Posez une question... quelle qu’elle soit !"
        autoComplete="off"
        className="min-w-0 flex-1 rounded-xl border border-line bg-paper px-4 py-3 text-sm outline-none transition focus:border-accent"
      />

      <button
        type="submit"
        className="rounded-xl bg-accent px-5 py-3 font-bold text-white transition hover:bg-accent-hover disabled:opacity-40"
        disabled={!input.trim()}
      >
        Envoyer ↗
      </button>
    </form>
  );
}
