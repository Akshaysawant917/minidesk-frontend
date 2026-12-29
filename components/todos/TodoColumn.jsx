import { useState } from "react";
import TodoItem from "@/components/todos/TodoItem";

const marks = {
  high: "bg-fg",
  medium: "bg-muted/60",
  low: "border-2 border-muted",
};

export default function TodoColumn({
  title,
  subtitle,
  tone,
  emptyText,
  todos,
  onToggleDone,
  onMove,
  onEdit,
  onDelete,
  menuTodoId,
  setMenuTodoId,
  dragging,
  setDragging,
}) {
  const [isOver, setIsOver] = useState(false);
  const canDrop = Boolean(dragging) && dragging.status !== tone;

  // The wrapper is as tall as the longest column, so a task can also be dropped below a short one
  return (
    <div
      onDragOver={(event) => {
        if (!canDrop) return;
        event.preventDefault(); // allows the drop
        event.dataTransfer.dropEffect = "move";
        setIsOver(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOver(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setIsOver(false);
        if (canDrop) onMove(dragging, tone);
        setDragging(null);
      }}
    >
      <section
        className={`rounded-3xl border bg-surface p-4 transition-shadow sm:p-5 ${
          canDrop && isOver ? "border-fg ring-2 ring-fg" : "border-line"
        }`}
      >
        <div className="mb-4 px-1">
          <h2 className="flex items-center gap-3 font-display text-2xl font-semibold tracking-[-0.01em]">
            <span aria-hidden="true" className={`h-3.5 w-3.5 rounded-full ${marks[tone]}`} />
            {title}
            <span className="ml-auto text-lg font-medium text-muted">{todos.length}</span>
          </h2>
          <p className="mt-1 text-muted">{subtitle}</p>
        </div>

        {todos.length === 0 ? (
          <p className="rounded-2xl bg-subtle px-5 py-8 text-center text-muted">{emptyText}</p>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggleDone={onToggleDone}
                onMove={onMove}
                onEdit={onEdit}
                onDelete={onDelete}
                menuTodoId={menuTodoId}
                setMenuTodoId={setMenuTodoId}
                dragging={dragging}
                setDragging={setDragging}
              />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
