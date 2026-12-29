import Modal from "@/components/ui/Modal";
import ErrorNote from "@/components/ui/ErrorNote";
import { field, primaryButton, secondaryButton } from "@/components/ui/styles";

export default function NoteEditorModal({
  editingId,
  draftTitle,
  setDraftTitle,
  draftContent,
  setDraftContent,
  error,
  onClose,
  onSave,
  saving,
}) {
  return (
    <Modal title={editingId ? "Edit note" : "New note"} onClose={onClose} width="max-w-3xl" closeOnBackdrop={false}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSave();
        }}
        className="space-y-4"
      >
        <input
          type="text"
          data-autofocus
          aria-label="Note title"
          value={draftTitle}
          onChange={(event) => setDraftTitle(event.target.value)}
          placeholder="Title"
          className={`${field} font-display text-xl font-semibold`}
        />
        <textarea
          aria-label="Note"
          value={draftContent}
          onChange={(event) => setDraftContent(event.target.value)}
          placeholder="Write your note"
          rows={12}
          className={`${field} max-h-[50dvh] resize-none leading-7`}
        />

        {error && <ErrorNote>{error}</ErrorNote>}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={secondaryButton}>
            Cancel
          </button>
          <button type="submit" disabled={!draftTitle.trim() || !draftContent.trim() || saving} className={primaryButton}>
            {saving ? "Saving..." : "Save note"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
