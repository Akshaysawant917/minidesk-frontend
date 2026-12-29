import Link from 'next/link';

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-lg">
      <span
        aria-hidden="true"
        className="grid h-8 w-8 place-items-center rounded-lg bg-night font-display text-lg font-bold text-white [.bg-night_&]:bg-white [.bg-night_&]:text-night"
      >
        M
      </span>
      <span className="font-display text-xl font-semibold">MiniDesk</span>
    </Link>
  );
}
