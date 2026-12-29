import Link from "next/link";

// A small folder with its name underneath, like on a computer. The sheet inside lifts on hover.
export default function FolderCard({ folder }) {
  return (
    <Link
      href={`/dashboard/notes/${encodeURIComponent(folder.name)}?folderId=${folder.id}`}
      title={folder.name}
      className="group flex flex-col items-center gap-2 rounded-2xl px-2 py-4 text-center transition-colors hover:bg-subtle"
    >
      <svg viewBox="0 0 96 76" aria-hidden="true" className="w-20">
        <path
          d="M4 14a8 8 0 0 1 8-8h21a8 8 0 0 1 5.7 2.3l5.6 5.7H84a8 8 0 0 1 8 8v42a8 8 0 0 1-8 8H12a8 8 0 0 1-8-8z"
          className="fill-[#0f0f0f] dark:fill-[#6a6a6a]"
        />
        <rect
          x="12"
          y="20"
          width="72"
          height="40"
          rx="4"
          className="fill-white transition-transform duration-200 group-hover:-translate-y-1.5 motion-reduce:transition-none"
        />
        <rect x="4" y="28" width="88" height="44" rx="8" className="fill-[#333] dark:fill-[#9a9a9a]" />
      </svg>
      <span className="line-clamp-2 w-full break-words font-medium leading-snug">{folder.name}</span>
    </Link>
  );
}
