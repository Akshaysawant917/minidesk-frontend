import { Check, Clock, FileText, Sparkles } from 'lucide-react';

const icons = { Task: Check, Note: FileText, 'Work log': Clock, 'Ask MiniDesk': Sparkles };

// A decorative paper card. `tilt` is the angle it settles at.
export default function DeskCard({ kind, text, tilt, delay = 0, dark = false, className = '' }) {
  const Icon = icons[kind];

  return (
    <div
      aria-hidden="true"
      className={`desk-card pointer-events-none absolute w-56 rounded-2xl p-4 text-left ${
        dark ? 'bg-night text-mist' : 'border border-night/10 bg-white text-night'
      } ${className}`}
      style={{ '--tilt': `${tilt}deg`, animationDelay: `${delay}ms` }}
    >
      <p className="flex items-center gap-2 text-sm font-medium opacity-75">
        <Icon className="h-4 w-4" />
        {kind}
      </p>
      <p className="mt-1.5 font-medium leading-snug">{text}</p>
    </div>
  );
}
