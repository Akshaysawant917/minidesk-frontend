import Modal from "@/components/ui/Modal";
import ErrorNote from "@/components/ui/ErrorNote";
import { field, primaryButton, secondaryButton } from "@/components/ui/styles";

export default function CommandModal({ isOpen, commandText, setCommandText, error, saving, onSubmit, onClose }) {
  if (!isOpen) return null;

  return (
    <Modal title="Add command" onClose={onClose} closeOnBackdrop={false}>
      <form onSubmit={onSubmit} className="space-y-4">
        <label htmlFor="command-text" className="sr-only">
          Command
        </label>
        <textarea
          id="command-text"
          data-autofocus
          placeholder="Paste your command"
          value={commandText}
          onChange={(event) => setCommandText(event.target.value)}
          rows={5}
          spellCheck={false}
          className={`${field} resize-none font-mono leading-6`}
        />

        {error && <ErrorNote>{error}</ErrorNote>}

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={secondaryButton}>
            Cancel
          </button>
          <button type="submit" disabled={saving || !commandText.trim()} className={primaryButton}>
            {saving ? "Saving..." : "Save command"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
