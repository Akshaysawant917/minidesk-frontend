import { Bookmark, Folder } from 'lucide-react';

function Tile({ name, text, className = '', children }) {
  return (
    <li className={`flex flex-col justify-between gap-8 overflow-hidden rounded-3xl bg-mist p-7 ${className}`}>
      <div aria-hidden="true">{children}</div>
      <div>
        <h3 className="font-display text-2xl font-semibold">{name}</h3>
        <p className="mt-1.5 text-lg leading-snug opacity-80">{text}</p>
      </div>
    </li>
  );
}

export default function Features() {
  return (
    <section id="tools" className="mx-auto max-w-6xl px-4 py-16 sm:px-8 lg:py-20">
      <h2 className="max-w-3xl text-balance font-display text-5xl font-semibold leading-none tracking-[-0.035em] sm:text-7xl">
        Six tools. One tab.
      </h2>

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tile
          name="Tasks"
          text="High, medium and low priority, with tags."
          className="sm:col-span-2"
        >
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {[
              ['High', 'bg-night text-white', ['Nightly backups', 'Send invoice', 'Fix login']],
              ['Medium', 'bg-soft text-white', ['Reports page', 'Reply to Priya']],
              ['Low', 'bg-night/10', ['Tidy icons']],
            ].map(([level, tone, items]) => (
              <div key={level} className="space-y-2">
                <p className={`w-fit rounded-full px-3 py-0.5 text-sm font-semibold ${tone}`}>{level}</p>
                {items.map((item) => (
                  <p key={item} className="rounded-xl bg-white px-3 py-2.5 text-sm leading-snug">
                    {item}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </Tile>

        <Tile name="Notes" text="Ideas and how-tos, kept in folders.">
          <div className="space-y-2">
            {['Server', 'Ideas', 'Personal'].map((folder, index) => (
              <p
                key={folder}
                className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 font-medium"
                style={{ marginLeft: `${index * 1.25}rem`, marginRight: `${(2 - index) * 1.25}rem` }}
              >
                <Folder className="h-4 w-4" />
                {folder}
              </p>
            ))}
          </div>
        </Tile>

        <Tile name="Work logs" text="One entry a day. Next month, you’ll still know.">
          <div className="grid w-fit grid-cols-7 gap-1.5">
            {[2, 1, 3, 2, 3, 0, 0, 3, 2, 1, 3, 2, 0, 0, 1, 3, 3, 2, 1, 0, 0, 2, 3, 2, 3, 3, 0, 0].map((level, index) => (
              <span
                key={index}
                className="h-6 w-6 rounded-md bg-night"
                style={{ opacity: [0.12, 0.35, 0.65, 1][level] }}
              />
            ))}
          </div>
        </Tile>

        <Tile name="Bookmarks" text="Pages and tools worth coming back to.">
          <div className="relative h-24">
            {['-rotate-6 left-0 border border-night/10 bg-white text-soft', 'rotate-2 left-12 bg-night text-mist', 'rotate-12 left-24 bg-soft text-white'].map((style) => (
              <span key={style} className={`absolute grid h-20 w-20 place-items-center rounded-2xl ${style}`}>
                <Bookmark className="h-7 w-7" />
              </span>
            ))}
          </div>
        </Tile>

        <Tile name="Commands" text="Terminal commands you’re tired of looking up." className="sm:col-span-2">
          <div className="space-y-2 rounded-2xl bg-night p-5 text-mist font-mono text-sm sm:text-base">
            <p><span className="text-haze">$</span> docker compose up -d</p>
            <p><span className="text-haze">$</span> npx prisma migrate deploy</p>
            <p><span className="text-haze">$</span> git log --oneline -5</p>
          </div>
        </Tile>

        <Tile
          name="Job tracker"
          text="Every application and where it stands."
        >
          <div className="space-y-2.5">
            {[['Applied', 'w-full'], ['Interview', 'w-3/4'], ['Offer', 'w-1/2']].map(([stage, width]) => (
              <p key={stage} className={`rounded-full bg-white px-4 py-2 font-medium ${width}`}>
                {stage}
              </p>
            ))}
          </div>
        </Tile>
      </ul>
    </section>
  );
}
