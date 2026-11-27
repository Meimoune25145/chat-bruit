type SuggestionsProps = {
  suggestions: string[];
  onPick: (suggestion: string) => void;
  disabled?: boolean;
};

export function Suggestions({ suggestions, onPick, disabled }: SuggestionsProps) {
  return (
    <div className="mb-5">
      <p className="mb-3 text-xs font-bold text-muted">
        BESOIN D’INSPIRATION ?
      </p>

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
