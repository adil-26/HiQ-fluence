import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "@/components/icons";
import {
  BrandTelemetryShowcase,
  GlassFaqAccordion,
  SpotlightGlassCard,
} from "@/components/framer-ui";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "HiQfluence — Influencer Marketing for US & UK Brands",
  description:
    "HiQfluence connects US & UK brands with median-view vetted YouTube creators across tech, travel, and SaaS — proven with Toasty Bros and AI Labs.",
};

const brandPillars = [
  {
    index: "01",
    title: "Median-View Vetting",
    body: "Last 12–15 non-Short uploads audited plus 12-month sponsor proof. Never subscriber vanity.",
    badge: "48h SLA",
  },
  {
    index: "02",
    title: "Human Pitches & Briefs",
    body: "Two-line outreach, sample gear shipping, one-page briefs, and rough-cut QA.",
    badge: "US & UK",
  },
  {
    index: "03",
    title: "Sprint-First Scaling",
    body: "Test 3–5 creators first with plain 7/30-day numbers. Zero bloated agency retainers.",
    badge: "3–5 Channels",
  },
];

const shortFaqs = [
  {
    q: "How fast do we see a creator shortlist?",
    a: "48 hours with 12-month median views, verified business emails, and past sponsor proof.",
  },
  {
    q: "Do you work with bigger channels and mid-tier creators?",
    a: "Yes — from proven builders like Toasty Bros and AI Labs partners to consistent 50K–100K channels.",
  },
  {
    q: "Can we test before signing a long retainer?",
    a: "Start with a 3–5 creator Sprint Test and expand only after tracking links convert.",
  },
];

export default function HomePage() {
  return (
    <div className="obsidian-canvas overflow-x-clip text-paper">
      {/* SECTION 1 — Scalable-Style Centered Obsidian Hero + Luminous Eclipse + Glass & iPhone UI */}
      <section className="relative overflow-hidden pb-20 pt-10 md:pb-28 md:pt-14">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[0.72rem] font-medium text-paper/85">
              <span className="size-1.5 rounded-full bg-lime shadow-[0_0_8px_#c8f53c]" />
              Proven with Toasty Bros & AI Labs
            </div>

            <h1 className="display mx-auto mt-6 max-w-[16ch] text-[clamp(2.3rem,5.2vw,4.35rem)] leading-[1.02] tracking-[-0.03em] text-paper">
              Sponsor creators who{" "}
              <span className="serif-accent font-normal text-paper/95">
                move real buyers.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[46ch] text-[0.94rem] leading-relaxed text-paper/55 sm:text-[1rem]">
              We audit US & UK channels on 12-month median views and deliver vetted
              shortlists, briefs, and tracking inside 48 hours.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-[#2563eb] to-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.48),inset_0_1px_0_rgba(255,255,255,0.28)] transition hover:brightness-110"
              >
                Get a 48h Shortlist
              </Link>
              <Link
                href="/creator-animation"
                className="glass-pill inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-paper/80 transition hover:border-lime/40 hover:text-lime"
              >
                Creator Animation (2 Free)
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            {/* Edge-Faded Vector Proof Ribbon matching reference screenshot */}
            <div className="mt-10 w-full max-w-2xl">
              <p className="text-[0.68rem] text-paper/40">
                Proven across US & UK creator verticals
              </p>
              <div className="edge-fade-mask mt-3 flex items-center justify-center gap-6 overflow-hidden whitespace-nowrap px-6 text-xs font-semibold tracking-[0.06em] text-paper/75 sm:gap-9 sm:text-sm">
                <span className="inline-flex items-center gap-1.5 opacity-60">
                  <svg className="size-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M8 1L14 5V11L8 15L2 11V5L8 1Z" />
                  </svg>
                  Tech
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg className="size-3.5 text-lime" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <rect x="2" y="2" width="12" height="12" rx="3" />
                  </svg>
                  Toasty Bros
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg className="size-3.5 text-sky-400" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <circle cx="8" cy="8" r="6" />
                  </svg>
                  AI Labs
                </span>
                <span className="inline-flex items-center gap-1.5 opacity-80">
                  <svg className="size-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <polygon points="8,1 15,14 1,14" />
                  </svg>
                  Travel Gear
                </span>
                <span className="inline-flex items-center gap-1.5 opacity-60">
                  <svg className="size-3.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M2 8L8 2L14 8L8 14Z" />
                  </svg>
                  SaaS
                </span>
              </div>
            </div>
          </Reveal>

          <BrandTelemetryShowcase />
        </div>
      </section>

      {/* SECTION 2 — 3-Card Cursor Spotlight Glass Execution Bento */}
      <section className="border-t border-white/[0.07] py-16 md:py-22">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-xl text-center">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-lime">
                01 / Influencer Marketing
              </p>
              <h2 className="display mt-3 text-[clamp(1.85rem,3.8vw,2.9rem)] text-paper">
                Built for ROI,{" "}
                <span className="serif-accent font-normal text-paper/75">
                  not vanity metrics.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {brandPillars.map((item, i) => (
              <Reveal key={item.index} delay={i * 70}>
                <SpotlightGlassCard className="flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-paper/45">
                        {item.index}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[0.65rem] font-medium text-lime">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-paper">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-paper/60">
                      {item.body}
                    </p>
                  </div>
                </SpotlightGlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Interactive Accordion + Brand Sprint CTA & Creator Animation Switch */}
      <section className="border-t border-white/[0.07] py-16 md:py-22">
        <div className="shell">
          <div className="glass-panel grid gap-8 rounded-[1.5rem] p-6 md:grid-cols-12 md:p-10">
            <div className="md:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-lime">
                Ready Within 48 Hours
              </span>
              <h2 className="display mt-4 max-w-[15ch] text-[clamp(1.8rem,3.4vw,2.65rem)] text-paper">
                Start with a{" "}
                <span className="serif-accent font-normal text-lime">
                  3–5 creator test.
                </span>
              </h2>
              <div className="mt-4 space-y-2 text-sm text-paper/70">
                <p className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-lime" />
                  Vetted US & UK channels + sponsor proof
                </p>
                <p className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-lime" />
                  Zero agency retainers
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-lime px-5 py-2.5 text-sm font-bold text-ink transition hover:brightness-95"
                >
                  Get Your Shortlist
                </Link>
                <Link
                  href="/creator-animation"
                  className="glass-pill inline-flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-paper/85 transition hover:border-lime/45 hover:text-lime"
                >
                  Creator Animation Studio
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>

            <div className="md:col-span-6">
              <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-paper/45">
                Quick Answers
              </p>
              <GlassFaqAccordion items={shortFaqs} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
