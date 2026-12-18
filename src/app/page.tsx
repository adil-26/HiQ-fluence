import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "@/components/icons";
import { GlassFaqAccordion } from "@/components/framer-ui";
import { Reveal } from "@/components/reveal";
import {
  FigTechnicalCards,
  TabbedTelemetryConsole,
  VeyraActionBar,
} from "@/components/telemetry-showcase";

export const metadata: Metadata = {
  title: "HiQfluence — Influencer Marketing & Creator Animation Studio",
  description:
    "HiQfluence connects US & UK brands with median-view vetted YouTube creators (proven with Toasty Bros & AI Labs) and produces 12 retention animation styles (first 2 free).",
};

const shortFaqs = [
  {
    q: "How fast do brands receive a vetted creator shortlist?",
    a: "48 hours — audited on 12-month median views, 90-day upload consistency, and verified sponsor history.",
  },
  {
    q: "What creators and work can you verify publicly?",
    a: "Our public portfolio highlights work with Toasty Bros and AI Labs, alongside multi-genre US & UK campaigns across tech, travel, and SaaS.",
  },
  {
    q: "How does Creator Animation (First 2 Free) work?",
    a: "Channels pick any of our 12 styles (from 2D Stickman & Logo Motion to 3D Cinematic & Frame-by-Frame) and test 2 cuts free on their own upload.",
  },
];

export default function HomePage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-paper">
      {/* SECTION 1 — Veyra-Style Direct Action Hero + Full Tabbed Telemetry Console */}
      <section className="relative pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#6ee7b7]">
              <span className="size-1.5 rounded-full bg-[#6ee7b7]" />
              US & UK Brands · Toasty Bros & AI Labs
            </div>

            <h1 className="display mx-auto mt-5 max-w-[17ch] text-[clamp(2.25rem,5vw,4.15rem)] leading-[1.02] tracking-[-0.03em] text-paper">
              Sponsor creators who convert.{" "}
              <span className="serif-accent font-normal text-[#6ee7b7]">
                Animate to retain.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[50ch] text-[0.94rem] leading-relaxed text-paper/60 sm:text-[1rem]">
              48-hour YouTube creator shortlists vetted on real median views—plus an
              AI + After Effects animation studio where creators test 2 cuts free.
            </p>

            {/* Interactive Veyra-Style Brand / Creator Selector Bar */}
            <VeyraActionBar />

            {/* Edge-Masked Proof Strip */}
            <div className="edge-fade-mask mx-auto mt-8 flex max-w-2xl items-center justify-center gap-7 overflow-hidden whitespace-nowrap px-6 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/55">
              <span>Toasty Bros</span>
              <span>•</span>
              <span>AI Labs</span>
              <span>•</span>
              <span>Consumer Tech</span>
              <span>•</span>
              <span>Travel Gear</span>
              <span>•</span>
              <span>AI + After Effects</span>
            </div>
          </Reveal>

          {/* Multi-Tab Telemetry & Showcase Console */}
          <TabbedTelemetryConsole initialTab="Overview" />
        </div>
      </section>

      {/* SECTION 2 — Side-by-Side Technical Bento Cards (FIG. 01 & FIG. 02) */}
      <section className="border-t border-white/[0.08] py-16 md:py-22">
        <div className="shell">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
                  ● DUAL AGENCY ENGINE
                </p>
                <h2 className="display mt-2 max-w-[18ch] text-[clamp(1.85rem,3.6vw,2.85rem)] text-paper">
                  Two dedicated workflows.{" "}
                  <span className="serif-accent font-normal text-paper/75">
                    Zero guesswork.
                  </span>
                </h2>
              </div>
              <Link
                href="/creator-animation"
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#6ee7b7] hover:underline"
              >
                EXPLORE CREATOR ANIMATION STUDIO <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </Reveal>

          <FigTechnicalCards />
        </div>
      </section>

      {/* SECTION 3 — Compact Launch Finale + Interactive FAQ Accordion */}
      <section className="border-t border-white/[0.08] py-16 md:py-22">
        <div className="shell">
          <div className="telemetry-panel grid gap-8 rounded-2xl p-6 md:grid-cols-12 md:p-10">
            <div className="md:col-span-6">
              <span className="inline-flex items-center gap-2 rounded border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#6ee7b7]">
                START IN 48 HOURS
              </span>
              <h2 className="display mt-4 max-w-[15ch] text-[clamp(1.8rem,3.4vw,2.6rem)] text-paper">
                Book a 3–5 creator sprint{" "}
                <span className="serif-accent font-normal text-[#6ee7b7]">
                  this week.
                </span>
              </h2>
              <div className="mt-4 space-y-2 text-sm text-paper/70">
                <p className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-[#6ee7b7]" />
                  US & UK channels vetted on real median views
                </p>
                <p className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-[#6ee7b7]" />
                  Creators test 2 custom animations free ($0)
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6ee7b7] px-5 py-2.5 font-mono text-xs font-bold tracking-[0.06em] text-[#050a08] transition hover:brightness-105"
                >
                  GET SHORTLIST &gt;
                </Link>
                <Link
                  href="/creator-animation"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-paper transition hover:border-emerald-400/40 hover:text-[#6ee7b7]"
                >
                  2 FREE ANIMATIONS
                </Link>
              </div>
            </div>

            <div className="md:col-span-6">
              <p className="mb-3 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-paper/45">
                FAQ / QUICK SPECS
              </p>
              <GlassFaqAccordion items={shortFaqs} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
