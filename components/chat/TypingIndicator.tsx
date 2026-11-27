export function TypingIndicator({ line }: { line: string }) {
  return (
    <div className="flex items-start gap-3">
      <div
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand text-xl"
      >
        🤔
      </div>

      <div className="rounded-2xl rounded-tl-none bg-bubble-bot px-4 py-3 text-sm">
        <span aria-hidden="true" className="mb-1 flex gap-1">
          {[0, 150, 300].map((delay) => (
            <span
              key={delay}
              className="h-2 w-2 rounded-full bg-ink-soft motion-safe:animate-bounce"
              style={{ animationDelay: `${delay}ms` }}
            />
          ))}
        </span>
        <span className="italic text-ink-soft">{line}</span>
      </div>
    </div>
  );
}
