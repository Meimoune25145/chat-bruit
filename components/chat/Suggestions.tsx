type SuggestionsProps = {
  suggestions: string[];
  onPick: (suggestion: string) => void;
  onShuffle: () => void;
  disabled?: boolean;
};

export function Suggestions({ suggestions, onPick, onShuffle, disabled }: SuggestionsProps) {
  return (
    <div className="mb-5">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-xs font-bold text-muted">BESOIN D’INSPIRATION ?</p>
        <button
          type="button"
          onClick={onShuffle}
          disabled={disabled}
          className="rounded-full px-2 py-1 text-xs font-bold text-muted transition enabled:hover:bg-accent-tint enabled:hover:text-accent-strong disabled:opacity-50"
        >
          🎲 Autres idées
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            disabled={disabled}
            onClick={() => onPick(suggestion)}
            className="rounded-full border border-line px-3 py-2 text-xs transition enabled:hover:border-accent enabled:hover:bg-accent-tint disabled:opacity-50"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
