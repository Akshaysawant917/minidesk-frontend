import { Plus } from "lucide-react";
import { secondaryButton } from "@/components/ui/styles";

// Shown once a chat has started.
export default function ChatHeader({ onNewChat, disabled }) {
  return (
    <div className="flex justify-end">
      <button type="button" onClick={onNewChat} disabled={disabled} className={secondaryButton}>
        <Plus className="h-4 w-4" aria-hidden="true" />
        New chat
      </button>
    </div>
  );
}
