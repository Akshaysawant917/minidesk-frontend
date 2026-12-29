export const statuses = [
  { value: "applied", label: "Applied", style: "border border-line text-muted" },
  { value: "interviewing", label: "Interviewing", style: "border border-fg text-fg" },
  { value: "offer", label: "Offer", style: "bg-fg text-surface" },
  { value: "offer_accepted", label: "Offer accepted", style: "bg-fg text-surface" },
  { value: "offer_rejected", label: "Offer turned down", style: "bg-subtle text-muted" },
  { value: "rejected", label: "Rejected", style: "bg-subtle text-muted" },
];

// An empty date used to be stored as 1 January 1970, so treat that as "no date".
export const hasDate = (value) => Boolean(value) && new Date(value).getTime() !== 0;

// Dates are saved as midnight UTC; reading them in UTC keeps the day the user picked.
export const showDate = (value) =>
  hasDate(value)
    ? new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })
    : null;
