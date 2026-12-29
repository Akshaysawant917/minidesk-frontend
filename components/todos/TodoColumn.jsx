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
  menuTodoId,
  setMenuTodoId,
}) {
  return (
    <section className="rounded-3xl border border-line bg-surface p-4 sm:p-5">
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
              menuTodoId={menuTodoId}
              setMenuTodoId={setMenuTodoId}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
