import { Check, Trash2, Undo2 } from "lucide-react";
import Panel from "@/components/dashboard/Panel";
import LoadMore from "@/components/ui/LoadMore";
import { iconButton } from "@/components/ui/styles";

export default function CompletedTodosSection({ items, hasMore, loading, onLoadMore, onPutBack, onDelete }) {
  return (
    <Panel title="Done">
      {items.length === 0 ? (
        <p className="text-muted">Tasks you finish will show up here.</p>
      ) : (
        <>
          <ul className="grid gap-x-10 md:grid-cols-2">
            {items.map((todo) => (
              <li key={todo.id} className="flex items-center gap-3 border-b border-line py-1.5">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-fg text-surface">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1 break-words text-muted line-through">{todo.content}</span>
                <span className="flex shrink-0">
                  <button
                    type="button"
                    onClick={() => onPutBack(todo)}
                    aria-label={`Put "${todo.content}" back`}
                    title="Put back"
                    className={iconButton}
                  >
                    <Undo2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(todo)}
                    aria-label={`Delete "${todo.content}"`}
                    title="Delete"
                    className={iconButton}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </span>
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
