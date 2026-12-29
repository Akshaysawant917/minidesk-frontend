export default function TodoStats({ totalHigh, totalMedium, totalLow }) {
  const stats = [
    ["High", totalHigh],
    ["Medium", totalMedium],
    ["Low", totalLow],
  ];

  return (
    <dl className="flex gap-7">
      {stats.map(([label, value]) => (
        <div key={label} className="flex flex-col-reverse">
          <dt className="text-muted">{label}</dt>
          <dd className="font-display text-4xl font-semibold leading-none">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
