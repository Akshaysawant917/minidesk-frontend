import Modal from "@/components/ui/Modal";
import ErrorNote from "@/components/ui/ErrorNote";
import { field, primaryButton, secondaryButton } from "@/components/ui/styles";

export default function BookmarkModal({ show, title, setTitle, url, setUrl, error, creating, onSubmit, onClose }) {
  if (!show) return null;

  return (
    <Modal title="Add bookmark" onClose={onClose} width="max-w-md" closeOnBackdrop={false}>
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="bookmark-url" className="mb-2 block font-medium">
            Link
          </label>
          <input
            id="bookmark-url"
            data-autofocus
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            className={field}
          />
        </div>
        <div>
          <label htmlFor="bookmark-title" className="mb-2 block font-medium">
            Name
          </label>
          <input
            id="bookmark-title"
            type="text"
            placeholder="GitHub"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            autoComplete="off"
            className={field}
          />
        </div>

        {error && <ErrorNote>{error}</ErrorNote>}

        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className={secondaryButton}>
            Cancel
          </button>
          <button type="submit" disabled={creating || !title.trim() || !url.trim()} className={primaryButton}>
            {creating ? "Saving..." : "Save bookmark"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
