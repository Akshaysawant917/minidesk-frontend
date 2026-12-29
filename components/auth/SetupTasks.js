import { Check } from 'lucide-react';

// Signup steps shown as MiniDesk tasks. Each prop says whether that step is done.
export default function SetupTasks({ email = false, password = false, confirmed = false }) {
  const tasks = [
    { text: 'Add your email', done: email },
    { text: 'Choose a password', done: password },
    { text: 'Open the link we email you', done: confirmed },
  ];
  const next = tasks.findIndex((task) => !task.done);

  return (
    <>
      <p className="font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-white">
        {next === -1 ? 'All three tasks done' : 'Your first three tasks'}
      </p>
      <ul className="mt-7 space-y-3">
        {tasks.map(({ text, done }, index) => (
          <li
            key={text}
            className={`flex items-center gap-3.5 rounded-2xl border px-4 py-4 text-lg transition-colors duration-300 ${
              index === next ? 'border-white/70 bg-white/15 text-white' : 'border-white/5 bg-white/[0.04] text-haze'
            }`}
          >
            <span
              className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors duration-300 ${
                done ? 'border-white bg-white text-night' : 'border-haze/60'
              }`}
            >
              {done && <Check className="h-4 w-4" strokeWidth={3} />}
            </span>
            <span className={done ? 'line-through decoration-haze/60' : ''}>{text}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
