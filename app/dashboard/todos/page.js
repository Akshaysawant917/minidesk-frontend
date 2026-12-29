"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getActiveTodos,
  getCompletedTodos,
  createTodo,
  moveTodo,
  toggleTodoDone,
} from "@/api/todos.api";
import CompletedTodosSection from "@/components/todos/CompletedTodosSection";
import TagFilter from "@/components/todos/TagFilter";
import TodoColumn from "@/components/todos/TodoColumn";
import TodoForm from "@/components/todos/TodoForm";
import TodoStats from "@/components/todos/TodoStats";
import { tagLabel } from "@/components/todos/tags";
import ErrorNote from "@/components/ui/ErrorNote";
import PageHeader from "@/components/ui/PageHeader";
import PageLoading from "@/components/ui/PageLoading";

const withoutTodo = (lists, id) => ({
  high: lists.high.filter((todo) => todo.id !== id),
  medium: lists.medium.filter((todo) => todo.id !== id),
  low: lists.low.filter((todo) => todo.id !== id),
});

export default function TodosPage() {
  // --------------------
  // STATE
  // --------------------
  const [activeTodos, setActiveTodos] = useState({ high: [], medium: [], low: [] });
  const [completed, setCompleted] = useState({ items: [], cursor: null, hasMore: true, loading: false });

  const [text, setText] = useState("");
  const [status, setStatus] = useState("high");
  const [tag, setTag] = useState("personal");
  const [selectedTag, setSelectedTag] = useState("all");
  const [menuTodoId, setMenuTodoId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const latestLoad = useRef(0);

  // --------------------
  // LOADERS
  // --------------------
  // Changing the tag keeps the page on screen and only swaps the lists.
  const load = useCallback(async () => {
    const thisLoad = ++latestLoad.current;
    setLoadFailed(false);

    try {
      const [active, done] = await Promise.all([getActiveTodos(selectedTag), getCompletedTodos()]);
      if (thisLoad !== latestLoad.current) return; // a newer tag was picked

      setActiveTodos({
        high: active.high || [],
        medium: active.medium || [],
        low: active.low || [],
      });
      setCompleted({
        items: done.items || [],
        cursor: done.nextCursor || null,
        hasMore: done.hasMore,
        loading: false,
      });
    } catch {
      if (thisLoad === latestLoad.current) setLoadFailed(true);
    } finally {
      if (thisLoad === latestLoad.current) setLoading(false);
    }
  }, [selectedTag]);

  useEffect(() => {
    load();
  }, [load]);

  // --------------------
  // ACTIONS
  // --------------------
  const handleCreate = async (event) => {
    event?.preventDefault();
    if (!text.trim() || creating) return;

    setCreating(true);
    setError("");

    try {
      const todo = await createTodo(text, status, tag);
      const list = ["high", "medium"].includes(todo.status) ? todo.status : "low";
      setActiveTodos((prev) => ({ ...prev, [list]: [todo, ...prev[list]] }));

      // Don't let the tag filter hide the task that was just added
      if (selectedTag !== "all" && selectedTag !== tag) setSelectedTag("all");

      setText("");
      setStatus("high");
      setTag("personal");
    } catch {
      setError("Couldn’t add the task. Try again.");
    } finally {
      setCreating(false);
    }
  };

  const handleMove = async (todo, targetStatus) => {
    setMenuTodoId(null);
    setError("");

    try {
      await moveTodo(todo.id, targetStatus);
      setActiveTodos((prev) => {
        const next = withoutTodo(prev, todo.id);
        next[targetStatus] = [{ ...todo, status: targetStatus }, ...next[targetStatus]];
        return next;
      });
    } catch {
      setError("Couldn’t move the task. Try again.");
    }
  };

  const handleToggleDone = async (todo) => {
    setError("");

    try {
      await toggleTodoDone(todo.id, true);
      setActiveTodos((prev) => withoutTodo(prev, todo.id));
      setCompleted((prev) => ({
        ...prev,
        items: [{ ...todo, completed: true }, ...prev.items.filter((item) => item.id !== todo.id)],
      }));
    } catch {
      setError("Couldn’t mark the task as done. Try again.");
    }
  };

  const loadMoreCompleted = async () => {
    if (!completed.hasMore || completed.loading) return;

    setError("");
    setCompleted((prev) => ({ ...prev, loading: true }));

    try {
      const data = await getCompletedTodos(completed.cursor);
      setCompleted((prev) => ({
        items: [...prev.items, ...data.items],
        cursor: data.nextCursor,
        hasMore: data.hasMore,
        loading: false,
      }));
    } catch {
      setCompleted((prev) => ({ ...prev, loading: false }));
      setError("Couldn’t load more finished tasks. Try again.");
    }
  };

  useEffect(() => {
    const handleOutsideClick = () => setMenuTodoId(null);
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  // --------------------
  // RENDER
  // --------------------
  if (loading) return <PageLoading label="Loading your tasks" />;

  const { high, medium, low } = activeTodos;
  const totalOpen = high.length + medium.length + low.length;
  const headline = totalOpen === 0 ? "Nothing to do" : `${totalOpen} ${totalOpen === 1 ? "task" : "tasks"} to do`;

  const columnProps = {
    onToggleDone: handleToggleDone,
    onMove: handleMove,
    menuTodoId,
    setMenuTodoId,
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={loadFailed ? "Your tasks" : headline}
        text={selectedTag === "all" ? "Start with the high ones." : `Tagged ${tagLabel(selectedTag)}`}
      >
        {!loadFailed && <TodoStats totalHigh={high.length} totalMedium={medium.length} totalLow={low.length} />}
      </PageHeader>

      <TodoForm
        text={text}
        setText={setText}
        tag={tag}
        setTag={setTag}
        status={status}
        setStatus={setStatus}
        handleCreate={handleCreate}
        creating={creating}
      />

      {error && <ErrorNote>{error}</ErrorNote>}

      <TagFilter selectedTag={selectedTag} onSelect={setSelectedTag} />

      {loadFailed ? (
        <ErrorNote onRetry={load}>Couldn’t load your tasks.</ErrorNote>
      ) : (
        <>
          <div className="grid items-start gap-4 lg:grid-cols-3">
            <TodoColumn
              title="High"
              subtitle="What matters now"
              tone="high"
              emptyText="Nothing urgent. You’re all clear."
              todos={high}
              {...columnProps}
            />
            <TodoColumn
              title="Medium"
              subtitle="Next in line"
              tone="medium"
              emptyText="No medium priority tasks."
              todos={medium}
              {...columnProps}
            />
            <TodoColumn
              title="Low"
              subtitle="When you have time"
              tone="low"
              emptyText="No low priority tasks."
              todos={low}
              {...columnProps}
            />
          </div>

          <CompletedTodosSection
            items={completed.items}
            hasMore={completed.hasMore}
            loading={completed.loading}
            onLoadMore={loadMoreCompleted}
          />
        </>
      )}
    </div>
  );
}
