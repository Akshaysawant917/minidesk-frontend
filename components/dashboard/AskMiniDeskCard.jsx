"use client";

import { ArrowUp, Sparkles } from "lucide-react";

const suggestions = ["What did I work on this week?", "What are my pending tasks?", "Summarize my recent work"];

export default function AskMiniDeskCard({ value, onChange, onAsk }) {
  return (
    <section className="flex flex-col justify-between gap-8 rounded-3xl bg-night p-5 text-mist sm:p-8 dark:border dark:border-line">
      <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-[-0.02em] sm:text-4xl">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-night">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </span>
        What do you want to know?
      </h2>

      <div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onAsk(value);
          }}
          className="flex items-center gap-2 rounded-2xl border border-white/20 bg-raised p-2 focus-within:border-white"
        >
          <label htmlFor="ask-minidesk" className="sr-only">
            Ask MiniDesk
          </label>
          <input
            id="ask-minidesk"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="Ask about your tasks, notes or work logs"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-lg text-white outline-none placeholder:text-haze"
          />
          <button
            type="submit"
            aria-label="Ask MiniDesk"
            className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-xl bg-white text-night transition-colors hover:bg-haze"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
        </form>

        <div className="mt-3 flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => onAsk(suggestion)}
              className="cursor-pointer rounded-full border border-white/20 px-4 py-2 text-left text-mist transition-colors hover:border-white hover:text-white"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
