import { pill } from "@/components/ui/styles";
import { tags } from "./tags";

// Tag filter shown above the columns.
export default function TagFilter({ selectedTag, onSelect }) {
  return (
    <div role="group" aria-label="Show tasks tagged" className="flex flex-wrap gap-2">
      {[{ value: "all", label: "All tasks" }, ...tags].map((tag) => (
        <button
          key={tag.value}
          type="button"
          aria-pressed={selectedTag === tag.value}
          onClick={() => onSelect(tag.value)}
          className={pill(selectedTag === tag.value)}
        >
          {tag.label}
        </button>
      ))}
    </div>
  );
}
