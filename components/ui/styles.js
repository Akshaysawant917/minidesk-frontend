// Shared button and form styles for the dashboard pages.
const button =
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 font-medium transition disabled:cursor-not-allowed disabled:opacity-45";

export const primaryButton = `${button} bg-fg text-surface enabled:hover:opacity-85`;
export const accentButton = `${button} bg-white text-night enabled:hover:bg-haze disabled:bg-raised disabled:text-haze disabled:opacity-100`;
export const secondaryButton = `${button} border border-line bg-surface text-fg enabled:hover:border-fg`;
export const dangerButton = `${button} bg-red-700 text-white enabled:hover:bg-red-800`;

export const iconButton =
  "grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl text-muted transition-colors hover:bg-subtle hover:text-fg";

export const field =
  "w-full rounded-xl border border-line bg-canvas px-4 py-3 text-fg outline-none transition-colors placeholder:text-muted focus:border-fg";

export const pill = (active) =>
  `cursor-pointer rounded-full border px-4 py-2 font-medium transition-colors ${
    active ? "border-fg bg-fg text-surface" : "border-line bg-surface text-muted hover:border-fg hover:text-fg"
  }`;
