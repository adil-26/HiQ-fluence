import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  ScalableHeroDashboard,
  ScalableSectionTwoBento,
} from "@/components/scalable-ui";

export const metadata: Metadata = {
  title: "HiQfluence — Influencer Marketing & Creator Animation Studio",
  description:
    "Sponsor vetted US & UK creators and automate retention animation in one place—proven with Toasty Bros and AI Labs.",
};

const proofHighlights = [
  {
    tag: "Influencer Marketing",
    title: "Toasty Bros & AI Labs",
    body: "Verified PC hardware and AI software integrations turning long-form views into buyers.",
  },
  {
    tag: "48h Discovery",
    title: "Median-View Vetting",
    body: "Last 12–15 non-Short uploads checked plus verified 12-month sponsor history.",
  },
  {
    tag: "Campaign Ops",
    title: "1-Page Human Briefs",
    body: "Direct outreach, test-kit shipping, rough-cut QA, and clean 7/30-day reporting.",
  },
  {
    tag: "Creator Animation",
    title: "First 2 Animations Free",
    body: "12 2D, 3D, Motion & Frame-by-Frame formats tested live on-channel at $0 deposit.",
  },
  {
    tag: "Logo Motion",
    title: "AI + After Effects",
    body: "AI-accelerated brand & channel logo animation balancing delivery speed and craft.",
  },
  {
    tag: "Low-Risk Entry",
    title: "3–5 Creator Sprints",
    body: "Validate channel conversion first before expanding into quarterly campaigns.",
  },
];

export default function HomePage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-paper">
      {/* SECTION 1 — Scalable-Exact Centered Hero + Orbital Halo + Frosted Dashboard */}
      <section className="relative overflow-hidden pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[0.72rem] font-medium text-paper/85">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              New: Creator Animation Studio (First 2 Free)
            </div>

            <h1 className="display mx-auto mt-5 max-w-[17ch] text-[clamp(2.35rem,5.2vw,4.3rem)] leading-[1.03] tracking-[-0.03em] text-paper">
              Manage creators and{" "}
              <span className="serif-accent font-normal text-paper/95">
                motion in one place.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[46ch] text-[0.94rem] leading-relaxed text-paper/55 sm:text-[1rem]">
              Vet US & UK YouTube channels on real median views, run sponsorships
              end to end, and test custom 2D/3D creator animations free.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#6366f1] to-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(79,70,229,0.5),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110"
              >
                Book Your Demo Call
              </Link>
              <Link
                href="/creator-animation"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-paper/80 transition hover:border-indigo-400/50 hover:text-paper"
              >
                Creator Animation (2 Free)
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            {/* Edge-Faded Proof Bar matching Screenshot 1 */}
            <div className="mt-10 w-full max-w-2xl">
              <p className="text-[0.68rem] text-paper/40">
                Proven across US & UK creator campaigns
              </p>
              <div className="edge-fade-mask mt-3 flex items-center justify-center gap-8 overflow-hidden whitespace-nowrap px-6 text-xs font-semibold tracking-[0.06em] text-paper/75 sm:text-sm">
                <span className="opacity-60">Consumer Tech</span>
                <span>Toasty Bros</span>
                <span>AI Labs</span>
                <span className="opacity-85">Travel Gear</span>
                <span className="opacity-60">SaaS</span>
              </div>
            </div>
          </Reveal>

          <ScalableHeroDashboard mode="brand" />
        </div>
      </section>

      {/* SECTION 2 — Matching Screenshot 2 ("Track the things that matter most to you.") */}
      <section className="border-t border-white/[0.07] py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-medium text-paper/50">Workflow</p>
              <h2 className="display mt-3 text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.06] text-paper">
                Track the creators that{" "}
                <span className="serif-accent font-normal text-paper/90">
                  matter most to you.
                </span>
              </h2>
              <p className="mx-auto mt-3 max-w-[44ch] text-sm leading-relaxed text-paper/55">
                From median-view auditing and sample shipping to AI + After Effects
                channel motion, HiQfluence keeps both engines together.
              </p>
            </div>
          </Reveal>

          <ScalableSectionTwoBento />
        </div>
      </section>

      {/* SECTION 3 — Real-Time Grid + Dual Service Launch Card matching Screenshot 2 */}
      <section className="border-t border-white/[0.07] py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {proofHighlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 45}>
                <div className="telemetry-card flex h-full flex-col justify-between rounded-2xl p-5">
                  <div>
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
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <div className="telemetry-panel mt-10 grid items-center gap-8 rounded-2xl p-7 md:grid-cols-12 md:p-10">
              <div className="md:col-span-6">
                <h2 className="display text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.05] text-paper">
                  See your creator pipeline{" "}
                  <span className="serif-accent font-normal text-paper/90">
                    in real-time.
                  </span>
                </h2>
                <p className="mt-3 max-w-[42ch] text-sm leading-relaxed text-paper/55">
                  Request a 48-hour US & UK brand shortlist or jump into our Creator
                  Animation Studio with your first two cuts free.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#6366f1] to-[#4f46e5] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(79,70,229,0.45)] transition hover:brightness-110"
                  >
                    Book Your Demo
                  </Link>
                  <Link
                    href="/creator-animation"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-paper/85 transition hover:border-indigo-400/50"
                  >
                    Creator Animation Studio
                  </Link>
                </div>
              </div>

              {/* Right Integrations Stack Widget matching bottom-right of Screenshot 2 */}
              <div className="md:col-span-6">
                <div className="telemetry-card rounded-2xl p-5">
                  <p className="text-xs font-medium text-paper/55">Active Services</p>
                  <div className="mt-3 space-y-2.5">
                    <Link
                      href="/contact"
                      className="telemetry-subcard flex items-center justify-between rounded-xl px-4 py-3 transition hover:border-indigo-400/45"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-indigo-500/20 text-xs font-bold text-indigo-300">
                          01
                        </span>
                        <span className="text-xs font-semibold text-paper">
                          Influencer Marketing · 48h Shortlists
                        </span>
                      </div>
                      <span className="text-[0.68rem] text-emerald-300">US & UK</span>
                    </Link>

                    <Link
                      href="/creator-animation"
                      className="telemetry-subcard flex items-center justify-between rounded-xl px-4 py-3 transition hover:border-indigo-400/45"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-cyan-500/20 text-xs font-bold text-cyan-300">
                          02
                        </span>
                        <span className="text-xs font-semibold text-paper">
                          Creator Animation Studio · 12 Formats
                        </span>
                      </div>
                      <span className="text-[0.68rem] text-emerald-300">2 Free</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
