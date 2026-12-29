"use client";

import { useState } from "react";
import Modal from "./Modal";
import { dangerButton, secondaryButton } from "./styles";

// onDelete does the work and reports its own errors; the dialog closes afterwards.
export default function ConfirmDelete({ title, name, onDelete, onClose }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete();
    onClose();
  };

  return (
    <Modal title={title} onClose={onClose} width="max-w-md">
      <p className="line-clamp-3 break-words font-medium">{name}</p>
      <p className="mt-1 text-muted">You can’t undo this.</p>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" data-autofocus onClick={onClose} className={secondaryButton}>
          Keep it
        </button>
        <button type="button" onClick={handleDelete} disabled={deleting} className={dangerButton}>
          {deleting ? "Deleting..." : "Delete"}
        </button>
      </div>
    </Modal>
  );
}
