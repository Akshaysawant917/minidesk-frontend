import { apiClient } from "./client";

export const getActiveTodos = async (tag = "all") => {
  const params = new URLSearchParams();
  if (tag && tag !== "all") params.append("tag", tag);

  const query = params.toString();
  const res = await apiClient.get(`/todos${query ? `?${query}` : ""}`);
  return res.data;
};

export const getCompletedTodos = async (cursor, limit = 10) => {
  const params = new URLSearchParams();
  if (cursor) params.append("cursor", cursor);
  params.append("limit", limit);

  const res = await apiClient.get(`/todos/completed?${params.toString()}`);
  return res.data;
};

export const createTodo = async (content, status, tag) => {
  const res = await apiClient.post("/todos", {
    content,
    status,
    tag,
  });
  return res.data;
};

export const getTags = async () => {
  const res = await apiClient.get("/todos/tags");
  return res.data.tags;
};

export const updateTodo = async (id, changes) => {
  const res = await apiClient.patch(`/todos/${id}`, changes);
  return res.data;
};

export const deleteTodo = async (id) => {
  const res = await apiClient.delete(`/todos/${id}`);
  return res.data;
};

export const toggleTodoDone = async (id, completed) => {
  const res = await apiClient.patch(`/todos/${id}`, {
    completed,
  });
  return res.data;
};
