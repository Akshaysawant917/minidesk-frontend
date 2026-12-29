"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";

const getHost = (url) => {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

function SiteIcon({ host, name }) {
  const [failed, setFailed] = useState(!host);

  // First letter when the site has no icon
  if (failed) {
    return (
      <span aria-hidden="true" className="font-display text-2xl font-semibold uppercase text-night">
        {name.charAt(0)}
      </span>
    );
  }

  return (
    <img
      src={`https://www.google.com/s2/favicons?domain=${host}&sz=64`}
      alt=""
      loading="lazy"
      className="h-8 w-8"
      onError={() => setFailed(true)}
    />
  );
}

export default function BookmarkGrid({ bookmarks, onDelete }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-5">
      {bookmarks.map((bookmark) => {
        const host = getHost(bookmark.url);
        const name = bookmark.title || host || bookmark.url;

        return (
          <li key={bookmark.id} className="relative">
            <a
              href={bookmark.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-full min-h-44 flex-col justify-between gap-5 rounded-3xl border border-line bg-surface p-5 transition-colors hover:border-fg"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl border border-line bg-mist">
                <SiteIcon host={host} name={name} />
              </span>
              <span className="min-w-0">
                <span className="line-clamp-2 break-words font-display text-xl font-semibold leading-tight">{name}</span>
                <span className="mt-1 block truncate text-muted">{host}</span>
              </span>
            </a>
            <button
              type="button"
              onClick={() => onDelete(bookmark)}
              aria-label={`Delete ${name}`}
              className="absolute right-3 top-3 grid h-10 w-10 cursor-pointer place-items-center rounded-xl text-muted transition-colors hover:bg-subtle hover:text-fg"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
