import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="silk-emerald-canvas relative overflow-hidden border-b border-white/[0.08] text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-[30rem] rounded-full border border-emerald-400/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-10 size-[18rem] rounded-full border border-white/10"
      />
      <div className="shell relative grid gap-10 pb-14 pt-14 md:grid-cols-12 md:items-end md:pb-20 md:pt-20">
        <div className="md:col-span-8">
          <p className="eyebrow text-lime">{eyebrow}</p>
          <h1 className="display mt-6 max-w-[17ch] text-[clamp(2.6rem,6.4vw,5.2rem)] text-paper">
            {title}
          </h1>
          <p className="mt-6 max-w-[46ch] text-[1.05rem] leading-relaxed text-paper/65">
            {intro}
          </p>
        </div>
        {aside ? (
          <div className="md:col-span-4 md:justify-self-end">{aside}</div>
        ) : null}
      </div>
    </section>
  );
}
