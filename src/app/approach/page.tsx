import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { GlassFaqAccordion } from "@/components/framer-ui";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { faqs, principles, steps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How HiQfluence runs a creator campaign: median-view audit, two-line pitches, natural briefs, and round-two scaling.",
};

export default function ApproachPage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-paper">
      <PageHero
        eyebrow="HOW WE WORK"
        title={
          <>
            Four steps.{" "}
            <span className="serif-accent font-normal text-[#6ee7b7]">
              No guesswork.
            </span>
          </>
        }
        intro="A creator campaign is not complicated. It is just easy to do badly. Here is the exact workflow we run across US & UK brand deals."
        aside={
          <ol className="telemetry-card w-full space-y-3 rounded-xl p-5 md:max-w-xs">
            {steps.map((step) => (
              <li
                key={step.index}
                className="flex items-baseline gap-4 border-b border-white/[0.08] pb-2.5 last:border-0 last:pb-0"
              >
                <span className="font-mono text-[0.65rem] text-[#6ee7b7]">
                  {step.index}
                </span>
                <span className="font-display text-[0.95rem] font-medium text-paper">
                  {step.title}
                </span>
              </li>
            ))}
          </ol>
        }
      />

      {/* Steps + Principles Telemetry Grid */}
      <section className="py-16 md:py-22">
        <div className="shell">
          <div className="grid gap-5 md:grid-cols-2">
            {steps.map((step, idx) => (
              <Reveal key={step.index} delay={idx * 60}>
                <article className="telemetry-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#6ee7b7]">
                        STEP {step.index}
                      </span>
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-paper/45">
                        WORKFLOW
                      </span>
                    </div>
                    <h2 className="mt-3 text-xl font-semibold text-paper">
                      {step.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-paper/65">
                      {step.detail}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                    {step.outputs.map((output) => (
                      <span
                        key={output}
                        className="telemetry-subcard rounded-md px-2.5 py-1 font-mono text-[0.65rem] text-paper/75"
                      >
                        {output}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Principles */}
          <div className="telemetry-panel mt-14 rounded-2xl p-6 md:p-10">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
              ● SIX RULES WE DO NOT BEND
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {principles.map((principle, i) => (
                <div
                  key={principle.title}
                  className="border-b border-white/[0.08] pb-5 last:border-b-0"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.65rem] text-[#6ee7b7]">
                      0{i + 1}
                    </span>
                    <h3 className="text-base font-semibold text-paper">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-paper/60">
                    {principle.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQs */}
          <div className="mt-14 grid gap-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
                ● QUESTIONS
              </p>
              <h2 className="display mt-3 text-[clamp(1.75rem,3.4vw,2.5rem)] text-paper">
                Straight answers{" "}
                <span className="serif-accent font-normal text-paper/75">
                  up front.
                </span>
              </h2>
            </div>
            <div className="md:col-span-8">
              <GlassFaqAccordion items={faqs} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
