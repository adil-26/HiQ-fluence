import type { ReactNode } from "react";
import { ButtonLink } from "@/components/button-link";

export function CtaBand({
  eyebrow = "Next step",
  title = (
    <>
      Your next campaign starts with the{" "}
      <span className="serif-accent">right creator.</span>
    </>
  ),
  text = "Tell us what you’re launching and who needs to hear about it. We’ll suggest where to start — no deck required.",
  action = "Start a conversation",
}: {
  eyebrow?: string;
  title?: ReactNode;
  text?: string;
  action?: string;
}) {
  return (
    <section className="grain relative overflow-hidden bg-lime py-18 text-ink md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] md:block"
      >
        <div className="absolute inset-0 border-l border-ink/10 bg-[repeating-linear-gradient(135deg,transparent,transparent_14px,rgba(10,15,36,0.035)_14px,rgba(10,15,36,0.035)_15px)]" />
        <div className="absolute bottom-8 right-8 rounded-xl border border-ink/10 bg-paper/55 p-4 backdrop-blur-sm">
          <p className="text-[0.58rem] font-medium uppercase tracking-[0.14em] text-ink/55">
            What you’ll get
          </p>
          <ul className="mt-2 space-y-1.5 text-[0.76rem] text-ink/75">
            <li className="flex items-center gap-2"><span className="size-1 rounded-full bg-ink/40" />A straight view on fit</li>
            <li className="flex items-center gap-2"><span className="size-1 rounded-full bg-ink/40" />A realistic starting scope</li>
            <li className="flex items-center gap-2"><span className="size-1 rounded-full bg-ink/40" />A reply within two working days</li>
          </ul>
        </div>
      </div>
      <div className="shell relative grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="eyebrow text-ink/60">{eyebrow}</p>
          <h2 className="display mt-5 max-w-[16ch] text-[clamp(2.2rem,5.5vw,4.4rem)]">
            {title}
          </h2>
        </div>
        <div className="md:col-span-4">
          <p className="max-w-[34ch] text-[0.98rem] leading-relaxed text-ink/72">
            {text}
          </p>
          <ButtonLink href="/contact" variant="ink" className="mt-6">
            {action}
          </ButtonLink>
          <p className="mt-3 text-[0.72rem] text-ink/55">
            Or email <a href="mailto:hello@hiqfluence.com" className="underline decoration-ink/30 underline-offset-2 hover:decoration-ink/60">hello@hiqfluence.com</a>
          </p>
        </div>
      </div>
    </section>
  );
}
