import { ButtonLink } from "@/components/button-link";
import type { ReactNode } from "react";

export function CtaBand({
  title = (
    <>
      Your next campaign starts with the{" "}
      <span className="serif-accent">right creator.</span>
    </>
  ),
  text = "Tell us what you’re launching and who needs to hear about it. We’ll suggest where to start — no deck required.",
}: {
  title?: ReactNode;
  text?: string;
}) {
  return (
    <section className="grain relative overflow-hidden bg-lime py-20 text-ink md:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 hidden w-1/3 border-l border-ink/10 bg-[repeating-linear-gradient(135deg,transparent,transparent_12px,rgba(10,15,36,0.05)_12px,rgba(10,15,36,0.05)_13px)] md:block"
      />
      <div className="shell relative grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="eyebrow text-ink/55">Next step</p>
          <h2 className="display mt-5 max-w-[18ch] text-[clamp(2.2rem,5.6vw,4.4rem)]">
            {title}
          </h2>
        </div>
        <div className="md:col-span-4">
          <p className="max-w-[34ch] text-[0.98rem] leading-relaxed text-ink/70">
            {text}
          </p>
          <ButtonLink href="/contact" variant="ink" className="mt-6">
            Start a conversation
          </ButtonLink>
          <p className="mt-3 text-[0.72rem] text-ink/50">
            We reply within two working days.
          </p>
        </div>
      </div>
    </section>
  );
}
