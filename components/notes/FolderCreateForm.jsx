import Modal from "@/components/ui/Modal";
import ErrorNote from "@/components/ui/ErrorNote";
import { field, primaryButton, secondaryButton } from "@/components/ui/styles";

export default function FolderCreateForm({ folderName, setFolderName, creatingFolder, error, onCreate, onCancel }) {
  return (
    <Modal title="New folder" onClose={onCancel} width="max-w-md" closeOnBackdrop={false}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onCreate();
        }}
        className="space-y-4"
      >
        <div>
          <label htmlFor="folder-name" className="mb-2 block font-medium">
            Folder name
          </label>
          <input
            id="folder-name"
            data-autofocus
            type="text"
            value={folderName}
            onChange={(event) => setFolderName(event.target.value)}
            autoComplete="off"
            className={field}
          />
        </div>

        {error && <ErrorNote>{error}</ErrorNote>}

        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onCancel} className={secondaryButton}>
            Cancel
          </button>
          <button type="submit" disabled={!folderName.trim() || creatingFolder} className={primaryButton}>
            {creatingFolder ? "Creating..." : "Create folder"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
