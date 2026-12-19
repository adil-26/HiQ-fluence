import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  IPhoneLaunchFilmPlayer,
  ScalableHeroDashboard,
} from "@/components/scalable-ui";

export const metadata: Metadata = {
  title: "HiQfluence — YouTube Sponsorships for US & UK Brands",
  description:
    "YouTube sponsorships that actually bring you buyers. Hand-vetted US & UK creators, transparent 50/50 milestone payouts, proven with Toasty Bros and AI Labs.",
};

const workingSteps = [
  {
    index: "01",
    title: "48h Shortlist & Exact Rates",
    body: "Real 12-month median views, past sponsors, and agreed creator pricing up front.",
  },
  {
    index: "02",
    title: "50% Booking & Kit Shipping",
    body: "Test units ship early. One-page natural briefs and rough-cut checks before filming.",
  },
  {
    index: "03",
    title: "Live Video & 50% Balance",
    body: "UTM link + disclosure QA, 7/30-day reporting, and remaining 50% settled within 15 days.",
  },
];

const sixProofTiles = [
  {
    tag: "PC Hardware & Builds",
    title: "Toasty Bros",
    body: "Hardware integrations that hold real buyer attention—never skimmed ad reads.",
  },
  {
    tag: "AI & Software",
    title: "AI Labs",
    body: "Screen-led creator walkthroughs driving real product trials and signups.",
  },
  {
    tag: "Clear Billing & Payouts",
    title: "All-In Sprint or Fee + Rate",
    body: "One clean invoice covering creator fees + management, paid on 50/50 live milestones.",
  },
  {
    tag: "Low-Risk Entry",
    title: "3–5 Creator Sprint",
    body: "Validate conversions small first (zero retainers) before scaling quarterly spend.",
  },
  {
    tag: "Two-Sided Advantage",
    title: "Animation Builds Trust",
    body: "Because we also produce retention animation for YouTubers, channels answer our inbox faster.",
  },
  {
    tag: "Direct Founder Desk",
    title: "Adil Imteyaz & Areeb Faridy",
    body: "Handled directly by Adil & Areeb—never handed off to junior account coordinators.",
  },
];

export default function HomePage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-slate-100">
      {/* SECTION 1 — Above the Fold (3-Second Answer + Sober Informative Proof Window) */}
      <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200">
              <span className="size-2 rounded-full bg-emerald-400" />
              Proven with Toasty Bros & AI Labs · US & UK Brands
            </div>

            <h1 className="display mx-auto mt-6 max-w-[18ch] text-[clamp(2.2rem,5vw,4.1rem)] leading-[1.04] tracking-[-0.03em] text-slate-50">
              YouTube sponsorships that actually{" "}
              <span className="serif-accent font-normal text-slate-100">
                bring you buyers.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[54ch] text-base leading-relaxed text-slate-300">
              Subscriber counts lie. We hand-vet US & UK creators on real recent views,
              write two-line pitches they reply to, and manage every deal from brief to
              verified payout.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3b82f6]"
              >
                Get Your 48h Shortlist
              </Link>
              <Link
                href="/creator-animation"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-white/30"
              >
                For YouTubers: Claim 2 Free Animations
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <p className="mt-3 text-xs text-slate-300">
              Start with a 3–5 creator sprint. Zero retainers. 50/50 milestone payouts.
            </p>
          </Reveal>

          <ScalableHeroDashboard mode="brand" />
        </div>
      </section>

      {/* SECTION 2 — Working, Payouts & Launch Film Showcase */}
      <section
        id="how-it-works"
        className="scroll-mt-24 border-t border-white/[0.08] py-16 md:py-24"
      >
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-300">
                How We Work & Payout Structure
              </p>
              <h2 className="display mt-3 text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] text-slate-50">
                Built by people who close creator deals{" "}
                <span className="serif-accent font-normal text-slate-200">
                  every single day.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
            {/* Real Launch Film inside Sleek iPhone Frame */}
            <Reveal delay={40} className="lg:col-span-4">
              <IPhoneLaunchFilmPlayer caption="38-second HiQfluence brand & creator overview" />
            </Reveal>

            {/* Sober, Informative Working + Commercial Payout Cards */}
            <div className="space-y-5 lg:col-span-8">
              <Reveal delay={80}>
                <div className="telemetry-card rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-300">
                      Why Brands Switch to HiQfluence
                    </p>
                    <span className="text-xs text-emerald-300">No Secret Markups</span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold text-slate-50">
                    No vanity metrics. No robotic scripts. Clear creator payouts.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Most agencies sort spreadsheets by subscriber badges, force stiff
                    corporate copy, and lock you into monthly retainers. We pick
                    consistent US & UK uploaders buyers actually trust, ship samples
                    early, and settle deals cleanly on verified milestones—so every dollar
                    stays visible.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="telemetry-card rounded-2xl p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-300">
                    Working & Payout Schedule (3 Simple Milestones)
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {workingSteps.map((step) => (
                      <div key={step.index} className="telemetry-subcard rounded-xl p-4">
                        <span className="font-mono text-xs font-semibold text-emerald-300">
                          {step.index}
                        </span>
                        <h4 className="mt-2 text-sm font-semibold text-slate-50">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {step.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Social Proof, Founder Desk & Dual Switch CTA */}
      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sixProofTiles.map((item, i) => (
              <Reveal key={item.title} delay={i * 40}>
                <div className="telemetry-card flex h-full flex-col justify-between rounded-xl p-5 sm:p-6">
                  <div>
                    <span className="text-xs font-medium text-blue-300">
                      {item.tag}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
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
                <h2 className="display text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.06] text-slate-50">
                  Need vetted creators{" "}
                  <span className="serif-accent font-normal text-slate-200">
                    for this month’s launch?
                  </span>
                </h2>
                <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-slate-300">
                  Share your product link and rough sprint budget—get a hand-checked
                  US & UK shortlist with creator rates inside 48 hours.
                </p>
                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3b82f6]"
                  >
                    Get Your 48h Shortlist
                  </Link>
                </div>
              </div>

              <div className="md:col-span-6">
                <div className="telemetry-card rounded-xl p-5">
                  <p className="text-xs font-medium text-slate-300">
                    Two Dedicated HiQfluence Services
                  </p>
                  <div className="mt-3 space-y-2.5">
                    <Link
                      href="/contact"
                      className="telemetry-subcard flex items-center justify-between rounded-lg px-4 py-3 transition hover:border-white/25"
                    >
                      <span className="text-sm font-semibold text-slate-50">
                        01 Influencer Marketing · 48h Shortlists
                      </span>
                      <span className="text-xs font-medium text-emerald-300">
                        For Brands
                      </span>
                    </Link>

                    <Link
                      href="/creator-animation"
                      className="telemetry-subcard flex items-center justify-between rounded-lg px-4 py-3 transition hover:border-white/25"
                    >
                      <span className="text-sm font-semibold text-slate-50">
                        02 Creator Animation · First 2 Free
                      </span>
                      <ArrowRight className="size-4 text-emerald-300" />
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
