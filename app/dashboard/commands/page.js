"use client";

import { useEffect, useState } from "react";
import { Plus, Terminal } from "lucide-react";
import { saveCommand, getCommands, deleteCommand } from "@/api/commands.api";
import CommandsHeader from "@/components/commands/CommandsHeader";
import CommandModal from "@/components/commands/CommandModal";
import CommandList from "@/components/commands/CommandList";
import ConfirmDelete from "@/components/ui/ConfirmDelete";
import EmptyState from "@/components/ui/EmptyState";
import ErrorNote from "@/components/ui/ErrorNote";
import LoadMore from "@/components/ui/LoadMore";
import PageLoading from "@/components/ui/PageLoading";
import { primaryButton } from "@/components/ui/styles";

export default function CommandsPage() {
  const [commands, setCommands] = useState([]);
  const [cursor, setCursor] = useState(null);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [commandText, setCommandText] = useState("");
  const [copied, setCopied] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deletingCommand, setDeletingCommand] = useState(null);

  const loadCommands = async () => {
    setLoadFailed(false);
    try {
      const data = await getCommands({ limit: 30 });
      setCommands(data.items || []);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch {
      setLoadFailed(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCommands();
  }, []);

  const loadMore = async () => {
    if (!hasMore || loadingMore) return;
    setLoadingMore(true);
    setError("");
    try {
      const data = await getCommands({ limit: 30, cursor });
      setCommands((prev) => [...prev, ...(data.items || [])]);
      setCursor(data.nextCursor);
      setHasMore(data.hasMore);
    } catch {
      setError("Couldn’t load more commands. Try again.");
    } finally {
      setLoadingMore(false);
    }
  };

  const openModal = () => {
    setError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setError("");
  };

  const handleSave = async (event) => {
    event?.preventDefault();
    if (!commandText.trim()) return;

    setSaving(true);
    setError("");

    try {
      const command = await saveCommand(commandText);
      setCommands((prev) => [command, ...prev]);
      setCommandText("");
      closeModal();
    } catch {
      setError("Couldn’t save the command. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setError("");
    try {
      await deleteCommand(deletingCommand.id);
      setCommands((prev) => prev.filter((command) => command.id !== deletingCommand.id));
    } catch {
      setError("Couldn’t delete the command. Try again.");
    }
  };

  const copyToClipboard = async (text, id) => {
    setError("");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(id);
      setTimeout(() => setCopied((current) => (current === id ? null : current)), 2000);
    } catch {
      setError("Couldn’t copy. Select the command and copy it yourself.");
    }
  };

  if (loading) return <PageLoading label="Loading your commands" />;

  return (
    <div className="space-y-6">
      <CommandsHeader onAddCommand={openModal} />

      <CommandModal
        isOpen={isModalOpen}
        commandText={commandText}
        setCommandText={setCommandText}
        error={error}
        saving={saving}
        onSubmit={handleSave}
        onClose={closeModal}
      />

      {error && !isModalOpen && <ErrorNote>{error}</ErrorNote>}

      {loadFailed ? (
        <ErrorNote onRetry={loadCommands}>Couldn’t load your commands.</ErrorNote>
      ) : commands.length === 0 ? (
        <EmptyState
          icon={Terminal}
          title="No commands yet"
          text="Save the ones you keep looking up, then copy them with one click."
        >
          <button type="button" onClick={openModal} className={primaryButton}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add command
          </button>
        </EmptyState>
      ) : (
        <CommandList commands={commands} copied={copied} onCopy={copyToClipboard} onDelete={setDeletingCommand} />
      )}

      {hasMore && !loadFailed && (
        <LoadMore loading={loadingMore} onClick={loadMore}>
          Show more commands
        </LoadMore>
      )}

      {deletingCommand && (
        <ConfirmDelete
          title="Delete this command?"
          name={deletingCommand.command}
          onDelete={handleDelete}
          onClose={() => setDeletingCommand(null)}
        />
      )}
    </div>
  );
}
