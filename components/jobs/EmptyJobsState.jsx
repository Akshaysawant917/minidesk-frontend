import { BriefcaseBusiness, Plus } from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";
import { primaryButton } from "@/components/ui/styles";

export default function EmptyJobsState({ onAddJob }) {
  return (
    <EmptyState
      icon={BriefcaseBusiness}
      title="No applications yet"
      text="Add each job you apply to, and keep its status, dates and notes together."
    >
      <button type="button" onClick={onAddJob} className={primaryButton}>
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add job
      </button>
    </EmptyState>
  );
}
