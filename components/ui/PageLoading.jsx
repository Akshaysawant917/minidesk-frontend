export default function PageLoading({ label }) {
  return (
    <div role="status" className="space-y-6">
      <span className="sr-only">{label}</span>
      <div className="h-12 w-64 max-w-full rounded-xl bg-subtle motion-safe:animate-pulse" />
      <div className="h-36 rounded-3xl bg-subtle motion-safe:animate-pulse" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-48 rounded-3xl bg-subtle motion-safe:animate-pulse" />
        ))}
      </div>
    </div>
  );
}
