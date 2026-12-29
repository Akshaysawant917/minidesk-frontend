import { Pencil, Trash2 } from "lucide-react";
import { iconButton } from "@/components/ui/styles";

export default function JobActions({ job, onEdit, onDelete }) {
  const name = `${job.role} at ${job.company}`;

  return (
    <div className="flex">
      <button type="button" onClick={() => onEdit(job)} aria-label={`Edit ${name}`} className={iconButton}>
        <Pencil className="h-4 w-4" />
      </button>
      <button type="button" onClick={() => onDelete(job)} aria-label={`Delete ${name}`} className={iconButton}>
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}
