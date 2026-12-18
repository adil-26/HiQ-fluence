import Link from "next/link";
import type { ReactNode } from "react";

export function CtaBand({
  title = (
    <>
      Your next campaign starts with the{" "}
      <span className="serif-accent font-normal text-[#6ee7b7]">
        right creator.
      </span>
    </>
  ),
  text = "Tell us what you’re launching and who needs to hear about it. We’ll reply with a clear plan in 48 hours.",
}: {
  title?: ReactNode;
  text?: string;
}) {
  return (
    <section className="silk-emerald-canvas border-t border-white/[0.08] py-16 text-paper md:py-20">
      <div className="shell">
        <div className="telemetry-panel grid gap-8 rounded-2xl p-7 md:grid-cols-12 md:items-end md:p-11">
          <div className="md:col-span-8">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
              ● NEXT STEP
            </p>
            <h2 className="display mt-4 max-w-[18ch] text-[clamp(2rem,4.6vw,3.4rem)] text-paper">
              {title}
            </h2>
          </div>
          <div className="md:col-span-4">
            <p className="max-w-[34ch] text-[0.94rem] leading-relaxed text-paper/65">
              {text}
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#6ee7b7] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.06em] text-[#050a08] transition hover:brightness-105"
            >
              START A CONVERSATION &gt;
            </Link>
            <p className="mt-3 font-mono text-[0.66rem] text-paper/45">
              Reply within 48 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
