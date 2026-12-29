import { Check, Search } from 'lucide-react';

const week = [
  { day: 'Mon', height: 'h-24' },
  { day: 'Tue', height: 'h-14' },
  { day: 'Wed', height: 'h-32' },
  { day: 'Thu', height: 'h-20' },
  { day: 'Fri', height: 'h-28' },
];

function Tile({ title, text, className = '', children }) {
  return (
    <article className={`flex flex-col overflow-hidden rounded-3xl p-7 sm:p-9 ${className}`}>
      <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em]">{title}</h3>
      <p className="mt-3 max-w-md text-lg leading-relaxed opacity-85">{text}</p>
      <div className="mt-auto pt-9">{children}</div>
    </article>
  );
}

export default function AskAi() {
  return (
    <section id="ai" className="mx-auto max-w-6xl px-4 py-16 sm:px-8 lg:py-20">
      <h2 className="mx-auto max-w-3xl text-balance text-center font-display text-5xl font-semibold leading-none tracking-[-0.035em] sm:text-7xl">
        It reads your desk, not the internet
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-center text-lg leading-relaxed text-soft sm:text-xl">
        Answers come from what you’ve saved, and only from your own account.
      </p>

      <div className="mt-14 grid gap-4 lg:grid-cols-5">
        <Tile
          title="Your week, already written up"
          text="Ask about any day, week or month. It reads your work logs and hands you the summary."
          className="bg-night text-mist lg:col-span-3"
        >
          <div aria-hidden="true" className="flex items-end gap-3 sm:gap-5">
            {week.map(({ day, height }) => (
              <div key={day} className="flex-1 text-center">
                <div className={`${height} rounded-xl bg-white`} />
                <p className="mt-2.5">{day}</p>
              </div>
            ))}
          </div>
        </Tile>

        <Tile
          title="Say it, and it’s saved"
          text="Tell it what to add. It creates the task, note or work log."
          className="bg-mist lg:col-span-2"
        >
          <div aria-hidden="true" className="space-y-3">
            <p className="ml-auto w-fit max-w-[90%] rounded-3xl rounded-br-md bg-night px-5 py-3 font-medium text-white">
              Remind me to renew the domain
            </p>
            <p className="flex w-fit items-center gap-3 rounded-2xl bg-white px-4 py-3.5 font-medium">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-night text-white">
                <Check className="h-4 w-4" />
              </span>
              Renew the domain
            </p>
          </div>
        </Tile>

        <article className="grid items-center gap-8 overflow-hidden rounded-3xl bg-mist p-7 sm:p-9 lg:col-span-5 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <h3 className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em]">
              Finds notes by meaning
            </h3>
            <p className="mt-3 max-w-md text-lg leading-relaxed text-soft">
              Forgot the exact words? Describe the idea. It finds notes and work logs that mean the same thing.
            </p>
          </div>
          <div aria-hidden="true" className="relative">
            <svg viewBox="0 0 600 260" className="hidden h-auto w-full sm:block" fill="none" strokeWidth="2">
              <path className="link-flow" stroke="#0f0f0f" d="M250 130 C 310 130 300 45 360 45" />
              <path className="link-flow" stroke="#0f0f0f" d="M250 130 H 360" />
              <path className="link-flow" stroke="#0f0f0f" d="M250 130 C 310 130 300 215 360 215" />
            </svg>
            <div className="sm:absolute sm:inset-0">
              <p className="flex items-center gap-2.5 rounded-2xl bg-night px-4 py-3.5 font-medium text-mist sm:absolute sm:left-0 sm:top-1/2 sm:w-[42%] sm:-translate-y-1/2">
                <Search className="h-4 w-4 shrink-0" />
                that cheap hosting idea
              </p>
              <div className="mt-3 flex flex-col gap-3 sm:absolute sm:inset-y-0 sm:right-0 sm:mt-0 sm:w-[40%] sm:justify-around">
                {['Compare small VPS plans', 'Move to a smaller server', 'Monthly server costs'].map((note) => (
                  <p key={note} className="rounded-2xl border border-night/15 bg-white px-4 py-3">
                    {note}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
