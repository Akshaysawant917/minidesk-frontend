'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const links = [
  { href: '#ai', label: 'AI' },
  { href: '#tools', label: 'Tools' },
  { href: '#pricing', label: 'Pricing' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5"
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <nav
        aria-label="Main"
        className="mx-auto max-w-4xl rounded-[1.75rem] border border-white/10 bg-night px-4 text-mist sm:pl-5 sm:pr-2.5"
      >
        <div className="flex h-14 items-center justify-between">
          <Logo />

          <div className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-haze transition-colors hover:bg-white/10 hover:text-mist"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <Link href="/login" className="rounded-full px-4 py-2 transition-colors hover:bg-white/10">
              Log in
            </Link>
            <Link
              href="/signup"
              className="rounded-full bg-mist px-5 py-2 font-medium text-night transition-colors hover:bg-white/80"
            >
              Create account
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="-mr-2 grid h-11 w-11 place-items-center rounded-full md:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="flex flex-col border-t border-white/10 py-2 text-lg md:hidden">
            {[...links, { href: '/login', label: 'Log in' }].map((link) => (
              <Link key={link.href} href={link.href} onClick={close} className="rounded-lg px-1 py-3">
                {link.label}
              </Link>
            ))}
            <Link href="/signup" className="my-3 rounded-full bg-mist px-4 py-3 text-center font-medium text-night">
              Create account
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
