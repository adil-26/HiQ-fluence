import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { ArrowRight, Check } from "@/components/icons";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import {
  animationFaqs,
  animationProcessSteps,
  animationStyles,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Creator Animation Studio — First 2 Animations Free",
  description:
    "Custom 2D Stickman, 3D Cinematic, 3D Horror, Motion Graphics, Frame-by-Frame, and Long-Form YouTube animations. Test your first 2 animations free.",
};

const styleHighlights = [
  "2D Stickman Animation",
  "2D Cartoon Animation",
  "2D Explainer Animation",
  "3D Cinematic Animation",
  "3D Documentary Animation",
  "3D Horror Animation",
  "3D Character Animation",
  "Motion Graphics",
  "AI Animation",
  "Animated Shorts",
  "Long-Form Animation",
  "Frame-by-Frame Animation",
];

const trialChecklist = [
  "First 2 custom animations produced completely free",
  "Pick any style from 2D Stickman up to 3D Cinematic or Frame-by-Frame",
  "Delivered in clean 16:9 horizontal or 9:16 vertical Shorts format",
  "Matched to your channel pace, colors, and existing editor timeline",
];

const retentionComparison = [
  {
    moment: "First 30-second hook",
    flat: "Static facecam + stock b-roll — viewers click away",
    animated: "3D Cinematic or 2D Stickman cold open locks attention",
  },
  {
    moment: "Sponsor & mid-roll explainers",
    flat: "Rushed script read viewers double-tap past",
    animated: "Clean 2D Explainer & Motion Graphics keep eyes on screen",
  },
  {
    moment: "Complex story / lore scenes",
    flat: "Slow text slides that drop average view duration",
    animated: "3D Documentary / Horror cutaways reset watch time",
  },
  {
    moment: "Zero financial commitment",
    flat: "Pay full studio deposits before seeing one frame",
    animated: "Test 2 live animations on your own channel first — free",
  },
];

export default function CreatorAnimationPage() {
  return (
    <div className="overflow-x-clip">
      {/* Service Switcher Strip */}
      <section className="border-b border-white/10 bg-ink-2 pt-20 text-paper md:pt-24">
        <div className="shell flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-paper/75 transition hover:border-lime/50 hover:text-lime"
            >
              01 / Influencer Marketing (For Brands)
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 font-semibold text-ink">
              <span className="size-1.5 rounded-full bg-ink" />
              02 / Creator Animation (First 2 Free)
            </span>
          </div>
          <p className="text-[0.72rem] text-paper/55">
            Hiring creators for a brand?{" "}
            <Link
              href="/"
              className="font-medium text-lime underline-offset-4 hover:underline"
            >
              Switch to Influencer Marketing →
            </Link>
          </p>
        </div>
      </section>

      {/* Hero — Dedicated to Creators & Animation */}
      <section className="relative overflow-hidden bg-ink pb-20 pt-10 text-paper md:pb-24 md:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-lime/[0.09] blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-lime/[0.05] blur-[100px]"
        />

        <div className="shell relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/35 bg-lime/10 px-3.5 py-1 text-[0.72rem] font-medium tracking-[0.06em] text-lime">
                <span className="size-1.5 rounded-full bg-lime" />
                CREATOR ANIMATION STUDIO · TEST FIRST, PAY NEVER UNTIL IT PROVES LIFT
              </span>

              <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.25rem,5.2vw,4.35rem)] leading-[0.98] text-paper">
                Keep viewers watching{" "}
                <span className="serif-accent text-lime">past minute three.</span>
              </h1>

              <p className="mt-5 max-w-[54ch] text-[1rem] leading-relaxed text-paper/75 sm:text-[1.06rem]">
                Talking-head pacing hits a ceiling fast. Our animation desk produces 12
                distinct 2D, 3D, Motion Graphics, and Frame-by-Frame styles built
                specifically for YouTube watch time — and creators get their{" "}
                <strong className="font-semibold text-lime">
                  first 2 animations free
                </strong>{" "}
                to test directly in an upload.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ButtonLink href="/contact?role=creator" variant="lime" arrow>
                  Claim Your 2 Free Animations
                </ButtonLink>
                <ButtonLink href="#styles" variant="outline">
                  Browse All 12 Styles
                </ButtonLink>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-7">
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.12em] text-paper/50">
                    Trial offer
                  </p>
                  <p className="mt-1 font-serif text-[1.2rem] text-lime">First 2 Free</p>
                </div>
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.12em] text-paper/50">
                    Production depth
                  </p>
                  <p className="mt-1 font-serif text-[1.2rem] text-paper">12 Styles</p>
                </div>
                <div>
                  <p className="text-[0.68rem] uppercase tracking-[0.12em] text-paper/50">
                    Upfront risk
                  </p>
                  <p className="mt-1 font-serif text-[1.2rem] text-paper">$0 Deposit</p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Studio Timeline UI Card — No Fake Creators */}
          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <div className="card-lift rounded-2xl border border-white/15 bg-ink-2 p-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-lime">
                      Channel Retention Cutaway Deck
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-paper">
                      Built to drop straight onto your timeline
                    </p>
                  </div>
                  <span className="rounded-full bg-lime px-2.5 py-1 text-[0.68rem] font-bold text-ink">
                    16:9 & 9:16
                  </span>
                </div>

                {/* Animated Video Production Timeline */}
                <div className="relative mt-5 overflow-hidden rounded-xl border border-white/10 bg-ink p-4">
                  <div className="mb-3 flex items-center justify-between font-mono text-[0.65rem] text-paper/50">
                    <span>00:00</span>
                    <span>00:15 HOOK</span>
                    <span>01:20 EXPLAINER</span>
                    <span>03:00 PAYOFF</span>
                  </div>

                  <div className="relative space-y-2.5">
                    <span
                      aria-hidden="true"
                      className="timeline-playhead pointer-events-none absolute -top-2 bottom-0 z-10 w-0.5 bg-lime shadow-[0_0_12px_#c8f53c]"
                    />

                    {/* Track V3 */}
                    <div className="flex items-center gap-2">
                      <span className="w-7 font-mono text-[0.65rem] text-lime">V3</span>
                      <div className="grid flex-1 grid-cols-12 gap-1.5">
                        <div className="col-span-4 rounded bg-lime/90 px-2 py-1.5 text-[0.65rem] font-bold text-ink">
                          3D Cold Open
                        </div>
                        <div className="col-span-5 rounded bg-white/15 px-2 py-1.5 text-[0.65rem] font-medium text-paper">
                          Motion Callout
                        </div>
                        <div className="col-span-3 rounded bg-lime/65 px-2 py-1.5 text-[0.65rem] font-bold text-ink">
                          2D Stickman
                        </div>
                      </div>
                    </div>

                    {/* Track V2 */}
                    <div className="flex items-center gap-2">
                      <span className="w-7 font-mono text-[0.65rem] text-paper/60">
                        V2
                      </span>
                      <div className="grid flex-1 grid-cols-12 gap-1.5">
                        <div className="col-span-7 rounded border border-white/15 bg-white/[0.06] px-2 py-1.5 text-[0.65rem] text-paper/85">
                          Custom Scene Rigging + Alpha Overlay
                        </div>
                        <div className="col-span-5 rounded border border-white/15 bg-white/[0.06] px-2 py-1.5 text-[0.65rem] text-paper/85">
                          Frame-by-Frame Beat
                        </div>
                      </div>
                    </div>

                    {/* Track A1 */}
                    <div className="flex items-center gap-2">
                      <span className="w-7 font-mono text-[0.65rem] text-paper/45">
                        A1
                      </span>
                      <div className="flex-1 rounded border border-lime/25 bg-lime/[0.07] px-2.5 py-1.5 text-[0.65rem] text-lime">
                        Your Creator Voiceover · Locked to exact beat frames
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <p className="text-[0.64rem] uppercase tracking-[0.12em] text-lime">
                      Honest Showcase Policy
                    </p>
                    <p className="mt-1 text-paper/80">
                      We never claim unworked creator channels. You test us live on
                      your own video free first.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <p className="text-[0.64rem] uppercase tracking-[0.12em] text-lime">
                      Built for Creators
                    </p>
                    <p className="mt-1 text-paper/80">
                      Long-form storytellers, documentary, gaming, commentary & Shorts
                      channels.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee items={styleHighlights} />

      {/* All 12 Animation Styles */}
      <section id="styles" className="scroll-mt-24 bg-paper py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-slate">12 Dedicated Formats</p>
                <h2 className="display mt-4 max-w-[18ch] text-[clamp(2rem,4.4vw,3.3rem)] text-ink">
                  Every animation style your{" "}
                  <span className="serif-accent text-ink-3">channel actually needs.</span>
                </h2>
              </div>
              <p className="max-w-[40ch] text-sm leading-relaxed text-slate">
                Pick one signature style or blend 2D explainers with 3D scenes across
                your uploads. Test two cuts completely free before spending a penny.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {animationStyles.map((style, i) => (
              <Reveal key={style.name} delay={(i % 6) * 45}>
                <article className="card-lift flex h-full flex-col justify-between rounded-2xl border border-ink/12 bg-white p-5">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-ink/45">
                        {style.index}
                      </span>
                      <span className="rounded-full bg-paper-2 px-2.5 py-0.5 text-[0.66rem] font-semibold text-ink/75">
                        Included in 2-Free Trial
                      </span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold tracking-tight text-ink">
                      {style.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {style.bestFor}
                    </p>
                  </div>
                  <Link
                    href="/contact?role=creator"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink transition hover:text-ink-3"
                  >
                    Try this style free <ArrowRight className="size-3.5" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Free Trial Offer & Retention Comparison */}
      <section
        id="free-trial"
        className="scroll-mt-24 bg-ink py-16 text-paper md:py-24"
      >
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-lime">Zero-Risk Creator Offer</p>
              <h2 className="display mt-4 max-w-[15ch] text-[clamp(2rem,4vw,3.1rem)] text-paper">
                First 2 animations free.{" "}
                <span className="serif-accent text-lime">Zero strings.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-paper/75">
                Other animation studios ask for thousands up front based on unrelated
                demo reels. We let your audience retention graph be the judge.
              </p>

              <ul className="mt-7 space-y-3">
                {trialChecklist.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-paper/90">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                      <Check className="size-3" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <ButtonLink href="/contact?role=creator" variant="lime" arrow>
                  Send Audio for 2 Free Animations
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={90}>
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-ink-2">
                <div className="grid grid-cols-12 border-b border-white/10 bg-white/[0.04] px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-paper/60 sm:px-6">
                  <div className="col-span-4">Video Moment</div>
                  <div className="col-span-4">Without Animation</div>
                  <div className="col-span-4 text-lime">With HiQfluence Studio</div>
                </div>
                <div className="divide-y divide-white/10">
                  {retentionComparison.map((row) => (
                    <div
                      key={row.moment}
                      className="grid grid-cols-12 gap-3 px-4 py-4 text-xs sm:px-6 sm:text-sm"
                    >
                      <div className="col-span-12 font-semibold text-paper sm:col-span-4">
                        {row.moment}
                      </div>
                      <div className="col-span-6 text-paper/55 sm:col-span-4">
                        {row.flat}
                      </div>
                      <div className="col-span-6 font-medium text-lime sm:col-span-4">
                        {row.animated}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3-Step Workflow */}
      <section className="bg-paper-2 py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-slate">How Your Free Trial Runs</p>
            <h2 className="display mt-4 max-w-[18ch] text-[clamp(2rem,4vw,3.1rem)] text-ink">
              Three quick steps from{" "}
              <span className="serif-accent text-ink-3">voiceover to upload.</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {animationProcessSteps.map((step, i) => (
              <Reveal key={step.index} delay={i * 75}>
                <div className="card-lift flex h-full flex-col justify-between rounded-2xl border border-ink/12 bg-white p-6">
                  <div>
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-ink font-mono text-xs font-semibold text-lime">
                      {step.index}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {step.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Creator FAQs */}
      <section className="bg-paper py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow text-slate">Creator FAQ</p>
              <h2 className="display mt-4 text-[clamp(1.9rem,3.6vw,2.8rem)] text-ink">
                Everything about your{" "}
                <span className="serif-accent text-ink-3">2 free animations.</span>
              </h2>
            </Reveal>
          </div>
          <div className="space-y-4 lg:col-span-8">
            {animationFaqs.map((faq, idx) => (
              <Reveal key={faq.q} delay={idx * 45}>
                <details className="group rounded-2xl border border-ink/12 bg-white p-5 open:border-ink/30">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                    <span>{faq.q}</span>
                    <span className="shrink-0 font-mono text-sm text-ink-3 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{faq.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Link back to Influencer Marketing */}
      <section className="bg-paper-2 py-12">
        <div className="shell">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-ink/12 bg-white p-6 sm:flex-row sm:items-center md:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-3">
                Brand Sponsorship Side
              </p>
              <p className="mt-1 text-base font-bold text-ink">
                Also looking for brand deals or managing a brand budget?
              </p>
              <p className="mt-1 text-sm text-slate">
                See how we connect US & UK sponsors with vetted channels like Toasty
                Bros and AI Labs.
              </p>
            </div>
            <ButtonLink href="/" variant="ink" arrow>
              Explore Influencer Marketing
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Test 2 custom animations{" "}
            <span className="serif-accent text-lime">free on us.</span>
          </>
        }
        text="Share your channel URL, script note, or preferred style from our 12 formats — zero obligation until you see the retention lift live."
      />
    </div>
  );
}
