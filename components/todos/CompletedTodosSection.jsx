import { Check } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import LoadMore from "@/components/ui/LoadMore";

export default function CompletedTodosSection({ items, hasMore, loading, onLoadMore }) {
  return (
    <Panel title="Done">
      {items.length === 0 ? (
        <p className="text-muted">Tasks you finish will show up here.</p>
      ) : (
        <>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {items.map((todo) => (
              <li key={todo.id} className="flex items-start gap-3 border-b border-line py-3">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-fg text-surface">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="min-w-0 break-words text-muted line-through">{todo.content}</span>
              </li>
            ))}
          </ul>
          {hasMore && (
            <div className="pt-3">
              <LoadMore loading={loading} onClick={onLoadMore}>
                Show more finished tasks
              </LoadMore>
            </div>
          )}
        </>
      )}
    </Panel>
  );
}
