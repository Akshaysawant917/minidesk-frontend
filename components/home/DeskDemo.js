'use client';

import { useEffect, useState } from 'react';
import { Bookmark, BriefcaseBusiness, Clock, FileText, Layers, LayoutDashboard, Sparkles, Terminal } from 'lucide-react';

const sidebar = [
  [LayoutDashboard, 'Dashboard'],
  [Sparkles, 'Ask MiniDesk'],
  [Layers, 'Tasks'],
  [FileText, 'Notes'],
  [Clock, 'Work logs'],
  [Terminal, 'Commands'],
  [Bookmark, 'Bookmarks'],
  [BriefcaseBusiness, 'Job tracker'],
];

const entries = [
  { id: 'log-mon', kind: 'Work log', meta: 'Monday', text: 'Fixed the login redirect, wrote tests' },
  { id: 'log-wed', kind: 'Work log', meta: 'Wednesday', text: 'Moved the database to the new server' },
  { id: 'log-fri', kind: 'Work log', meta: 'Friday', text: 'Client call, sketched the reports page' },
  { id: 'task-new', kind: 'Task', meta: 'High priority', text: 'Send the March invoice', added: true },
  { id: 'task-backup', kind: 'Task', meta: 'High priority', text: 'Set up nightly backups' },
  { id: 'task-reports', kind: 'Task', meta: 'High priority', text: 'Share the reports sketch with Priya' },
  { id: 'note-server', kind: 'Note', meta: 'Server folder', text: 'Restore: stop app, load dump, migrate' },
];

const questions = [
  {
    short: 'My last week',
    ask: 'What did I work on last week?',
    answer:
      'On Monday you fixed the login redirect and wrote tests. On Wednesday you moved the database to the new server. Friday was a client call, then a first sketch of the reports page.',
    used: ['log-mon', 'log-wed', 'log-fri'],
    source: 'From 3 work logs',
  },
  {
    short: 'What’s pending',
    ask: 'Which high priority tasks are pending?',
    answer: 'Two are open: set up nightly backups, and share the reports sketch with Priya.',
    used: ['task-backup', 'task-reports'],
    source: 'From 2 tasks',
  },
  {
    short: 'Find a note',
    ask: 'How do I bring the database back if it breaks?',
    answer: 'Your server note covers it. Stop the app, load the dump, then run migrations.',
    used: ['note-server'],
    source: 'From 1 note',
  },
  {
    short: 'Add a task',
    ask: 'Add a high priority task to send the March invoice',
    answer: 'Done. “Send the March invoice” is in your tasks as high priority.',
    used: ['task-new'],
    source: 'Added 1 task',
  },
];

export default function DeskDemo() {
  const [active, setActive] = useState(0);
  const [run, setRun] = useState(0);
  // Words of the answer shown so far. -1 means still thinking.
  const [shown, setShown] = useState(Infinity);

  const current = questions[active];
  const words = current.answer.split(' ');
  const done = shown >= words.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(Infinity);
      return undefined;
    }
    setShown(-1);
    let count = 0;
    let timer;
    const total = questions[active].answer.split(' ').length;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        count += 1;
        setShown(count);
        if (count >= total) clearInterval(timer);
      }, 55);
    }, 900);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [active, run]);

  const choose = (index) => {
    setActive(index);
    setRun((value) => value + 1);
  };

  return (
    <div className="mx-auto mt-16 max-w-6xl sm:mt-20">
      <div className="stand-up overflow-hidden rounded-2xl border border-white/15 bg-night text-left text-mist sm:rounded-3xl">
        <div className="grid lg:grid-cols-[13rem_1fr_19rem]">
          <div aria-hidden="true" className="hidden border-r border-white/10 p-4 lg:block">
            <p className="px-3 pb-4 pt-1 font-display text-lg font-semibold">MiniDesk</p>
            {sidebar.map(([Icon, label]) => (
              <p
                key={label}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${
                  label === 'Ask MiniDesk' ? 'bg-white/15 text-white' : 'text-haze'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </p>
            ))}
          </div>

          <div className="flex flex-col p-5 sm:p-7">
            <div className="flex min-h-[21rem] flex-1 flex-col gap-5 sm:min-h-[19rem]">
              <p className="max-w-[85%] self-end rounded-3xl rounded-br-md bg-white px-5 py-3 font-medium text-night sm:text-lg">
                {current.ask}
              </p>
              <div className="flex gap-3">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-night">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="relative pt-1">
                  {shown < 0 && (
                    <span aria-hidden="true" className="absolute left-0 top-4 flex gap-1.5">
                      {[0, 1, 2].map((dot) => (
                        <span
                          key={dot}
                          className="think-dot h-2 w-2 rounded-full bg-haze"
                          style={{ animationDelay: `${dot * 0.15}s` }}
                        />
                      ))}
                    </span>
                  )}
                  <p aria-live="polite" className="text-lg leading-relaxed sm:text-xl">
                    {words.map((word, index) => (
                      <span
                        key={`${active}-${index}`}
                        className={index < shown ? 'transition-opacity duration-300' : 'opacity-0'}
                      >
                        {word}{' '}
                      </span>
                    ))}
                  </p>
                  <p className={`mt-3 text-haze transition-opacity duration-300 ${done ? '' : 'opacity-0'}`}>
                    {current.source}
                  </p>
                </div>
              </div>
            </div>

            <div role="group" aria-label="Example questions" className="mt-6 flex flex-wrap gap-2">
              {questions.map((question, index) => (
                <button
                  key={question.short}
                  type="button"
                  aria-pressed={index === active}
                  onClick={() => choose(index)}
                  className={`cursor-pointer rounded-full border px-4 py-2.5 transition-colors ${
                    index === active
                      ? 'border-transparent bg-mist font-medium text-night'
                      : 'border-white/20 text-mist hover:bg-white/10'
                  }`}
                >
                  {question.short}
                </button>
              ))}
            </div>
          </div>

          <ul className="flex flex-col gap-2 border-t border-white/10 bg-white/[0.03] p-4 lg:border-l lg:border-t-0">
            {entries
              .filter((entry) => !entry.added || (current.used.includes(entry.id) && shown >= 0))
              .map((entry) => {
                const used = current.used.includes(entry.id) && shown >= 0;
                return (
                  <li
                    key={entry.id}
                    className={`rounded-xl px-3.5 py-2.5 transition-colors duration-500 ${
                      used ? 'border border-white/70 bg-white/15' : 'border border-white/5 bg-white/[0.04]'
                    }`}
                  >
                    <p className="text-sm text-haze">
                      {entry.kind}, {entry.meta}
                    </p>
                    <p className={`mt-0.5 leading-snug ${used ? 'text-white' : 'text-haze'}`}>{entry.text}</p>
                  </li>
                );
              })}
          </ul>
        </div>
      </div>
      <p className="mt-5 text-center text-sm text-soft">Example data. Try the other questions.</p>
    </div>
  );
}
