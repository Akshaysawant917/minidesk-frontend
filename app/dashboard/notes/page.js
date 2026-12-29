"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { createFolder, getFolderNotes, getFolders, NO_FOLDER } from "@/api/folders.api";
import EmptyFoldersState from "@/components/notes/EmptyFoldersState";
import FolderCard from "@/components/notes/FolderCard";
import FolderCreateForm from "@/components/notes/FolderCreateForm";
import ErrorNote from "@/components/ui/ErrorNote";
import PageHeader from "@/components/ui/PageHeader";
import PageLoading from "@/components/ui/PageLoading";
import { primaryButton } from "@/components/ui/styles";

export default function NotesPage() {
  const router = useRouter();
  const [folders, setFolders] = useState([]);
  const [folderName, setFolderName] = useState("");
  const [showFolderInput, setShowFolderInput] = useState(false);
  const [creatingFolder, setCreatingFolder] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [error, setError] = useState("");

  const loadFolders = async () => {
    setLoadFailed(false);
    try {
      const [data, looseNotes] = await Promise.all([
        getFolders(),
        getFolderNotes(NO_FOLDER, null, 1).catch(() => ({ items: [] })),
      ]);
      const all = Array.isArray(data) ? data : data?.items || [];
      // Notes without a folder get a card of their own, so they can be found
      setFolders(looseNotes.items?.length ? [...all, { id: NO_FOLDER, name: "No folder" }] : all);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFolders();
  }, []);

  const handleCreateFolder = async () => {
    const name = folderName.trim();
    if (!name) return;

    setCreatingFolder(true);
    setError("");

    try {
      const newFolder = await createFolder(name);
      setFolders((prev) => [newFolder, ...prev]);
      setFolderName("");
      setShowFolderInput(false);
      router.push(`/dashboard/notes/${encodeURIComponent(newFolder.name)}?folderId=${newFolder.id}`);
    } catch (err) {
      setError(
        err?.response?.status === 409
          ? "You already have a folder with this name."
          : "Couldn’t create the folder. Try again."
      );
    } finally {
      setCreatingFolder(false);
    }
  };

  const closeForm = () => {
    setShowFolderInput(false);
    setFolderName("");
    setError("");
  };

  if (loading) return <PageLoading label="Loading your folders" />;

  return (
    <div className="space-y-6">
      <PageHeader title="Your folders" text="Open one to read or add notes.">
        <button type="button" onClick={() => setShowFolderInput(true)} className={primaryButton}>
          <Plus className="h-4 w-4" aria-hidden="true" />
          New folder
        </button>
      </PageHeader>

      {showFolderInput && (
        <FolderCreateForm
          folderName={folderName}
          setFolderName={setFolderName}
          creatingFolder={creatingFolder}
          error={error}
          onCreate={handleCreateFolder}
          onCancel={closeForm}
        />
      )}

      {loadFailed ? (
        <ErrorNote onRetry={loadFolders}>Couldn’t load your folders.</ErrorNote>
      ) : folders.length === 0 ? (
        <EmptyFoldersState onCreate={() => setShowFolderInput(true)} />
      ) : (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-6">
          {folders.map((folder) => (
            <FolderCard key={folder.id} folder={folder} />
          ))}
        </div>
      )}
    </div>
  );
}
