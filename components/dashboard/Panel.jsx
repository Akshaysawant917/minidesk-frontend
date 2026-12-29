import Link from "next/link";

// White box used by every section below the "Ask MiniDesk" card.
export default function Panel({ title, count, href, linkLabel, action, className = "", children }) {
  return (
    <section className={`flex flex-col rounded-3xl border border-line bg-surface p-5 sm:p-7 ${className}`}>
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="flex items-baseline gap-2.5 font-display text-2xl font-semibold tracking-[-0.01em]">
          {title}
          {count !== undefined && <span className="text-lg font-medium text-muted">{count}</span>}
        </h2>
        {action}
        {href && (
          <Link href={href} className="shrink-0 rounded font-medium underline-offset-4 hover:underline">
            {linkLabel}
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export function EmptyPanel({ text, href, linkLabel }) {
  return (
    <div className="flex flex-1 flex-col items-start justify-center gap-4 rounded-2xl bg-subtle p-6">
      <p className="text-muted">{text}</p>
      {href && (
        <Link href={href} className="rounded-full bg-fg px-5 py-2.5 font-medium text-surface hover:opacity-85">
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
