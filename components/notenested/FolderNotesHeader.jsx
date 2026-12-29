import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { primaryButton } from "@/components/ui/styles";

export default function FolderNotesHeader({ folderName, onAddNote }) {
  return (
    <div>
      <Link
        href="/dashboard/notes"
        className="mb-4 inline-flex items-center gap-2 rounded font-medium text-muted transition-colors hover:text-fg"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All folders
      </Link>
      <PageHeader title={folderName}>
        {onAddNote && (
          <button type="button" onClick={onAddNote} className={primaryButton}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add note
          </button>
        )}
      </PageHeader>
    </div>
  );
}
