import { Pencil, Trash2 } from "lucide-react";
import Modal from "@/components/ui/Modal";
import { primaryButton, secondaryButton } from "@/components/ui/styles";

export default function NoteModal({ note, onClose, onEdit, onDelete }) {
  return (
    <Modal title={note.title || "Untitled note"} onClose={onClose} width="max-w-3xl">
      <div className="max-h-[60dvh] overflow-y-auto whitespace-pre-wrap break-words text-lg leading-8">
        {note.content || "This note is empty."}
      </div>
      <div className="mt-6 flex justify-end gap-2 border-t border-line pt-5">
        <button type="button" onClick={onDelete} className={secondaryButton}>
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Delete
        </button>
        <button type="button" onClick={onEdit} className={primaryButton}>
          <Pencil className="h-4 w-4" aria-hidden="true" />
          Edit
        </button>
      </div>
    </Modal>
  );
}
