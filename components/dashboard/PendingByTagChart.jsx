import Panel, { EmptyPanel } from "./Panel";

const VISIBLE = 6;

export default function PendingByTagChart({ pendingByTag, chartLoading, failed }) {
  const tags = [...pendingByTag].sort((a, b) => b.count - a.count);
  const total = tags.reduce((sum, item) => sum + item.count, 0);
  const max = tags[0]?.count || 1;
  const rest = tags.slice(VISIBLE);

  return (
    <Panel title="Open tasks by tag" count={chartLoading || failed ? undefined : total}>
      {chartLoading ? (
        <div className="h-56 animate-pulse rounded-2xl bg-subtle motion-reduce:animate-none" />
      ) : failed ? (
        <EmptyPanel text="Couldn’t load your tags. Refresh the page to try again." />
      ) : tags.length === 0 ? (
        <EmptyPanel text="No open tasks right now." />
      ) : (
        <ul className="space-y-4">
          {tags.slice(0, VISIBLE).map((item) => (
            <li key={item.tag}>
              <p className="flex justify-between gap-3">
                <span className="truncate capitalize">{item.tag}</span>
                <span className="font-semibold tabular-nums">{item.count}</span>
              </p>
              <div className="mt-1.5 h-2.5 rounded-full bg-subtle">
                <div className="h-full rounded-full bg-fg" style={{ width: `${(item.count / max) * 100}%` }} />
              </div>
            </li>
          ))}
          {rest.length > 0 && (
            <li className="text-muted">
              {rest.reduce((sum, item) => sum + item.count, 0)} more in {rest.length} other{" "}
              {rest.length === 1 ? "tag" : "tags"}
            </li>
          )}
        </ul>
      )}
    </Panel>
  );
}
