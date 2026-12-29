import Link from 'next/link';
import Logo from './Logo';

const links = [
  { href: '#ai', label: 'AI' },
  { href: '#tools', label: 'Tools' },
  { href: '#pricing', label: 'Pricing' },
  { href: '/login', label: 'Log in' },
  { href: '/signup', label: 'Create account' },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden pt-16 text-soft">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs leading-relaxed">
            Tasks, notes and work logs, with an AI that can answer questions about them.
          </p>
          <p className="mt-4 text-sm">© {new Date().getFullYear()} MiniDesk</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-7 gap-y-3 text-lg">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="rounded text-night underline-offset-4 hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p
        aria-hidden="true"
        className="text-night -mb-[0.09em] mt-12 select-none text-center font-display text-[23vw] font-bold leading-none tracking-[-0.06em]"
      >
        MiniDesk
      </p>
    </footer>
  );
}
