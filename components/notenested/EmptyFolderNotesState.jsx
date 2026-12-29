import { FileText, Plus } from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";
import { primaryButton } from "@/components/ui/styles";

export default function EmptyFolderNotesState({ onAddNote }) {
  return (
    <EmptyState icon={FileText} title="This folder is empty" text="Write a note and MiniDesk can find it when you ask.">
      <button type="button" onClick={onAddNote} className={primaryButton}>
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add note
      </button>
    </EmptyState>
  );
}
