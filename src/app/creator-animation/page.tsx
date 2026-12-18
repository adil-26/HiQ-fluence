import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import {
  NetflixIntroOverlay,
  NetflixStyleRail,
} from "@/components/netflix-motion";
import { Reveal } from "@/components/reveal";
import { ScalableHeroDashboard } from "@/components/scalable-ui";

export const metadata: Metadata = {
  title: "Creator Animation Studio — AI + After Effects (First 2 Free)",
  description:
    "AI-accelerated brand logo animation and 12 YouTube retention formats crafted with AI and After Effects. First 2 animations free.",
};

const studioGuarantees = [
  {
    tag: "Trial Offer",
    title: "First 2 Animations Free",
    body: "Zero upfront deposit. Test two cuts directly inside your live upload first.",
  },
  {
    tag: "Motion Pipeline",
    title: "AI + After Effects Craft",
    body: "Balancing speed and quality—built cleanly for 16:9 YouTube and 9:16 Shorts.",
  },
  {
    tag: "Honest Proof",
    title: "Zero Fake Channel Claims",
    body: "We only show real HiQfluence brand motion so your own retention graph is the proof.",
  },
];

export default function CreatorAnimationPage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-paper">
      <NetflixIntroOverlay />

      {/* SECTION 1 — Centered Scalable Hero + Creator Animation Dashboard */}
      <section className="relative overflow-hidden pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[0.72rem] font-medium text-paper/85">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              12 Animation Styles · First 2 Free
            </div>

            <h1 className="display mx-auto mt-5 max-w-[17ch] text-[clamp(2.35rem,5.2vw,4.3rem)] leading-[1.03] tracking-[-0.03em] text-paper">
              Keep viewers locked{" "}
              <span className="serif-accent font-normal text-paper/95">
                past minute three.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[48ch] text-[0.94rem] leading-relaxed text-paper/55 sm:text-[1rem]">
              AI-accelerated brand & channel animations built with AI and After
              Effects—balancing speed and quality with zero upfront risk.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact?role=creator"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#6366f1] to-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(79,70,229,0.5),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110"
              >
                Claim 2 Free Animations
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-paper/80 transition hover:border-indigo-400/50 hover:text-paper"
              >
                ← Influencer Marketing
              </Link>
            </div>
          </Reveal>

          <ScalableHeroDashboard mode="animation" />
        </div>
      </section>

      {/* SECTION 2 — Netflix-Style 12 Formats Rail + AI-Accelerated Logo Card */}
      <section id="styles" className="scroll-mt-24 border-t border-white/[0.07] py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-medium text-paper/50">Production Styles</p>
              <h2 className="display mt-3 text-[clamp(2rem,4.2vw,3.15rem)] leading-[1.06] text-paper">
                Twelve formats, crafted to{" "}
                <span className="serif-accent font-normal text-paper/90">
                  hold every viewer.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10">
            <NetflixStyleRail />
          </div>
        </div>
      </section>

      {/* SECTION 3 — Guarantees Grid + Trial CTA */}
      <section
        id="free-trial"
        className="scroll-mt-24 border-t border-white/[0.07] py-16 md:py-24"
      >
        <div className="shell">
          <div className="grid gap-4 md:grid-cols-3">
            {studioGuarantees.map((item, i) => (
              <Reveal key={item.title} delay={i * 55}>
                <div className="telemetry-card h-full rounded-2xl p-6">
                  <span className="text-[0.68rem] font-medium text-indigo-300">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 text-base font-semibold text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-paper/55">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="telemetry-panel mt-10 flex flex-col justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center md:p-10">
            <div>
              <h2 className="display text-[clamp(1.75rem,3.4vw,2.6rem)] text-paper">
                Send audio for your{" "}
                <span className="serif-accent font-normal text-paper/90">
                  2 free animations.
                </span>
              </h2>
              <p className="mt-2 text-sm text-paper/55">
                Pick any format from our 12 styles—delivered ready for your timeline.
              </p>
            </div>
            <Link
              href="/contact?role=creator"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-b from-[#6366f1] to-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(79,70,229,0.45)] transition hover:brightness-110"
            >
              Claim 2 Free Cuts
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
