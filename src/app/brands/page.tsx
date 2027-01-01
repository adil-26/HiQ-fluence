import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services for Brands",
  description:
    "Three ways US & UK brands grow with HiQfluence: 48-hour creator matching across 300+ vetted channels, full campaign execution, and honest ROI tracking.",
};

const threeWays = [
  {
    num: "01",
    title: "Curated Creator Matching",
    body: "We match your product with US & UK YouTubers audiences already trust—never a marketplace dump. Every channel is screened across its last 12 non-Short uploads and 12 months of sponsor proof.",
  },
  {
    num: "02",
    title: "Deal Closing & Sample Shipping",
    body: "Two-line human pitches creators reply to, rate benchmarking per view band, contracts, and door-to-door test kit tracking handled cleanly.",
  },
  {
    num: "03",
    title: "Briefs, UTM QA & Reporting",
    body: "1-page natural briefs, rough-cut accuracy checks, FTC compliance, and clear 7 & 30-day numbers so winners get scaled fast.",
  },
];

const campaigns = [
  {
    badge: "CyberGhost × Toasty Bros",
    title: "BestBuy $350 Laptop... But Can It Game?",
    meta: "Dec 6, 2026 · 139,332 views · 1,791 likes",
    note: "Integrated CyberGhost VPN (84% off + 4 months free) directly into a high-intent PC buyer build test.",
    embedUrl: "https://www.youtube-nocookie.com/embed/27ww5XM10pM?rel=0&modestbranding=1",
  },
  {
    badge: "Toasty Bros Hardware Bench",
    title: "Can this $380 Ryzen 5 Laptop Game?",
    meta: "93,747 channel median · 128,466 views · 1,414 likes",
    note: "Live workbench benchmark format built for electronics, components, peripherals, and software buyers.",
    embedUrl: "https://www.youtube-nocookie.com/embed/491KyMcBLyY?rel=0&modestbranding=1",
  },
  {
    badge: "Desk & Chair Setup Bench",
    title: "Ergonomic Desk Setup Integration",
    meta: "50K–100K US/UK Cohort (~70.7K avg)",
    note: "Representative setup format matched to ergonomic hardware, docking stations, chairs, and SaaS workflows.",
    embedUrl: "https://www.youtube-nocookie.com/embed/7w2e8xTqubk?rel=0&modestbranding=1",
  },
];

export default function BrandsPage() {
  return (
    <>
      <PageHero
        eyebrow="Services for Brands"
        title={
          <>
            Three ways to grow <span className="text-[#e3141c]">with us.</span>
          </>
        }
        intro="Start with a 3–5 creator test sprint or scale across US & UK niches. Quoted per creator roster ($0 monthly retainer + flat sprint fee)."
        aside={
          <div className="w-full rounded-2xl border border-[#0b0b0b]/12 bg-[#f3f1ec] p-5 md:max-w-xs">
            <p className="text-[0.66rem] font-bold uppercase tracking-[0.18em] text-[#e3141c]">
              Payment Milestones
            </p>
            <p className="mt-2 text-sm font-semibold text-[#0b0b0b]">
              50% at creator booking &amp; kit shipment · 50% upon live video upload &amp; tracked link check.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#e3141c] hover:text-[#0b0b0b]"
            >
              <span>Request 48h Shortlist</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        }
      />

      {/* Three Ways */}
      <section className="bg-white py-16 text-[#0b0b0b] md:py-20">
        <div className="shell grid gap-6 md:grid-cols-3">
          {threeWays.map((item) => (
            <div
              key={item.num}
              className="rounded-2xl border border-[#0b0b0b]/12 bg-[#f3f1ec] p-7"
            >
              <span className="flex size-8 items-center justify-center rounded-full bg-[#e3141c] text-xs font-bold text-white">
                {item.num}
              </span>
              <h2 className="mt-5 font-display text-[1.6rem] uppercase tracking-[0.015em] text-[#0b0b0b]">
                {item.title}
              </h2>
              <p className="mt-2.5 text-[0.9rem] leading-relaxed text-[#555555]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Campaigns Worth Viewing */}
      <section id="campaigns" className="scroll-mt-20 border-y border-[#0b0b0b]/12 bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
                <span className="h-[2px] w-6 bg-[#e3141c]" />
                <span>Our Work</span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
                Campaigns worth viewing.
              </h2>
            </div>
            <p className="max-w-[36ch] text-[0.88rem] leading-relaxed text-[#555555]">
              Public YouTube metrics verified directly. Private click, coupon, and sales figures for
              CyberGhost × Toasty Bros &amp; AI Labs are shared under NDA.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {campaigns.map((camp) => (
              <article
                key={camp.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#0b0b0b]/12 bg-white"
              >
                <div className="relative aspect-[16/9] w-full bg-[#0b0b0b]">
                  <iframe
                    src={camp.embedUrl}
                    title={camp.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="inline-block rounded-full bg-[#0b0b0b] px-2.5 py-0.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-white">
                      {camp.badge}
                    </span>
                    <h3 className="mt-3 font-display text-[1.25rem] uppercase tracking-[0.015em] text-[#0b0b0b]">
                      {camp.title}
                    </h3>
                    <p className="mt-1 font-mono text-[0.72rem] font-semibold text-[#e3141c]">
                      {camp.meta}
                    </p>
                    <p className="mt-2.5 text-[0.84rem] leading-relaxed text-[#555555]">
                      {camp.note}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* AI Labs NDA Summary Strip */}
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#0b0b0b]/12 bg-white p-6 md:flex-row md:items-center">
            <div>
              <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#e3141c]">
                AI Labs Case Study · SaaS Walkthroughs
              </span>
              <p className="mt-1 text-[0.95rem] font-semibold text-[#0b0b0b]">
                Screen-led YouTube integrations matched to our US &amp; UK 50K–100K tech cohort (~70.7K avg median across 61 vetted channels; client clicks &amp; trials under NDA).
              </p>
            </div>
            <ul className="flex shrink-0 flex-wrap gap-3 text-xs font-medium text-[#0b0b0b]">
              <li className="flex items-center gap-1.5">
                <Check className="size-3.5 text-[#e3141c]" />
                <span>300+ Roster</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Check className="size-3.5 text-[#e3141c]" />
                <span>US &amp; UK Only</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Brand FAQs */}
      <section className="bg-white py-16 text-[#0b0b0b] md:py-20">
        <div className="shell mx-auto max-w-4xl">
          <h2 className="text-center font-display text-[clamp(2rem,4vw,3.2rem)] uppercase tracking-[0.015em] text-[#0b0b0b]">
            Brand FAQs
          </h2>
          <div className="mt-8 divide-y divide-[#0b0b0b]/12 border-y border-[#0b0b0b]/12">
            {faqs.map((item) => (
              <details key={item.q} className="faq py-5">
                <summary className="flex items-center justify-between gap-4 font-display text-[1.15rem] uppercase tracking-[0.015em] text-[#0b0b0b] hover:text-[#e3141c]">
                  <span>{item.q}</span>
                  <span className="faq-plus flex size-7 shrink-0 items-center justify-center rounded-full border border-[#0b0b0b]/20 text-lg leading-none text-[#e3141c] transition-transform duration-200">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-[#555555]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
