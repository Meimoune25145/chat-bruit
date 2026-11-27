type SuggestionsProps = {
  suggestions: string[];
  onPick: (suggestion: string) => void;
};

export function Suggestions({ suggestions, onPick }: SuggestionsProps) {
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
            onClick={() => onPick(suggestion)}
            className="rounded-full border border-line px-3 py-2 text-xs transition hover:border-accent hover:bg-accent-tint"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
}
