import Link from "next/link";
import Panel, { EmptyPanel } from "./Panel";

export default function NotesPanel({ items }) {
  return (
    <Panel title="Recent notes" href="/dashboard/notes" linkLabel="All notes">
      {items.length === 0 ? (
        <EmptyPanel text="Nothing written down yet." href="/dashboard/notes" linkLabel="Write a note" />
      ) : (
        <ul className="divide-y divide-line">
          {items.map((note) => (
            <li key={note.id}>
              <Link href="/dashboard/notes" className="group block rounded py-3.5">
                <p className="truncate text-lg font-semibold underline-offset-4 group-hover:underline">
                  {note.title || "Untitled note"}
                </p>
                <p className="mt-0.5 line-clamp-2 break-words text-muted">{note.content}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
