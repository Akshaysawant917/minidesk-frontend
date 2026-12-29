import { statuses } from "./jobStatus";

export default function StatusBadge({ status }) {
  const { label, style } = statuses.find((item) => item.value === status) || statuses[0];
  return <span className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium ${style}`}>{label}</span>;
}
