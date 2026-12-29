import { ArrowUp } from "lucide-react";

export default function ChatInput({ value, onChange, onSend, disabled }) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      onSend();
    }
  };

  return (
    <div className="sticky bottom-0 bg-canvas pb-4 pt-2 sm:pb-6">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSend();
        }}
        className="flex items-end gap-2 rounded-3xl border border-transparent bg-night p-2.5 focus-within:border-haze dark:border-line dark:focus-within:border-haze"
      >
        <label htmlFor="chat-message" className="sr-only">
          Ask MiniDesk
        </label>
        <textarea
          id="chat-message"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          placeholder="Ask about your tasks, notes or work logs"
          className="field-sizing-content max-h-40 min-h-12 w-full resize-none bg-transparent px-3.5 py-2.5 text-lg text-white outline-none placeholder:text-haze"
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          aria-label="Send"
          className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-2xl bg-white text-night transition-colors enabled:hover:bg-haze disabled:cursor-not-allowed disabled:bg-raised disabled:text-haze"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </form>
    </div>
  );
}
