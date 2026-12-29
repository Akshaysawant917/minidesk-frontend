export default function ErrorNote({ children, onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-700/40 bg-red-700/5 px-5 py-4 text-red-700 dark:border-red-400/40 dark:text-red-400"
    >
      <p>{children}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="cursor-pointer rounded font-semibold underline underline-offset-4">
          Try again
        </button>
      )}
    </div>
  );
}
