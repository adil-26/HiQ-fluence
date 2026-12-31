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
    <section className="border-b border-[#0b0b0b]/12 bg-white text-[#0b0b0b]">
      <div className="shell grid gap-10 pb-14 pt-12 md:grid-cols-12 md:items-end md:pb-18 md:pt-16">
        <div className="md:col-span-8">
          <div className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
            <span className="h-[2px] w-7 bg-[#e3141c]" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.8rem,6.4vw,5.4rem)] font-normal uppercase leading-[0.95] tracking-[0.01em] text-[#0b0b0b]">
            {title}
          </h1>
          <p className="mt-5 max-w-[46ch] text-[1.02rem] leading-relaxed text-[#555555]">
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
