import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Drawn as a paper folder: the back with its tab, a sheet that lifts on hover, and the front.
export default function FolderCard({ folder }) {
  const back = "absolute bg-fg transition-colors group-hover:bg-soft dark:bg-[#454545] dark:group-hover:bg-soft";

  return (
    <Link
      href={`/dashboard/notes/${encodeURIComponent(folder.name)}?folderId=${folder.id}`}
      className="group relative block rounded-3xl pt-12"
    >
      <span aria-hidden="true" className={`${back} left-0 top-0 h-10 w-2/5 rounded-t-2xl`} />
      <span aria-hidden="true" className={`${back} inset-x-0 top-5 h-24 rounded-tr-3xl`} />
      <span
        aria-hidden="true"
        className="absolute inset-x-5 top-8 h-20 rounded-t-xl border border-line bg-canvas transition-transform duration-200 group-hover:-translate-y-2 motion-reduce:transition-none"
      />
      <span className="relative flex h-36 flex-col justify-between rounded-3xl border border-line bg-surface p-5">
        <ArrowUpRight aria-hidden="true" className="h-6 w-6 self-end text-muted transition-colors group-hover:text-fg" />
        <span className="line-clamp-2 break-words font-display text-2xl font-semibold leading-tight tracking-[-0.01em]">
          {folder.name}
        </span>
      </span>
    </Link>
  );
}
