import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "@/components/icons";
import {
  AnimationStudioShowcase,
  GlassFaqAccordion,
  SpotlightGlassCard,
} from "@/components/framer-ui";
import { Reveal } from "@/components/reveal";
import { animationStyles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Creator Animation Studio — First 2 Animations Free",
  description:
    "Custom 2D Stickman, 3D Cinematic, 3D Horror, Motion Graphics, and Frame-by-Frame YouTube animations. Test your first 2 animations free.",
};

const animFaqs = [
  {
    q: "How do the first 2 free animations work?",
    a: "Send your voiceover or script timestamp, pick from 12 styles, and get 2 custom cuts free with $0 deposit.",
  },
  {
    q: "Which formats do you deliver in?",
    a: "Clean 16:9 YouTube horizontal masters, transparent alpha overlays, or 9:16 vertical Shorts.",
  },
  {
    q: "Why don't you showcase unworked creator logos?",
    a: "We never put our name on channels we didn't animate. Testing 2 cuts free on your own upload is the real proof.",
  },
];

export default function CreatorAnimationPage() {
  return (
    <div className="obsidian-canvas overflow-x-clip text-paper">
      {/* SECTION 1 — Centered Obsidian Hero + Luminous Eclipse + Timeline & iPhone UI */}
      <section className="relative overflow-hidden pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[0.72rem] font-medium text-paper/85">
              <span className="size-1.5 rounded-full bg-lime shadow-[0_0_8px_#c8f53c]" />
              12 Animation Styles · First 2 Animations Free
            </div>

            <h1 className="display mx-auto mt-6 max-w-[16ch] text-[clamp(2.3rem,5.2vw,4.35rem)] leading-[1.02] tracking-[-0.03em] text-paper">
              Keep viewers locked{" "}
              <span className="serif-accent font-normal text-paper/95">
                past minute three.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[46ch] text-[0.94rem] leading-relaxed text-paper/55 sm:text-[1rem]">
              Custom 2D, 3D, and Motion cutaways matched to your voiceover—test your
              first two animations free with zero commitment.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact?role=creator"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#2563eb] to-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.48),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110"
              >
                Claim 2 Free Animations
              </Link>
              <Link
                href="/"
                className="glass-pill inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-paper/80 transition hover:border-lime/40 hover:text-lime"
              >
                ← Influencer Marketing
              </Link>
            </div>
          </Reveal>

          <AnimationStudioShowcase />
        </div>
      </section>

      {/* SECTION 2 — All 12 Styles in Minimal Spotlight Glass Bento */}
      <section id="styles" className="scroll-mt-24 border-t border-white/[0.07] py-16 md:py-22">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-xl text-center">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-lime">
                02 / 12 Animation Styles
              </p>
              <h2 className="display mt-3 text-[clamp(1.85rem,3.8vw,2.9rem)] text-paper">
                Twelve formats.{" "}
                <span className="serif-accent font-normal text-paper/75">
                  Zero upfront risk.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {animationStyles.map((style, i) => (
              <Reveal key={style.name} delay={(i % 6) * 35}>
                <SpotlightGlassCard className="h-full rounded-2xl p-5">
                  <Link
                    href="/contact?role=creator"
                    className="flex h-full items-start justify-between gap-4"
                  >
                    <div>
                      <span className="font-mono text-[0.66rem] text-lime/80">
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
                </SpotlightGlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Free Trial Claim + Interactive FAQ Accordion */}
      <section
        id="free-trial"
        className="scroll-mt-24 border-t border-white/[0.07] py-16 md:py-22"
      >
        <div className="shell">
          <div className="glass-panel grid gap-8 rounded-[1.5rem] p-6 md:grid-cols-12 md:p-10">
            <div className="md:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-lime">
                First 2 Cuts Free
              </span>
              <h2 className="display mt-4 max-w-[15ch] text-[clamp(1.8rem,3.4vw,2.65rem)] text-paper">
                Test live retention{" "}
                <span className="serif-accent font-normal text-lime">
                  before you pay.
                </span>
              </h2>
              <div className="mt-4 space-y-2 text-sm text-paper/70">
                <p className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-lime" />
                  $0 upfront deposit or contract lock-in
                </p>
                <p className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-lime" />
                  Delivered in 16:9 YouTube or 9:16 Shorts
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact?role=creator"
                  className="inline-flex items-center gap-2 rounded-lg bg-lime px-5 py-2.5 text-sm font-bold text-ink transition hover:brightness-95"
                >
                  Send Audio for 2 Free Cuts
                </Link>
                <Link
                  href="/"
                  className="glass-pill inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-paper/85 transition hover:border-lime/45 hover:text-lime"
                >
                  Brand Sponsorships
                </Link>
              </div>
            </div>

            <div className="md:col-span-6">
              <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper/45">
                Quick Answers
              </p>
              <GlassFaqAccordion items={animFaqs} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
