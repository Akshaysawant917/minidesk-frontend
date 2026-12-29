"use client";

import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { createNote, deleteNote, updateNote } from "@/api/notes.api";
import { getFolderNotes, NO_FOLDER } from "@/api/folders.api";
import EmptyFolderNotesState from "@/components/notenested/EmptyFolderNotesState";
import FolderNotesHeader from "@/components/notenested/FolderNotesHeader";
import NoteCard from "@/components/notenested/NoteCard";
import NoteEditorModal from "@/components/notenested/NoteEditorModal";
import NoteModal from "@/components/notenested/NoteModal";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import ErrorNote from "@/components/ui/ErrorNote";
import LoadMore from "@/components/ui/LoadMore";
import PageLoading from "@/components/ui/PageLoading";

export default function FolderNotesPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const folderName = decodeURIComponent(params.folderName || "");
  const folderId = searchParams.get("folderId");
  // What notes are saved with: nothing when this page lists notes without a folder
  const saveFolderId = folderId === NO_FOLDER ? null : folderId;

  const [notes, setNotes] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [selectedNote, setSelectedNote] = useState(null);
  const [deletingNote, setDeletingNote] = useState(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftContent, setDraftContent] = useState("");

  const loadNotes = async () => {
    if (!folderId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setLoadFailed(false);
    try {
      const data = await getFolderNotes(folderId);
      setNotes(data.items || []);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, [folderId]);

  const loadMoreNotes = async () => {
    if (!hasMore || loadingMore) return;

    setLoadingMore(true);
    setError("");
    try {
      const data = await getFolderNotes(folderId, cursor);
      setNotes((prev) => [...prev, ...(data.items || [])]);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch {
      setError("Couldn’t load more notes. Try again.");
    } finally {
      setLoadingMore(false);
    }
  };

  const openEditor = (note) => {
    setSelectedNote(null);
    setError("");
    setEditingId(note?.id || null);
    setDraftTitle(note?.title || "");
    setDraftContent(note?.content || "");
    setEditorOpen(true);
  };

  const closeEditor = () => {
    setEditorOpen(false);
    setError("");
  };

  const handleSave = async () => {
    const title = draftTitle.trim();
    const content = draftContent.trim();
    if (!title || !content || !folderId) return;

    setSaving(true);
    setError("");

    try {
      if (editingId) {
        const updated = await updateNote(editingId, title, content, saveFolderId);
        setNotes((prev) => prev.map((note) => (note.id === editingId ? updated : note)));
      } else {
        const newNote = await createNote(title, content, saveFolderId);
        setNotes((prev) => [newNote, ...prev]);
      }
      closeEditor();
    } catch {
      setError("Couldn’t save the note. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setError("");
    try {
      await deleteNote(deletingNote.id);
      setNotes((prev) => prev.filter((note) => note.id !== deletingNote.id));
    } catch {
      setError("Couldn’t delete the note. Try again.");
    }
  };

  if (loading) return <PageLoading label="Loading notes" />;

  return (
    <div className="space-y-6">
      <FolderNotesHeader folderName={folderName} onAddNote={folderId ? () => openEditor(null) : null} />

      {error && !editorOpen && <ErrorNote>{error}</ErrorNote>}

      {!folderId ? (
        <ErrorNote>This link is missing its folder. Open the folder again from All folders.</ErrorNote>
      ) : loadFailed ? (
        <ErrorNote onRetry={loadNotes}>Couldn’t load the notes in this folder.</ErrorNote>
      ) : notes.length === 0 ? (
        <EmptyFolderNotesState onAddNote={() => openEditor(null)} />
      ) : (
        <div className="gap-4 md:columns-2 xl:columns-3">
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} onOpen={() => setSelectedNote(note)} />
          ))}
        </div>
      )}

      {hasMore && !loadFailed && (
        <LoadMore loading={loadingMore} onClick={loadMoreNotes}>
          Show more notes
        </LoadMore>
      )}

      {selectedNote && (
        <NoteModal
          note={selectedNote}
          onClose={() => setSelectedNote(null)}
          onEdit={() => openEditor(selectedNote)}
          onDelete={() => {
            setDeletingNote(selectedNote);
            setSelectedNote(null);
          }}
        />
      )}

      {deletingNote && (
        <ConfirmDelete
          title="Delete this note?"
          name={deletingNote.title || "Untitled note"}
          onDelete={handleDelete}
          onClose={() => setDeletingNote(null)}
        />
      )}

      {editorOpen && (
        <NoteEditorModal
          editingId={editingId}
          draftTitle={draftTitle}
          setDraftTitle={setDraftTitle}
          draftContent={draftContent}
          setDraftContent={setDraftContent}
          error={error}
          onClose={closeEditor}
          onSave={handleSave}
          saving={saving}
        />
      )}
    </div>
  );
}
