import Link from "next/link";
import { dayToDate, logDay } from "@/utils/days";
import Panel, { EmptyPanel } from "./Panel";

export default function WorkLogsPanel({ items }) {
  return (
    <Panel title="Work logs" href="/dashboard/worklogs" linkLabel="All logs">
      {items.length === 0 ? (
        <EmptyPanel text="No work logged this month." href="/dashboard/worklogs" linkLabel="Log today’s work" />
      ) : (
        <ul className="space-y-4">
          {items.map((log) => {
            const date = dayToDate(logDay(log));
            return (
              <li key={log.id}>
                <Link href="/dashboard/worklogs" className="group flex gap-4 rounded-2xl">
                  <span className="grid h-14 w-14 shrink-0 place-content-center rounded-2xl bg-subtle text-center transition-colors group-hover:bg-line">
                    <span className="text-sm leading-none text-muted">
                      {date.toLocaleDateString("en-US", { weekday: "short" })}
                    </span>
                    <span className="mt-1 font-display text-xl font-semibold leading-none">{date.getDate()}</span>
                  </span>
                  <span className="line-clamp-3 min-w-0 self-center whitespace-pre-line break-words leading-snug">
                    {log.content}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
