export default function NoteCard({ note, onOpen }) {
  const preview = (note.content || "").trim();

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative mb-4 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-2xl border border-line bg-surface p-5 text-left transition-colors hover:border-fg"
    >
      {/* Folded corner */}
      <span
        aria-hidden="true"
        className="absolute right-0 top-0 h-8 w-8 rounded-bl-xl bg-subtle transition-colors [clip-path:polygon(0_0,100%_100%,0_100%)] group-hover:bg-fg"
      />
      <span
        aria-hidden="true"
        className="absolute right-0 top-0 h-8 w-8 bg-canvas [clip-path:polygon(0_0,100%_0,100%_100%)]"
      />
      <span className="block break-words pr-7 font-display text-xl font-semibold leading-snug">
        {note.title || "Untitled note"}
      </span>
      {preview && (
        <span className="mt-2 line-clamp-6 whitespace-pre-line break-words leading-relaxed text-muted">{preview}</span>
      )}
      <span className="mt-4 block text-sm text-muted">
        {new Date(note.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
      </span>
    </button>
  );
}
