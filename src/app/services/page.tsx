import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Our Solutions",
  description:
    "Whether you're a US or UK brand or a YouTube creator, HiQfluence manages vetted creator sprints, outreach logistics, attribution, and creator animation.",
};

const solutions = [
  {
    index: "01",
    title: "Influencer Marketing",
    summary: "Creator sponsorships built around real buyers—never subscriber hype.",
    body: "We match US & UK brands with vetted YouTube creators audited across their last 12 non-Short uploads and 12 months of past sponsor links.",
    points: [
      "48-hour shortlist delivery from our 300+ creator roster",
      "Median view floor checked (never skewed by one lucky viral clip)",
      "3–5 creator starter sprints quoted per roster ($0 retainer)",
    ],
    ctaLabel: "Explore Brands Page",
    ctaHref: "/brands",
  },
  {
    index: "02",
    title: "Outreach, Negotiation & Kits",
    summary: "Two-line human pitches that creators open, quote, and book from.",
    body: "We contact creators directly, benchmark fair market pricing per view band, ship product test kits early, and lock clear deliverable dates in writing.",
    points: [
      "Verified creator inbox & management routing",
      "Door-to-door hardware & sample tracking",
      "50% booking & kit shipment / 50% live upload milestones",
    ],
    ctaLabel: "Start a Sprint",
    ctaHref: "/contact",
  },
  {
    index: "03",
    title: "Briefs, UTM QA & Reporting",
    summary: "Natural mid-rolls, clean compliance, and honest 7 & 30-day numbers.",
    body: "Scripts stay conversational in the creator's own voice while hitting factual claims, FTC disclosures, pinned links, and tracking accuracy.",
    points: [
      "One-page briefs creators actually read",
      "Rough-cut factual check before publishing",
      "Clear keep-or-cut roster notes for scaling round two",
    ],
    ctaLabel: "View Video Proof",
    ctaHref: "/brands#campaigns",
  },
  {
    index: "04",
    title: "Creator Animation Studio",
    summary: "12 animated formats built to hold YouTube viewers past minute three.",
    body: "Separate division helping YouTube channels lift watch time with AI + After Effects cuts timed to voiceover—first 2 custom cuts free ($0 upfront).",
    points: [
      "2D Stickman, Cartoon, Explainer, 3D Cinematic, Horror & Shorts",
      "Delivered in 16:9 & 9:16 masters timed frame-for-frame",
      "Test 2 full cuts free before quoting a paid pack",
    ],
    ctaLabel: "Explore Creator Studio",
    ctaHref: "/creator-animation",
  },
];

const caseHighlights = [
  {
    tag: "PC Hardware & Privacy",
    title: "CyberGhost × Toasty Bros",
    metric: "139,332 views · 1,791 likes",
    detail:
      "Verified Dec 6, 2026 sponsor integration in “BestBuy $350 Laptop... But Can It Game?” (93,747 channel median views; private clicks & sales shared under NDA).",
  },
  {
    tag: "AI & SaaS Cohort",
    title: "AI Labs Screen Walkthroughs",
    metric: "~70.7K cohort avg median",
    detail:
      "Matched live on-screen workflow integrations across US & UK 50K–100K channels (private funnel click & trial conversion totals shared under NDA).",
  },
  {
    tag: "Active Network",
    title: "300+ US & UK Creator Roster",
    metric: "48-Hour Shortlists",
    detail:
      "Audited continuously across desk setups, PC builds, charging hardware, productivity SaaS, and travel tech—zero retainers.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Solutions"
        title={
          <>
            Grow your reach{" "}
            <span className="font-serif text-[0.82em] font-bold italic lowercase text-[#e3141c]">
              with us.
            </span>
          </>
        }
        intro="Whether you’re a brand looking for vetted US & UK buyers or a YouTube creator scaling retention and sponsors, choose one solution or run all four end-to-end."
        sketchSrc="/images/services-sketch.jpg"
        sketchAlt="Pen-and-ink sketch of magnifying glass inspecting creator analytics and shipping parcel"
        aside={
          <div className="flex flex-wrap gap-2">
            <Link
              href="/brands"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0b0b0b]/25 bg-white px-4 py-2 text-xs font-semibold text-[#0b0b0b] transition hover:border-[#e3141c] hover:text-[#e3141c]"
            >
              <span>For US &amp; UK Brands</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
            <Link
              href="/creator-animation"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#0b0b0b]/25 bg-white px-4 py-2 text-xs font-semibold text-[#0b0b0b] transition hover:border-[#e3141c] hover:text-[#e3141c]"
            >
              <span>For Creators (2 Free)</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        }
      />

      {/* 01–04 Solutions Grid */}
      <section className="bg-white py-16 text-[#0b0b0b] md:py-22">
        <div className="shell grid gap-6 md:grid-cols-2">
          {solutions.map((item) => (
            <article
              key={item.index}
              className="flex flex-col justify-between rounded-2xl border border-[#0b0b0b]/12 bg-[#f3f1ec] p-7 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#e3141c] text-sm font-bold text-white">
                    {item.index}
                  </span>
                  <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#555555]">
                    Solution
                  </span>
                </div>
                <h2 className="mt-5 font-display text-[2rem] uppercase leading-[1.02] tracking-[0.015em] text-[#0b0b0b]">
                  {item.title}
                </h2>
                <p className="mt-2 font-medium text-[#0b0b0b]">{item.summary}</p>
                <p className="mt-2.5 text-[0.92rem] leading-relaxed text-[#555555]">
                  {item.body}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#0b0b0b]/10 pt-4">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-[0.86rem] text-[#0b0b0b]">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#e3141c]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <Link
                  href={item.ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e3141c]"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Case Studies Band */}
      <section className="border-t border-[#0b0b0b]/12 bg-white py-16 text-[#0b0b0b] md:py-20">
        <div className="shell">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
              <span className="h-[2px] w-6 bg-[#e3141c]" />
              <span>Verified Proof</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,3.6rem)] uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
              Some case studies.
            </h2>
          </div>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {caseHighlights.map((c) => (
              <div
                key={c.title}
                className="rounded-2xl border border-[#0b0b0b]/12 bg-[#f3f1ec] p-6"
              >
                <span className="text-[0.66rem] font-bold uppercase tracking-[0.16em] text-[#e3141c]">
                  {c.tag}
                </span>
                <h3 className="mt-2 font-display text-[1.45rem] uppercase tracking-[0.015em] text-[#0b0b0b]">
                  {c.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold text-[#0b0b0b]">{c.metric}</p>
                <p className="mt-3 text-[0.86rem] leading-relaxed text-[#555555]">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Zero Retainers"
        title={
          <>
            Need a curated shortlist in <span className="text-[#e3141c]">48 hours?</span>
          </>
        }
        text="Start with a 3–5 creator test sprint quoted per roster ($0 monthly retainer + flat sprint fee) with clean 50/50 booking & kit / live milestones."
        action="Claim 48h Shortlist"
      />
    </>
  );
}
