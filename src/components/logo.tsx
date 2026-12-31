import Link from "next/link";

export function Logo({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const muted = tone === "light" ? "text-white" : "text-[#0b0b0b]";
  return (
    <Link
      href="/"
      aria-label="HiQfluence — home"
      className={`group inline-flex items-center gap-2.5 font-display text-[1.35rem] font-normal uppercase leading-none tracking-[0.03em] ${muted} ${className}`}
    >
      {/* Obsidian + Scarlet Crimson Architectural Mark */}
      <span
        aria-hidden="true"
        className="relative flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#0b0b0b]/15 bg-[#0b0b0b] shadow-sm transition-transform duration-300 group-hover:scale-105"
      >
        <span className="relative h-3.5 w-3.5">
          <span className="netflix-bar-left absolute bottom-0 left-0 top-0 w-[3.5px] rounded-[1px] bg-white" />
          <span className="netflix-bar-diag absolute left-[3.5px] top-[38%] h-[3px] w-[7px] rounded-[1px] bg-[#e3141c]" />
          <span className="netflix-bar-right absolute bottom-0 right-0 top-0 w-[3.5px] rounded-[1px] bg-white" />
        </span>
      </span>

      <span className="inline-flex items-baseline">
        <span>HiQ</span>
        <span className="text-[#e3141c]">fluence</span>
      </span>
    </Link>
  );
}
