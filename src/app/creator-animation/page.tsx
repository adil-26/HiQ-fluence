import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "@/components/icons";
import { GlassFaqAccordion } from "@/components/framer-ui";
import {
  NetflixIntroOverlay,
  NetflixStyleRail,
} from "@/components/netflix-motion";
import { Reveal } from "@/components/reveal";
import { TabbedTelemetryConsole } from "@/components/telemetry-showcase";
import { animationStyles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Creator Animation Studio — AI + After Effects (First 2 Free)",
  description:
    "AI-accelerated brand logo animation and 12 custom YouTube animation formats for HiQfluence partners. Test your first 2 animations free.",
};

const animFaqs = [
  {
    q: "How do the first 2 free animations work?",
    a: "Send your brand mark, voiceover, or script timestamp, pick from 12 styles, and receive 2 custom cuts free before committing.",
  },
  {
    q: "What tools power the motion pipeline?",
    a: "We combine AI-assisted visual storyboarding with precision After Effects and frame-by-frame finishing, balancing speed and craft.",
  },
  {
    q: "Why showcase our own animated mark instead of unworked channels?",
    a: "We never attach our name to channels we didn't produce for. Testing 2 live cuts on your own brand or channel is the cleanest proof.",
  },
];

export default function CreatorAnimationPage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-paper">
      <NetflixIntroOverlay />
      {/* SECTION 1 — Hero + AI-Accelerated HiQfluence Motion Console */}
      <section className="relative pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#6ee7b7]">
              <span className="size-1.5 rounded-full bg-[#6ee7b7]" />
              AI + After Effects · First 2 Animations Free
            </div>

            <h1 className="display mx-auto mt-5 max-w-[18ch] text-[clamp(2.2rem,5vw,4.1rem)] leading-[1.02] tracking-[-0.03em] text-paper">
              AI-accelerated motion.{" "}
              <span className="serif-accent font-normal text-[#6ee7b7]">
                Frame-level craft.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[52ch] text-[0.94rem] leading-relaxed text-paper/60 sm:text-[1rem]">
              From AI-accelerated logo animations engineered with After Effects to 12
              YouTube retention styles—test your first 2 cuts free.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact?role=creator"
                className="inline-flex items-center gap-2 rounded-lg bg-[#6ee7b7] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.06em] text-[#050a08] transition hover:brightness-105"
              >
                CLAIM 2 FREE CUTS &gt;
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-paper/85 transition hover:border-emerald-400/40 hover:text-[#6ee7b7]"
              >
                ← INFLUENCER MARKETING
              </Link>
            </div>
          </Reveal>

          <TabbedTelemetryConsole initialTab="Animation" />
        </div>
      </section>

      {/* SECTION 2 — All 12 Formats in Monospace Telemetry Grid */}
      <section id="styles" className="scroll-mt-24 border-t border-white/[0.08] py-16 md:py-22">
        <div className="shell">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
                  ● 02 / 12 PRODUCTION FORMATS
                </p>
                <h2 className="display mt-2 text-[clamp(1.85rem,3.6vw,2.85rem)] text-paper">
                  Every format your channel{" "}
                  <span className="serif-accent font-normal text-paper/75">
                    needs to hold attention.
                  </span>
                </h2>
              </div>
              <span className="font-mono text-xs text-paper/50">
                16:9 YOUTUBE · 9:16 SHORTS · LOGO REVEALS
              </span>
            </div>
          </Reveal>

          <div className="mb-10">
            <NetflixStyleRail />
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {animationStyles.map((style, i) => (
              <Reveal key={style.name} delay={(i % 6) * 35}>
                <Link
                  href="/contact?role=creator"
                  className="telemetry-card flex h-full items-start justify-between gap-4 rounded-xl p-5 transition hover:border-emerald-400/40"
                >
                  <div>
                    <span className="font-mono text-[0.66rem] text-[#6ee7b7]">
                      STYLE {style.index}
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

      {/* SECTION 3 — Free Trial Claim + Interactive FAQ */}
      <section
        id="free-trial"
        className="scroll-mt-24 border-t border-white/[0.08] py-16 md:py-22"
      >
        <div className="shell">
          <div className="telemetry-panel grid gap-8 rounded-2xl p-6 md:grid-cols-12 md:p-10">
            <div className="md:col-span-6">
              <span className="inline-flex items-center gap-2 rounded border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#6ee7b7]">
                $0 TRIAL OFFER
              </span>
              <h2 className="display mt-4 max-w-[15ch] text-[clamp(1.8rem,3.4vw,2.6rem)] text-paper">
                First 2 animations free.{" "}
                <span className="serif-accent font-normal text-[#6ee7b7]">
                  Zero risk.
                </span>
              </h2>
              <div className="mt-4 space-y-2 text-sm text-paper/70">
                <p className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-[#6ee7b7]" />
                  AI + After Effects logo & cutaway motion
                </p>
                <p className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-[#6ee7b7]" />
                  Test retention on your live channel first
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact?role=creator"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6ee7b7] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.06em] text-[#050a08] transition hover:brightness-105"
                >
                  SEND AUDIO FREE &gt;
                </Link>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-paper transition hover:border-emerald-400/40 hover:text-[#6ee7b7]"
                >
                  INFLUENCER MARKETING
                </Link>
              </div>
            </div>

            <div className="md:col-span-6">
              <p className="mb-3 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-paper/45">
                FAQ / WORKFLOW SPECS
              </p>
              <GlassFaqAccordion items={animFaqs} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
