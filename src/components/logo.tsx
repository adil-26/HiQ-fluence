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
      className={`group inline-flex items-baseline gap-[3px] font-display text-[1.32rem] font-semibold leading-none tracking-[-0.055em] ${muted} ${className}`}
    >
      <span>HiQ</span>
      <span className="font-medium opacity-90">fluence</span>
      <span
        aria-hidden="true"
        className="mb-[2px] ml-[2px] inline-block size-[5px] rounded-full bg-lime transition-transform duration-300 group-hover:scale-150"
      />
    </Link>
  );
}
