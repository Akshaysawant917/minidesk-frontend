import { Check, MoreVertical } from "lucide-react";
import { iconButton } from "@/components/ui/styles";
import { priorities, tagLabel } from "./tags";

const menuItem = "w-full cursor-pointer rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-subtle";

export default function TodoItem({ todo, onToggleDone, onMove, onEdit, onDelete, menuTodoId, setMenuTodoId, dragging, setDragging }) {
  const isMenuOpen = menuTodoId === todo.id;

  const choose = (action) => {
    setMenuTodoId(null);
    action(todo);
  };

  return (
    <li
      draggable
      onDragStart={(event) => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", todo.content); // Firefox needs some data to start a drag
        setMenuTodoId(null);
        setDragging(todo);
      }}
      onDragEnd={() => setDragging(null)}
      className={`flex cursor-grab items-start gap-1 rounded-2xl bg-canvas p-2 transition hover:bg-subtle active:cursor-grabbing ${
        dragging?.id === todo.id ? "opacity-40" : ""
      }`}
    >
      <button
        type="button"
        onClick={() => onToggleDone(todo)}
        aria-label={`Mark "${todo.content}" as done`}
        className="group grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full"
      >
        <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-muted transition-colors group-hover:border-fg group-hover:bg-fg">
          <Check className="h-4 w-4 text-surface opacity-0 transition-opacity group-hover:opacity-100" strokeWidth={3} />
        </span>
      </button>

      <div className="min-w-0 flex-1 py-2">
        <p className="break-words leading-snug">{todo.content}</p>
        {todo.tag && <p className="mt-1 text-sm text-muted">{tagLabel(todo.tag)}</p>}
      </div>

      <div
        className="relative"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => event.key === "Escape" && setMenuTodoId(null)}
      >
        <button
          type="button"
          onClick={() => setMenuTodoId(isMenuOpen ? null : todo.id)}
          aria-label={`Options for "${todo.content}"`}
          aria-expanded={isMenuOpen}
          className={iconButton}
        >
          <MoreVertical className="h-5 w-5" />
        </button>

        {isMenuOpen && (
          <div className="absolute right-0 top-11 z-20 w-48 rounded-2xl border border-line bg-surface p-1.5 shadow-xl">
            <button type="button" onClick={() => choose(onEdit)} className={menuItem}>
              Edit
            </button>
            {priorities
              .filter((priority) => priority.value !== todo.status)
              .map((priority) => (
                <button
                  key={priority.value}
                  type="button"
                  onClick={() => onMove(todo, priority.value)}
                  className={menuItem}
                >
                  Move to {priority.label.toLowerCase()}
                </button>
              ))}
            <button type="button" onClick={() => choose(onDelete)} className={menuItem}>
              Delete
            </button>
          </div>
        )}
      </div>
    </li>
  );
}
