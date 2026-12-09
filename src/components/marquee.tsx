export function Marquee({
  items,
  tone = "lime",
}: {
  items: string[];
  tone?: "lime" | "ink" | "paper";
}) {
  const shell =
    tone === "lime"
      ? "bg-lime text-ink border-y border-ink/15"
      : tone === "ink"
        ? "bg-ink text-paper border-y border-white/10"
        : "bg-paper-2 text-ink border-y border-ink/10";
  const row = [...items, ...items];

  return (
    <div className={`overflow-hidden ${shell}`} aria-hidden="true">
      <div className="marquee items-center py-3">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-5 whitespace-nowrap px-5 text-[0.7rem] font-medium uppercase tracking-[0.18em]"
          >
            {item}
            <span className="inline-block size-1 rounded-full bg-current opacity-40" />
          </span>
        ))}
      </div>
    </div>
  );
}
