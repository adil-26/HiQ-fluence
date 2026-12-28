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
    <section className="grain spotlight relative overflow-hidden bg-ink text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-[0.14]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-[30rem] rounded-full border border-white/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[55%] top-10 size-[18rem] rounded-full border border-lime/10"
      />
      <div className="shell relative grid gap-10 pb-14 pt-12 md:grid-cols-12 md:items-end md:pb-20 md:pt-18">
        <div className="md:col-span-8">
          <p className="eyebrow text-lime">{eyebrow}</p>
          <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.6rem,6.2vw,5.2rem)] text-paper">
            {title}
          </h1>
          <p className="mt-6 max-w-[46ch] text-[1.05rem] leading-relaxed text-paper/68">
            {intro}
          </p>
        </div>
        {aside ? (
          <div className="md:col-span-4 md:justify-self-end">{aside}</div>
        ) : null}
      </div>
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-lime/40 to-transparent"
      />
    </section>
  );
}
