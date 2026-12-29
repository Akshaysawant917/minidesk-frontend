"use client";

import { useEffect, useState } from "react";
import { getBookmarks, createBookmark, deleteBookmark } from "@/api/bookmarks.api";
import BookmarksHeader from "@/components/bookmarks/BookmarksHeader";
import BookmarkModal from "@/components/bookmarks/BookmarkModal";
import BookmarkGrid from "@/components/bookmarks/BookmarkGrid";
import EmptyBookmarksState from "@/components/bookmarks/EmptyBookmarksState";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import ErrorNote from "@/components/ui/ErrorNote";
import PageLoading from "@/components/ui/PageLoading";

export default function BookmarksPage() {
  const [bookmarks, setBookmarks] = useState([]);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [deletingBookmark, setDeletingBookmark] = useState(null);

  const loadBookmarks = async () => {
    setLoadFailed(false);
    try {
      const data = await getBookmarks();
      setBookmarks(Array.isArray(data) ? data : data.items || []);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookmarks();
  }, []);

  const openModal = () => {
    setError("");
    setShowModal(true);
  };

  const closeModal = () => {
    setError("");
    setShowModal(false);
  };

  const handleCreate = async (event) => {
    event?.preventDefault();
    if (!title.trim() || !url.trim()) return;

    // basic URL validation
    if (!url.includes("://")) {
      setError("Use the full link, like https://example.com");
      return;
    }

    setCreating(true);
    setError("");

    try {
      const newBookmark = await createBookmark(title, url);
      setBookmarks((prev) => [newBookmark, ...prev]);
      setTitle("");
      setUrl("");
      closeModal();
    } catch {
      setError("Couldn’t save the bookmark. Try again.");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async () => {
    setError("");
    try {
      await deleteBookmark(deletingBookmark.id);
      setBookmarks((prev) => prev.filter((bookmark) => bookmark.id !== deletingBookmark.id));
    } catch {
      setError("Couldn’t delete the bookmark.");
    }
  };

  if (loading) return <PageLoading label="Loading your bookmarks" />;

  return (
    <div className="space-y-6">
      <BookmarksHeader onAddBookmark={openModal} />

      <BookmarkModal
        show={showModal}
        title={title}
        setTitle={setTitle}
        url={url}
        setUrl={setUrl}
        error={error}
        creating={creating}
        onSubmit={handleCreate}
        onClose={closeModal}
      />

      {error && !showModal && <ErrorNote>{error}</ErrorNote>}

      {loadFailed ? (
        <ErrorNote onRetry={loadBookmarks}>Couldn’t load your bookmarks.</ErrorNote>
      ) : bookmarks.length === 0 ? (
        <EmptyBookmarksState onAddBookmark={openModal} />
      ) : (
        <BookmarkGrid bookmarks={bookmarks} onDelete={setDeletingBookmark} />
      )}

      {deletingBookmark && (
        <ConfirmDelete
          title="Delete this bookmark?"
          name={deletingBookmark.title || deletingBookmark.url}
          onDelete={handleDelete}
          onClose={() => setDeletingBookmark(null)}
        />
      )}
    </div>
  );
}
