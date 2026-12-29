import Link from 'next/link';
import { fontVariables } from '@/app/fonts';
import DeskCard from '@/components/home/DeskCard';
import Logo from '@/components/home/Logo';

export default function AuthShell({ switchText, switchHref, switchLabel, children }) {
  return (
    <div className={`home ${fontVariables} relative isolate flex min-h-svh flex-col bg-mist text-night`}>
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5 sm:px-8 sm:py-7">
        <Logo />
        <p className="flex items-center gap-4">
          <span className="hidden sm:inline">{switchText}</span>
          <Link
            href={switchHref}
            className="rounded-full bg-night px-4 py-2.5 font-medium text-white transition-colors hover:bg-soft sm:px-5"
          >
            {switchLabel}
          </Link>
        </p>
      </header>
      <main className="flex flex-1 items-center px-4 pb-10 pt-4 sm:px-8 sm:pb-20">
        <div className="relative isolate mx-auto w-full max-w-5xl">
          <div className="pointer-events-none absolute inset-0 hidden min-[1400px]:block">
            <DeskCard kind="Task" text="Send the March invoice" tilt={9} delay={150} className="-right-36 -top-8 z-10" />
            <DeskCard kind="Work log" text="Moved the database to the new server" tilt={-9} delay={300} className="-left-44 -bottom-8 z-10" />
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
