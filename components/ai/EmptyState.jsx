const promptSuggestions = [
  "What did I work on this week?",
  "What are my pending tasks?",
  "Find my notes about MiniDesk",
  "Give me a summary of my recent work",
];

export default function EmptyState({ onSelectPrompt }) {
  return (
    <div className="my-auto py-8">
      <h1 className="max-w-2xl font-display text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-7xl">
        Ask your desk anything
      </h1>
      <p className="mt-5 max-w-xl text-lg text-muted">
        MiniDesk reads your tasks, notes, work logs and jobs, then answers from them.
      </p>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2">
        {promptSuggestions.map((suggestion) => (
          <li key={suggestion}>
            <button
              type="button"
              onClick={() => onSelectPrompt(suggestion)}
              className="h-full w-full cursor-pointer rounded-2xl border border-line bg-surface px-5 py-4 text-left text-lg font-medium transition-colors hover:border-fg hover:bg-fg hover:text-surface"
            >
              {suggestion}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
