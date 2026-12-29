import { pill } from "@/components/ui/styles";
import { tagLabel } from "./tags";

// Tag filter shown above the columns.
export default function TagFilter({ tags, selectedTag, onSelect }) {
  return (
    <div role="group" aria-label="Show tasks tagged" className="flex flex-wrap gap-2">
      {["all", ...tags].map((tag) => (
        <button
          key={tag}
          type="button"
          aria-pressed={selectedTag === tag}
          onClick={() => onSelect(tag)}
          className={pill(selectedTag === tag)}
        >
          {tag === "all" ? "All tasks" : tagLabel(tag)}
        </button>
      ))}
    </div>
  );
}
