import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { NetflixStyleRail } from "@/components/netflix-motion";
import { Reveal } from "@/components/reveal";
import {
  IPhoneLaunchFilmPlayer,
  ScalableHeroDashboard,
} from "@/components/scalable-ui";

export const metadata: Metadata = {
  title: "Creator Animation Studio — First 2 Animations Free",
  description:
    "Hold viewers past minute three—test your first 2 custom animations free across 12 formats crafted with AI and After Effects.",
};

const threeGuarantees = [
  {
    tag: "01 / Trial Offer",
    title: "First 2 Animations Free ($0)",
    body: "Send a voiceover or timestamp—test two full custom cuts directly inside your next upload before spending anything.",
  },
  {
    tag: "02 / After Your Trial",
    title: "Clear Per-Cut or Batch Pricing",
    body: "Keep scaling only if watch time holds. Simple pricing by style (2D vs 3D vs Frame-by-Frame), pause anytime.",
  },
  {
    tag: "03 / Sponsorship Payouts",
    title: "50% Signing / 15-Day Live Balance",
    body: "When we also book sponsors for your channel, sample gear ships upfront and payouts clear fast—never Net-90.",
  },
];

export default function CreatorAnimationPage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-slate-100">
      {/* SECTION 1 — Creator Hook + Sober Trial & Payout Dashboard */}
      <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200">
              <span className="size-2 rounded-full bg-emerald-400" />
              12 Animation Styles · First 2 Animations Free
            </div>

            <h1 className="display mx-auto mt-6 max-w-[18ch] text-[clamp(2.2rem,5vw,4.1rem)] leading-[1.04] tracking-[-0.03em] text-slate-50">
              Hold viewers past minute three—{" "}
              <span className="serif-accent font-normal text-slate-100">
                test your first 2 animations free.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[54ch] text-base leading-relaxed text-slate-300">
              Static facecam cuts cost watch time. Our AI + After Effects studio
              animates custom scenes timed to your voiceover so you see the retention
              lift live before paying a dollar.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact?role=creator"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3b82f6]"
              >
                Claim Your 2 Free Animations
              </Link>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-white/30"
              >
                ← Back to Influencer Marketing
              </Link>
            </div>
          </Reveal>

          <ScalableHeroDashboard mode="animation" />
        </div>
      </section>

      {/* SECTION 2 — All 12 Formats (Smooth Horizontal Carousel Rail) */}
      <section id="styles" className="scroll-mt-24 border-t border-white/[0.08] py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="display text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] text-slate-50">
                Twelve formats built to{" "}
                <span className="serif-accent font-normal text-slate-200">
                  stop the drop-off.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10">
            <NetflixStyleRail />
          </div>
        </div>
      </section>

      {/* SECTION 3 — Clear Post-Trial & Payout Guarantees + Launch Film */}
      <section
        id="free-trial"
        className="scroll-mt-24 border-t border-white/[0.08] py-16 md:py-24"
      >
        <div className="shell grid items-center gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <IPhoneLaunchFilmPlayer caption="HiQfluence motion pace & UI sample" />
          </Reveal>

          <div className="space-y-6 lg:col-span-8">
            <div className="grid gap-4 md:grid-cols-3">
              {threeGuarantees.map((item, i) => (
                <Reveal key={item.title} delay={i * 50}>
                  <div className="telemetry-card h-full rounded-xl p-5">
                    <span className="text-xs font-semibold text-blue-300">
                      {item.tag}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="telemetry-panel flex flex-col justify-between gap-6 rounded-2xl p-7 sm:flex-row sm:items-center md:p-9">
              <div>
                <h2 className="display text-[clamp(1.65rem,3.2vw,2.45rem)] text-slate-50">
                  Send a script or voiceover—{" "}
                  <span className="serif-accent font-normal text-slate-200">
                    get 2 custom cuts free.
                  </span>
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Zero fake channel claims—test live on your own channel first.
                </p>
              </div>
              <Link
                href="/contact?role=creator"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3b82f6]"
              >
                Claim 2 Free Cuts
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
