import Link from "next/link";

export default function StatCard({ href, value, label, note, highlighted = false }) {
  return (
    <Link
      href={href}
      className={`flex flex-col justify-between gap-4 rounded-3xl p-5 transition-colors sm:p-6 ${
        highlighted ? "bg-fg text-surface transition-opacity hover:opacity-85" : "border border-line bg-surface hover:border-fg"
      }`}
    >
      <span className="font-display text-6xl font-semibold leading-none tracking-[-0.04em]">{value}</span>
      <span>
        <span className="block text-lg font-semibold leading-tight">{label}</span>
        {note && <span className={highlighted ? "" : "text-muted"}>{note}</span>}
      </span>
    </Link>
  );
}
