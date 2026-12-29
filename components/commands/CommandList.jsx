import { Check, Copy, Trash2 } from "lucide-react";

// One terminal window, one command per line.
export default function CommandList({ commands, copied, onCopy, onDelete }) {
  return (
    <ul className="divide-y divide-white/10 overflow-hidden rounded-3xl bg-night py-2 text-mist dark:border dark:border-line">
      {commands.map((cmd) => {
        const isCopied = copied === cmd.id;

        return (
          <li key={cmd.id} className="group flex items-start gap-1 px-2 transition-colors hover:bg-panel sm:px-4">
            <button
              type="button"
              onClick={() => onCopy(cmd.command, cmd.id)}
              className="flex min-w-0 flex-1 cursor-pointer items-start gap-4 rounded-xl px-2 py-4 text-left"
            >
              <span aria-hidden="true" className="select-none font-mono font-bold leading-6 text-haze">
                $
              </span>
              <code className="min-w-0 flex-1 whitespace-pre-wrap break-all font-mono leading-6">{cmd.command}</code>
              <span
                className={`flex h-6 shrink-0 items-center gap-2 ${isCopied ? "text-white" : "text-haze group-hover:text-white"}`}
              >
                {isCopied ? (
                  <Check className="h-4 w-4 text-white" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="sr-only sm:not-sr-only">{isCopied ? "Copied" : "Copy"}</span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => onDelete(cmd)}
              aria-label={`Delete ${cmd.command}`}
              className="mt-2 grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl text-haze transition-colors hover:bg-white/10 hover:text-white"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
