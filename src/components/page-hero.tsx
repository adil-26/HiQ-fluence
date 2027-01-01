import Image from "next/image";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  intro,
  aside,
  sketchSrc,
  sketchAlt,
}: {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  aside?: ReactNode;
  sketchSrc?: string;
  sketchAlt?: string;
}) {
  return (
    <section className="grain border-b border-[#0b0b0b]/20 bg-[#f3f1ec] text-[#0b0b0b]">
      <div className="shell grid gap-10 pb-14 pt-12 md:grid-cols-12 md:items-center md:pb-16 md:pt-14">
        <div className={aside || sketchSrc ? "md:col-span-7" : "md:col-span-10"}>
          <div className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
            <span className="h-[1.5px] w-7 bg-[#e3141c]" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="mt-5 max-w-[14ch] font-display text-[clamp(2.8rem,6.4vw,5.4rem)] font-normal uppercase leading-[0.95] tracking-[0.01em] text-[#0b0b0b]">
            {title}
          </h1>
          <p className="mt-5 max-w-[46ch] text-[1.02rem] leading-relaxed text-[#555555]">
            {intro}
          </p>
        </div>
        {sketchSrc ? (
          <div className="md:col-span-5">
            <div className="rounded-2xl border border-[#0b0b0b]/18 bg-white/45 p-4">
              <Image
                src={sketchSrc}
                alt={sketchAlt || "Editorial pen-and-ink agency illustration"}
                width={900}
                height={700}
                priority
                className="mx-auto h-auto max-h-[300px] w-auto object-contain mix-blend-multiply"
              />
              {aside ? (
                <div className="mt-4 border-t border-[#0b0b0b]/15 pt-4">{aside}</div>
              ) : null}
            </div>
          </div>
        ) : aside ? (
          <div className="md:col-span-5 md:justify-self-end">{aside}</div>
        ) : null}
      </div>
    </section>
  );
}
