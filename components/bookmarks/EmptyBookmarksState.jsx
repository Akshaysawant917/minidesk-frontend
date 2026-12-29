import { Bookmark, Plus } from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";
import { primaryButton } from "@/components/ui/styles";

export default function EmptyBookmarksState({ onAddBookmark }) {
  return (
    <EmptyState icon={Bookmark} title="No bookmarks yet" text="Keep the sites you open every day in one place.">
      <button type="button" onClick={onAddBookmark} className={primaryButton}>
        <Plus className="h-4 w-4" aria-hidden="true" />
        Add bookmark
      </button>
    </EmptyState>
  );
}
