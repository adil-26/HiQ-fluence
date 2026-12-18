import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { ArrowRight, Check } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { animationStyles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Creator Animation Studio — First 2 Animations Free",
  description:
    "Custom 2D Stickman, 3D Cinematic, 3D Horror, Motion Graphics, and Frame-by-Frame YouTube animations. Test your first 2 animations free.",
};

const trialSteps = [
  {
    index: "01",
    title: "Send voiceover or script",
    body: "Drop an upcoming clip, voice memo, or drop-off timestamp plus your style pick.",
  },
  {
    index: "02",
    title: "Get 2 animations free",
    body: "We deliver two clean 16:9 or 9:16 cuts matched to your channel pace with $0 upfront.",
  },
  {
    index: "03",
    title: "Keep what lifts watch time",
    body: "Watch your retention graph hold past minute three before ordering any paid batch.",
  },
];

export default function CreatorAnimationPage() {
  return (
    <div className="obsidian-canvas overflow-x-clip text-paper">
      {/* SECTION 1 — Centered Hero + Frosted Edit Bay & iPhone Player UI */}
      <section className="relative pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="glass-pill inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[0.72rem] font-medium text-paper/85">
              <span className="size-1.5 rounded-full bg-lime shadow-[0_0_8px_#c8f53c]" />
              12 Animation Styles · First 2 Animations Free
            </div>

            <h1 className="display mx-auto mt-6 max-w-[17ch] text-[clamp(2.35rem,5.4vw,4.5rem)] leading-[0.98] tracking-[-0.03em] text-paper">
              Keep viewers locked{" "}
              <span className="serif-accent font-normal text-lime">past minute three.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-[46ch] text-[0.96rem] leading-relaxed text-paper/65 sm:text-[1.04rem]">
              Custom 2D, 3D, and Motion cutaways matched to your voiceover—test your
              first two animations completely free on your channel.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/contact?role=creator" variant="lime" arrow>
                Claim 2 Free Animations
              </ButtonLink>
              <Link
                href="/"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-paper/85 transition hover:border-lime/40 hover:text-lime"
              >
                <span>← Influencer Marketing</span>
              </Link>
            </div>
          </Reveal>

          {/* Frosted Timeline Window + Realistic iPhone Vertical Preview */}
          <div className="relative mx-auto mt-12 w-full max-w-5xl md:mt-16">
            <div
              aria-hidden="true"
              className="aurora-ring pointer-events-none absolute -inset-x-6 -top-8 bottom-8 rounded-full opacity-55"
            />

            <div className="relative grid items-end gap-6 lg:grid-cols-12">
              {/* Studio Timeline Glass Panel */}
              <Reveal delay={80} className="lg:col-span-8">
                <div className="glass-panel rounded-[1.75rem] p-4 text-left sm:p-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="size-2.5 rounded-full bg-white/20" />
                      <span className="size-2.5 rounded-full bg-white/20" />
                      <span className="size-2.5 rounded-full bg-lime/80" />
                      <span className="ml-2 text-xs font-medium text-paper/70">
                        hiqfluence-studio / retention-cutaways
                      </span>
                    </div>
                    <span className="rounded-full border border-lime/35 bg-lime/15 px-2.5 py-0.5 text-[0.68rem] font-semibold text-lime">
                      $0 Trial Active
                    </span>
                  </div>

                  {/* Animated Timeline */}
                  <div className="glass-card relative mt-4 overflow-hidden rounded-2xl p-4">
                    <div className="mb-3 flex items-center justify-between font-mono text-[0.65rem] text-paper/45">
                      <span>00:00</span>
                      <span>00:15 HOOK</span>
                      <span>01:20 SCENE</span>
                      <span>03:00 PAYOFF</span>
                    </div>

                    <div className="relative space-y-2.5">
                      <span
                        aria-hidden="true"
                        className="timeline-playhead pointer-events-none absolute -top-2 bottom-0 z-10 w-0.5 bg-lime shadow-[0_0_12px_#c8f53c]"
                      />
                      <div className="flex items-center gap-2">
                        <span className="w-6 font-mono text-[0.65rem] text-lime">V3</span>
                        <div className="grid flex-1 grid-cols-12 gap-1.5">
                          <div className="col-span-4 rounded-lg bg-lime/90 px-2 py-1.5 text-[0.65rem] font-bold text-ink">
                            3D Cold Open
                          </div>
                          <div className="col-span-5 rounded-lg border border-white/15 bg-white/10 px-2 py-1.5 text-[0.65rem] text-paper">
                            Motion Callout
                          </div>
                          <div className="col-span-3 rounded-lg bg-sky-400/80 px-2 py-1.5 text-[0.65rem] font-bold text-ink">
                            2D Stickman
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-6 font-mono text-[0.65rem] text-paper/55">
                          V2
                        </span>
                        <div className="grid flex-1 grid-cols-12 gap-1.5">
                          <div className="col-span-7 rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1.5 text-[0.65rem] text-paper/80">
                            Alpha Overlay + Camera Pan
                          </div>
                          <div className="col-span-5 rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1.5 text-[0.65rem] text-paper/80">
                            Frame-by-Frame Hit
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="w-6 font-mono text-[0.65rem] text-paper/40">
                          A1
                        </span>
                        <div className="flex-1 rounded-lg border border-lime/25 bg-lime/[0.07] px-2.5 py-1.5 text-[0.65rem] text-lime">
                          Creator Voiceover · Beat-locked cuts
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Retention Graph */}
                  <div className="glass-card mt-3.5 rounded-2xl p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-paper">
                        Viewer Retention Curve (Animated vs Flat Cut)
                      </p>
                      <span className="text-[0.68rem] text-lime">16:9 & 9:16 Ready</span>
                    </div>
                    <svg
                      viewBox="0 0 420 90"
                      className="mt-2.5 h-24 w-full overflow-visible"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="retWave" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#38bdf8" />
                          <stop offset="100%" stopColor="#c8f53c" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 16 C80 42, 180 68, 420 78"
                        fill="none"
                        stroke="rgba(255,255,255,0.22)"
                        strokeDasharray="4 4"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M0 16 C90 22, 165 24, 240 28 C310 31, 365 24, 420 26"
                        fill="none"
                        stroke="url(#retWave)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <circle cx="240" cy="28" r="4" fill="#c8f53c" />
                    </svg>
                  </div>
                </div>
              </Reveal>

              {/* Realistic iPhone Pro 9:16 Glass UI Frame */}
              <Reveal delay={140} className="mx-auto w-full max-w-[290px] lg:col-span-4">
                <div className="iphone-bezel">
                  <div className="iphone-screen flex flex-col justify-between p-4 text-left">
                    <div>
                      <div className="flex items-center justify-between px-1 text-[0.66rem] font-semibold text-paper/80">
                        <span>9:41</span>
                        <div className="h-5 w-20 rounded-full bg-black/95 ring-1 ring-white/10" />
                        <span>5G</span>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div>
                          <p className="text-[0.62rem] uppercase tracking-[0.14em] text-lime">
                            Studio Render
                          </p>
                          <p className="text-sm font-semibold text-paper">
                            First 2 Free
                          </p>
                        </div>
                        <span className="rounded-full bg-lime/15 px-2 py-0.5 text-[0.64rem] font-semibold text-lime">
                          $0 Due
                        </span>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        <div className="glass-card rounded-2xl p-3">
                          <p className="text-[0.65rem] text-paper/55">Cut 01 · Hook</p>
                          <p className="mt-1 text-xs font-medium text-paper">
                            3D Cinematic or 2D Stickman Cold Open
                          </p>
                        </div>
                        <div className="glass-card rounded-2xl p-3">
                          <p className="text-[0.65rem] text-paper/55">
                            Cut 02 · Mid-Roll
                          </p>
                          <p className="mt-1 text-xs font-medium text-paper">
                            Motion Graphics & Explainer Overlay
                          </p>
                        </div>
                        <div className="glass-card rounded-2xl p-3">
                          <p className="text-[0.65rem] text-paper/55">Policy</p>
                          <p className="mt-1 text-xs font-medium text-lime">
                            Zero Fake Channel Claims — Test Live First
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col items-center gap-3">
                      <Link
                        href="/contact?role=creator"
                        className="w-full rounded-xl bg-lime py-2 text-center text-xs font-bold text-ink transition hover:brightness-95"
                      >
                        Send Audio Free
                      </Link>
                      <span className="h-1 w-24 rounded-full bg-white/30" />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — All 12 Animation Styles in Clean Frosted Tiles */}
      <section id="styles" className="scroll-mt-24 border-t border-white/[0.08] py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-lime">02 / 12 Animation Styles</p>
              <h2 className="display mt-3 text-[clamp(1.9rem,4vw,3rem)] text-paper">
                Twelve formats.{" "}
                <span className="serif-accent font-normal text-paper/75">
                  Zero upfront risk.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {animationStyles.map((style, i) => (
              <Reveal key={style.name} delay={(i % 6) * 40}>
                <Link
                  href="/contact?role=creator"
                  className="glass-card card-lift flex h-full items-start justify-between gap-4 rounded-2xl p-5"
                >
                  <div>
                    <span className="font-mono text-[0.68rem] text-lime/80">
                      {style.index}
                    </span>
                    <h3 className="mt-1 text-base font-semibold text-paper">
                      {style.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-paper/60">
                      {style.bestFor}
                    </p>
                  </div>
                  <ArrowRight className="mt-1 size-4 shrink-0 text-paper/40" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — 3-Step Free Trial + Final Claim CTA */}
      <section
        id="free-trial"
        className="scroll-mt-24 border-t border-white/[0.08] py-16 md:py-24"
      >
        <div className="shell">
          <Reveal>
            <div className="glass-panel rounded-[1.75rem] p-7 md:p-11">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-lime">
                    First 2 Cuts Free
                  </span>
                  <h2 className="display mt-4 text-[clamp(1.85rem,3.6vw,2.8rem)] text-paper">
                    Test live retention{" "}
                    <span className="serif-accent font-normal text-lime">before you pay.</span>
                  </h2>
                  <div className="mt-5 space-y-2 text-sm text-paper/75">
                    <p className="flex items-center gap-2">
                      <Check className="size-4 shrink-0 text-lime" />
                      Zero deposit or contract lock-in
                    </p>
                    <p className="flex items-center gap-2">
                      <Check className="size-4 shrink-0 text-lime" />
                      Clean 16:9 & 9:16 renders ready for upload
                    </p>
                  </div>
                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <ButtonLink href="/contact?role=creator" variant="lime" arrow>
                      Claim Your 2 Free Animations
                    </ButtonLink>
                  </div>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-3 lg:col-span-7">
                  {trialSteps.map((step) => (
                    <div key={step.index} className="glass-card rounded-2xl p-4">
                      <span className="font-mono text-xs text-lime">
                        {step.index}
                      </span>
                      <h3 className="mt-2 text-sm font-semibold text-paper">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-paper/60">
                        {step.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
