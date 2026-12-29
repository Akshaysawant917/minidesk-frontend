import Link from "next/link";
import { Plus } from "lucide-react";

const greeting = (hour) => {
  if (hour < 5) return "Still up?";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
};

export default function DashboardHeader() {
  const now = new Date();
  const date = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="flex flex-wrap items-end justify-between gap-5 pb-2 pt-1">
      <div>
        <h1 className="font-display text-4xl font-semibold leading-none tracking-[-0.03em] sm:text-6xl">
          {greeting(now.getHours())}
        </h1>
        <p className="mt-3 text-lg text-muted">{date}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <Link
          href="/dashboard/todos"
          className="flex items-center gap-2 rounded-full bg-fg px-5 py-3 font-medium text-surface transition-opacity hover:opacity-85"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add a task
        </Link>
        <Link
          href="/dashboard/worklogs"
          className="rounded-full border border-line bg-surface px-5 py-3 font-medium transition-colors hover:border-fg"
        >
          Log today’s work
        </Link>
      </div>
    </div>
  );
}
