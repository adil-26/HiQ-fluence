import Link from "next/link";
import type { ReactNode } from "react";

export function CtaBand({
  title = (
    <>
      Start booking creators{" "}
      <span className="serif-accent font-normal text-paper/90">
        in one place.
      </span>
    </>
  ),
  text = "Get a 48-hour vetted US & UK shortlist—or claim your first 2 creator animations free.",
}: {
  title?: ReactNode;
  text?: string;
}) {
  return (
    <section className="border-t border-white/[0.07] bg-[#050508] py-16 text-paper md:py-20">
      <div className="shell">
        <div className="telemetry-panel grid gap-8 rounded-2xl p-7 md:grid-cols-12 md:items-center md:p-11">
          <div className="md:col-span-8">
            <p className="text-xs font-medium text-paper/50">HiQfluence Studio</p>
            <h2 className="display mt-3 max-w-[18ch] text-[clamp(1.9rem,4vw,3rem)] text-paper">
              {title}
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="max-w-[34ch] text-sm leading-relaxed text-paper/60">
              {text}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#6366f1] to-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(79,70,229,0.45),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110"
            >
              Book Your Demo Call
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
