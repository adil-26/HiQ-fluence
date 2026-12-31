import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";

export function CtaBand({
  eyebrow = "Next step",
  title = (
    <>
      Partnerships built for <span className="text-[#e3141c]">real returns.</span>
    </>
  ),
  text = "Tell us what you’re launching and who needs to hear about it. Shortlists in 48 hours—zero monthly retainers.",
  action = "Start a conversation",
}: {
  eyebrow?: string;
  title?: ReactNode;
  text?: string;
  action?: string;
}) {
  return (
    <section className="border-t border-[#0b0b0b]/12 bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-22">
      <div className="shell grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <div className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
            <span className="h-[2px] w-7 bg-[#e3141c]" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="mt-4 max-w-[16ch] font-display text-[clamp(2.2rem,5vw,4.2rem)] font-normal uppercase leading-[0.96] tracking-[0.015em] text-[#0b0b0b]">
            {title}
          </h2>
        </div>
        <div className="md:col-span-4">
          <p className="max-w-[34ch] text-[0.95rem] leading-relaxed text-[#555555]">
            {text}
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e3141c] px-8 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#0b0b0b]"
          >
            <span>{action}</span>
            <ArrowUpRight className="size-4" />
          </Link>
          <p className="mt-3 text-[0.76rem] text-[#555555]">
            Or email{" "}
            <a
              href="mailto:hello@hiqfluence.com"
              className="font-semibold text-[#e3141c] underline underline-offset-4 hover:text-[#0b0b0b]"
            >
              hello@hiqfluence.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
