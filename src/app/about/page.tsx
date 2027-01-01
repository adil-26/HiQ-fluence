import type { Metadata } from "next";
import { Check } from "@/components/icons";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { principles } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Most agencies only know one side of the creator deal. HiQfluence works directly with US & UK brands and YouTube creators so every sponsorship performs.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About HiQfluence"
        title={
          <>
            Most agencies know one side.{" "}
            <span className="text-[#e3141c]">We know both.</span>
          </>
        }
        intro="HiQfluence is a US & UK influencer marketing and creator animation agency. We match brands with YouTubers their customers trust, and handle every deal from first email to final tracking readout."
        aside={
          <div className="w-full rounded-2xl border border-[#0b0b0b]/12 bg-[#f3f1ec] p-5 md:max-w-xs">
            <p className="text-[0.66rem] font-bold uppercase tracking-[0.18em] text-[#e3141c]">
              Agency Snapshot
            </p>
            <div className="mt-3 space-y-2 text-sm text-[#0b0b0b]">
              <p><strong className="font-semibold">Roster:</strong> 300+ audited creators</p>
              <p><strong className="font-semibold">Markets:</strong> United States &amp; UK</p>
              <p><strong className="font-semibold">Turnaround:</strong> 48h curated shortlists</p>
            </div>
          </div>
        }
      />

      {/* Strategic Edge */}
      <section className="bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
              <span className="h-[2px] w-6 bg-[#e3141c]" />
              <span>Our Strategic Edge</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.4vw,3.5rem)] uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
              Built for brands. Trusted by creators.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#0b0b0b]/12 bg-white p-7 sm:p-8">
              <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#e3141c]">
                For US &amp; UK Brands
              </span>
              <h3 className="mt-3 font-display text-[1.75rem] uppercase tracking-[0.015em] text-[#0b0b0b]">
                We think like a performance marketer.
              </h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-[#555555]">
                Every shortlist is filtered by the creator’s last 12 non-Short uploads and 12 months
                of sponsor renewals—not subscriber badges. You see creator quotes transparently before
                any contract is signed, with zero monthly retainers.
              </p>
              <ul className="mt-5 space-y-2 text-[0.86rem] text-[#0b0b0b]">
                {[
                  "Proven alongside CyberGhost × Toasty Bros (139,332 views) & AI Labs",
                  "50% booking & kit shipment / 50% live upload milestones",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#e3141c]" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#0b0b0b]/12 bg-white p-7 sm:p-8">
              <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#e3141c]">
                For YouTube Creators
              </span>
              <h3 className="mt-3 font-display text-[1.75rem] uppercase tracking-[0.015em] text-[#0b0b0b]">
                We understand what holds audience trust.
              </h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-[#555555]">
                Creators ignore robotic corporate scripts. We keep talking points natural, pay
                reliably on schedule, and support channel retention directly through our 12-format
                animation studio (first 2 cuts free).
              </p>
              <ul className="mt-5 space-y-2 text-[0.86rem] text-[#0b0b0b]">
                {[
                  "Non-exclusive sponsorships across US & UK brands",
                  "First 2 retention animation cuts completely free ($0)",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#e3141c]" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why HiQfluence (6 Principles) */}
      <section className="bg-white py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <h2 className="font-display text-[clamp(2.1rem,4.4vw,3.4rem)] uppercase tracking-[0.015em] text-[#0b0b0b]">
            Why HiQfluence
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-[#0b0b0b]/12 bg-[#f3f1ec] p-6"
              >
                <h3 className="font-display text-[1.35rem] uppercase tracking-[0.015em] text-[#0b0b0b]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-[#555555]">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
