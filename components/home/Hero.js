import Link from 'next/link';
import DeskCard from './DeskCard';
import DeskDemo from './DeskDemo';

export default function Hero() {
  return (
    <section className="relative isolate px-4 pb-16 pt-32 sm:px-8 sm:pt-40 lg:pb-20">
      {/* The app window hangs over the bottom edge of this block */}
      <div className="absolute inset-x-0 bottom-80 top-0 -z-10 rounded-b-[2.5rem] bg-mist sm:rounded-b-[4rem]" />

      <div className="absolute inset-x-0 top-0 mx-auto hidden h-[40rem] max-w-[90rem] lg:block">
        <DeskCard kind="Work log" text="Moved the database to the new server" tilt={-8} delay={150} className="left-[7%] top-32" />
        <DeskCard kind="Task" text="Send the March invoice" tilt={7} delay={300} dark className="right-[7%] top-36" />
        <DeskCard kind="Note" text="Restore: stop app, load dump, migrate" tilt={6} delay={450} dark className="left-[4%] top-[27rem]" />
        <DeskCard kind="Ask MiniDesk" text="What did I do on Wednesday?" tilt={-6} delay={600} className="right-[4%] top-[26.5rem]" />
      </div>

      <div className="relative mx-auto max-w-5xl text-center">
        <h1 className="text-balance font-display text-[3.25rem] font-semibold leading-[0.96] tracking-[-0.04em] sm:text-7xl lg:text-[6.5rem]">
          The AI that remembers your work
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-balance text-lg leading-relaxed text-soft sm:text-xl">
          Keep your tasks, notes and work logs in MiniDesk. Then just ask what you did, what’s left or where
          you wrote it down.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/signup"
            className="rounded-full bg-night px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-soft"
          >
            Create free account
          </Link>
          <Link
            href="#ai"
            className="rounded-full border-2 border-night/20 px-8 py-4 text-lg font-medium transition-colors hover:border-night"
          >
            See what it does
          </Link>
        </div>
      </div>

      <DeskDemo />
    </section>
  );
}
