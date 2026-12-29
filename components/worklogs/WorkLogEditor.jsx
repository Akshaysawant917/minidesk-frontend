import { Check } from "lucide-react";
import ErrorNote from "@/components/ui/ErrorNote";
import { primaryButton } from "@/components/ui/styles";

export default function WorkLogEditor({
  content,
  setContent,
  handleEditorKeyDown,
  handleEditorFocus,
  textareaRef,
  handleSave,
  saving,
  todayLogId,
  hasChanges,
  error,
}) {
  const now = new Date();
  const isEmpty = !content.replace(/[-\s\r\n]+/g, "").trim();

  return (
    <section className="overflow-hidden rounded-3xl border border-line bg-surface md:flex">
      <div className="flex items-center gap-4 bg-night px-6 py-4 text-mist dark:bg-raised md:w-52 md:shrink-0 md:flex-col md:items-start md:justify-between md:py-6">
        <p className="font-display text-xl font-semibold">{now.toLocaleDateString("en-US", { weekday: "long" })}</p>
        <p className="order-first font-display text-5xl font-semibold leading-none tracking-[-0.04em] md:order-none md:text-8xl">
          {now.getDate()}
        </p>
        <p className="ml-auto whitespace-nowrap font-medium md:ml-0">
          {now.toLocaleDateString("en-US", { month: "short", year: "numeric" })}
        </p>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-5 sm:p-7">
        <label htmlFor="today-log" className="sr-only">
          Today’s work log
        </label>
        <textarea
          id="today-log"
          placeholder="What did you work on? What went well?"
          value={content}
          onChange={(event) => setContent(event.target.value)}
          onKeyDown={handleEditorKeyDown}
          onFocus={handleEditorFocus}
          ref={textareaRef}
          rows={7}
          autoFocus
          className="w-full flex-1 resize-none rounded-xl bg-transparent text-lg leading-8 outline-none placeholder:text-muted"
        />

        {error && (
          <div className="mt-3">
            <ErrorNote>{error}</ErrorNote>
          </div>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line pt-5">
          <button type="button" onClick={handleSave} disabled={saving || isEmpty} className={primaryButton}>
            {saving ? "Saving..." : todayLogId ? "Update today’s log" : "Save today’s log"}
          </button>
          <p role="status" className="flex items-center gap-2 text-muted">
            {todayLogId && !hasChanges && (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Saved
              </>
            )}
            {todayLogId && hasChanges && "You have unsaved changes"}
          </p>
        </div>
      </div>
    </section>
  );
}
