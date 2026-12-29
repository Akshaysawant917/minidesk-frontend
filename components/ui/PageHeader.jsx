export default function PageHeader({ title, text, children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5 pb-2 pt-1">
      <div className="min-w-0">
        <h1 className="break-words font-display text-4xl font-semibold leading-none tracking-[-0.03em] sm:text-5xl">
          {title}
        </h1>
        {text && <p className="mt-3 text-lg text-muted">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}
