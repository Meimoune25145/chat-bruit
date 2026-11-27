import { useState } from "react";

type ComposerProps = {
  onSend: (text: string) => void;
  /** Vrai pendant que Monsieur réfléchit : on peut écrire, pas envoyer. */
  busy?: boolean;
};

export function Composer({ onSend, busy }: ComposerProps) {
  const [input, setInput] = useState("");
  const canSend = input.trim().length > 0 && !busy;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (!canSend) return;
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
        className="min-w-0 flex-1 rounded-xl border border-line bg-paper px-4 py-3 text-sm transition focus:border-accent-strong"
      />

      <button
        type="submit"
        className="rounded-xl bg-accent-strong px-5 py-3 font-bold text-white transition enabled:hover:bg-accent-hover disabled:opacity-40"
        disabled={!canSend}
      >
        {busy ? "Il réfléchit…" : "Envoyer ↗"}
      </button>
    </form>
  );
}
