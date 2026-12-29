"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import ErrorNote from "@/components/ui/ErrorNote";
import { field, primaryButton, secondaryButton } from "@/components/ui/styles";
import { MAX_TAG_LENGTH, priorities, tagLabel } from "./tags";

// onSave returns true when the task was saved.
export default function TodoEditModal({ todo, tags, onSave, onClose }) {
  const [content, setContent] = useState(todo.content);
  const [status, setStatus] = useState(todo.status);
  const [tag, setTag] = useState(todo.tag ? tagLabel(todo.tag) : "");
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!content.trim() || saving) return;

    setSaving(true);
    setFailed(false);
    const saved = await onSave(todo, { content: content.trim(), status, tag: tag.trim().toLowerCase() || null });
    if (saved) onClose();
    else {
      setFailed(true);
      setSaving(false);
    }
  };

  return (
    <Modal title="Edit task" onClose={onClose} width="max-w-lg" closeOnBackdrop={false}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="mb-2 block font-medium">Task</span>
          <textarea
            data-autofocus
            rows={3}
            value={content}
            onChange={(event) => setContent(event.target.value)}
            className={`${field} resize-none`}
          />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block font-medium">Priority</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className={field}>
              {priorities.map((priority) => (
                <option key={priority.value} value={priority.value}>
                  {priority.label}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block font-medium">
              Tag <span className="font-normal text-muted">(optional)</span>
            </span>
            <input
              list="task-tags"
              value={tag}
              maxLength={MAX_TAG_LENGTH}
              onChange={(event) => setTag(event.target.value)}
              className={field}
            />
            <datalist id="task-tags">
              {tags.map((item) => (
                <option key={item} value={tagLabel(item)} />
              ))}
            </datalist>
          </label>
        </div>

        {failed && <ErrorNote>Couldn’t save the task. Try again.</ErrorNote>}

        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className={secondaryButton}>
            Cancel
          </button>
          <button type="submit" disabled={!content.trim() || saving} className={primaryButton}>
            {saving ? "Saving..." : "Save task"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
