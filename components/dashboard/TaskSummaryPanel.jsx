import Link from "next/link";
import Panel, { EmptyPanel } from "./Panel";

export default function TaskSummaryPanel({ items, count }) {
  return (
    <Panel title="Do these first" href="/dashboard/todos" linkLabel="All tasks">
      {items.length === 0 ? (
        <EmptyPanel
          text="No high priority tasks. Everything urgent is done."
          href="/dashboard/todos"
          linkLabel="Add a task"
        />
      ) : (
        <ul className="space-y-2">
          {items.map((todo) => (
            <li key={todo.id}>
              <Link
                href="/dashboard/todos"
                className="flex gap-3.5 rounded-2xl bg-subtle px-4 py-3.5 transition-colors hover:bg-line"
              >
                <span aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 rounded-full border-2 border-fg" />
                <span className="line-clamp-2 min-w-0 break-words leading-snug">{todo.content}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {count > items.length && <p className="mt-4 text-muted">{count - items.length} more on the tasks page</p>}
    </Panel>
  );
}
