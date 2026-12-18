import Link from "next/link";

export function Logo({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const muted = tone === "light" ? "text-paper" : "text-ink";
  return (
    <Link
      href="/"
      aria-label="HiQfluence — home"
      className={`group inline-flex items-center gap-2.5 font-display text-[1.22rem] font-semibold leading-none tracking-[-0.04em] ${muted} ${className}`}
    >
      {/* Animated Netflix-style Folded-H Ribbon Icon inside Header Logo */}
      <span
        aria-hidden="true"
        className="relative flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/15 bg-gradient-to-b from-[#1e1b4b] to-[#090914] shadow-[0_0_18px_rgba(79,70,229,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] transition-transform duration-300 group-hover:scale-105"
      >
        <span className="relative h-3.5 w-3.5">
          <span className="netflix-bar-left absolute bottom-0 left-0 top-0 w-[3.5px] rounded-[1px] bg-gradient-to-t from-[#34d399] to-[#c8f53c]" />
          <span className="netflix-bar-diag absolute left-[3.5px] top-[38%] h-[3px] w-[7px] rounded-[1px] bg-gradient-to-r from-[#38bdf8] to-[#818cf8]" />
          <span className="netflix-bar-right absolute bottom-0 right-0 top-0 w-[3.5px] rounded-[1px] bg-gradient-to-b from-[#38bdf8] to-[#34d399]" />
        </span>
      </span>

      <span className="inline-flex items-baseline">
        <span>HiQ</span>
        <span className="font-medium opacity-85">fluence</span>
      </span>
    </Link>
  );
}
