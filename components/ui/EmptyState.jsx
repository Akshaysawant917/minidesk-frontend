export default function EmptyState({ icon: Icon, title, text, children }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-line px-6 py-16 text-center">
      <span className="grid h-16 w-16 -rotate-6 place-items-center rounded-2xl bg-fg text-surface">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </span>
      <h2 className="mt-6 font-display text-2xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-md text-muted">{text}</p>
      {children && <div className="mt-6">{children}</div>}
    </div>
  );
}
