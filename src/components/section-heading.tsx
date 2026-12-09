import type { ReactNode } from "react";

export function SectionHeading({
  index,
  label,
  title,
  intro,
  tone = "light",
  className = "",
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={className}>
      <p
        className={`eyebrow ${dark ? "text-lime" : "text-slate"}`}
      >
        <span className="tabular-nums opacity-60">{index}</span>
        <span className="opacity-40">/</span>
        {label}
      </p>
      <h2
        className={`display mt-5 max-w-[19ch] text-[clamp(2.1rem,5vw,4rem)] ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 max-w-[42ch] text-[1.02rem] leading-relaxed ${
            dark ? "text-paper/65" : "text-slate"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
