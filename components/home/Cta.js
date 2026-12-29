import Link from 'next/link';

export default function Cta() {
  return (
    <section className="px-4 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-night px-6 py-24 text-center sm:py-36">
        <h2 className="mx-auto max-w-3xl text-balance font-display text-5xl font-semibold leading-[0.98] tracking-[-0.04em] text-white sm:text-7xl">
          Start remembering your work
        </h2>
        <Link
          href="/signup"
          className="mt-10 inline-block rounded-full bg-white px-8 py-4 text-lg font-semibold text-night transition-colors hover:bg-haze"
        >
          Create free account
        </Link>
      </div>
    </section>
  );
}
