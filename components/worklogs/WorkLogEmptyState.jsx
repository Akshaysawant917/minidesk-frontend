import { Clock } from "lucide-react";
import EmptyState from "@/components/ui/EmptyState";

export default function WorkLogEmptyState() {
  return (
    <EmptyState
      icon={Clock}
      title="No past logs yet"
      text="Log today, and tomorrow you’ll see it here. MiniDesk can also sum up your week from these."
    />
  );
}
