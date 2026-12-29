const lines = ['No streaks.', 'No team boards.', 'No manager looking in.', 'Just you and your work.'];

export default function Philosophy() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 lg:py-24">
      <p className="font-display text-[2.75rem] font-semibold leading-[1.08] tracking-[-0.04em] text-[#8a8a8a] sm:text-7xl lg:text-8xl">
        {lines.map((line, index) => (
          <span key={line} className={`light-up block ${index === lines.length - 1 ? 'text-night' : ''}`}>
            {line}
          </span>
        ))}
      </p>
    </section>
  );
}
