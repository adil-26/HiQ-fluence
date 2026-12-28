import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { Check } from "@/components/icons";
import { faqs, principles, steps } from "@/lib/content";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How HiQfluence runs a creator campaign: discover, evaluate, activate and measure — with the vetting most agencies skip.",
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title={
          <>
            Four steps.{" "}
            <span className="serif-accent text-lime">No guesswork.</span>
          </>
        }
        intro="A creator campaign is not complicated. It is just easy to do badly. This is the sequence we follow, and the part we refuse to rush."
        aside={
          <ol className="w-full space-y-3 rounded-xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm md:max-w-xs">
            {steps.map((step) => (
              <li
                key={step.index}
                className="flex items-baseline gap-4 border-b border-white/10 pb-3 last:border-0 last:pb-0"
              >
                <span className="font-mono text-[0.65rem] text-lime/80">{step.index}</span>
                <span className="font-display text-[1rem] font-medium text-paper">{step.title}</span>
              </li>
            ))}
          </ol>
        }
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="shell space-y-6 md:space-y-8">
          {steps.map((step) => (
            <article
              key={step.index}
              className="rounded-2xl border border-ink/10 bg-paper-2/35 p-6 md:p-10"
            >
              <div className="grid gap-8 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-4">
                  <Reveal>
                    <div className="md:sticky md:top-28">
                      <span className="display block text-[clamp(3rem,6vw,5rem)] leading-none text-ink/10">
                        {step.index}
                      </span>
                      <h2 className="display mt-2 text-[clamp(1.9rem,3.6vw,2.9rem)] text-ink">
                        {step.title}
                      </h2>
                      <p className="mt-3 max-w-[30ch] text-[0.92rem] leading-relaxed text-slate">
                        {step.short}
                      </p>
                    </div>
                  </Reveal>
                </div>
                <div className="md:col-span-7 md:col-start-6">
                  <Reveal delay={60}>
                    <p className="max-w-[54ch] text-[1.02rem] leading-relaxed text-ink/82">
                      {step.detail}
                    </p>
                    <div className="mt-7">
                      <p className="eyebrow text-slate">What you get</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {step.outputs.map((output) => (
                          <span
                            key={output}
                            className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-paper px-3 py-1.5 text-[0.74rem] text-ink/75"
                          >
                            <Check className="size-3 text-signal" />
                            {output}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-ink-2 py-20 text-paper md:py-24">
        <div className="shell relative">
          <Reveal>
            <p className="eyebrow text-lime">How we behave</p>
            <h2 className="display mt-5 max-w-[16ch] text-[clamp(2rem,4.6vw,3.5rem)] text-paper">
              Six rules we don’t{" "}
              <span className="serif-accent text-lime">bend.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-0 border-t border-white/10 md:grid-cols-2">
            {principles.map((principle, i) => (
              <Reveal key={principle.title} delay={(i % 2) * 70}>
                <div className="border-b border-white/10 py-7">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[0.62rem] text-paper/30">0{i + 1}</span>
                    <h3 className="font-display text-[1.15rem] font-medium tracking-[-0.02em] text-paper">
                      {principle.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-[46ch] pl-7 text-[0.9rem] leading-relaxed text-paper/58">
                    {principle.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-24">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="eyebrow text-slate">Questions</p>
              <h2 className="display mt-5 max-w-[10ch] text-[clamp(2rem,4.4vw,3.2rem)] text-ink">
                The ones we get{" "}
                <span className="serif-accent text-slate">most.</span>
              </h2>
              <p className="mt-5 max-w-[30ch] text-[0.92rem] leading-relaxed text-slate">
                If your question isn’t here, ask it directly. We answer emails ourselves.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="border-t border-ink/15">
              {faqs.map((faq) => (
                <details key={faq.q} className="faq group border-b border-ink/15">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left">
                    <span className="font-display text-[1.05rem] font-medium tracking-[-0.02em] text-ink md:text-[1.15rem]">
                      {faq.q}
                    </span>
                    <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-ink/20 text-[1rem] leading-none text-ink transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-[56ch] pb-6 text-[0.92rem] leading-relaxed text-slate">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Seen enough?{" "}
            <span className="serif-accent">Tell us what you’re building.</span>
          </>
        }
        text="We’ll reply with a straight answer on fit, timing and the budget you actually need — not a discovery-call funnel."
      />
    </>
  );
}
