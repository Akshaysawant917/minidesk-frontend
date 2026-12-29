import { Folder, Plus } from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";
import { primaryButton } from "@/components/ui/styles";

export default function EmptyFoldersState({ onCreate }) {
  return (
    <EmptyState icon={Folder} title="No folders yet" text="Notes live in folders. Make one to write your first note.">
      <button type="button" onClick={onCreate} className={primaryButton}>
        <Plus className="h-4 w-4" aria-hidden="true" />
        New folder
      </button>
    </EmptyState>
  );
}
