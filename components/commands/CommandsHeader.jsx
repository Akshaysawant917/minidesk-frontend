import { Plus } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { primaryButton } from "@/components/ui/styles";

export default function CommandsHeader({ onAddCommand }) {
  return (
    <PageHeader title="Saved commands" text="Click one to copy it.">
      <button type="button" onClick={onAddCommand} className={primaryButton}>
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add command
      </button>
    </PageHeader>
  );
}
