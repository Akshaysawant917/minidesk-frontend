import { Plus } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import { primaryButton } from "@/components/ui/styles";

export default function BookmarksHeader({ onAddBookmark }) {
  return (
    <PageHeader title="Saved links" text="Each one opens in a new tab.">
      <button type="button" onClick={onAddBookmark} className={primaryButton}>
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add bookmark
      </button>
    </PageHeader>
  );
}
