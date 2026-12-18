import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { InsightsExplorer } from "@/components/insights-explorer";
import { PageHero } from "@/components/page-hero";
import { articles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Field notes from live creator campaigns, YouTube channel vetting, and retention animation timelines.",
};

export default function InsightsPage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-paper">
      <PageHero
        eyebrow="FIELD NOTES"
        title={
          <>
            Notes from real{" "}
            <span className="serif-accent font-normal text-[#6ee7b7]">
              creator deals.
            </span>
          </>
        }
        intro="Short notes written from real campaigns, creator negotiations, and channel audits — no recycled marketing theory."
        aside={
          <div className="telemetry-card w-full rounded-xl p-5 md:max-w-xs">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#6ee7b7]">
              WRITTEN FROM LIVE LOGS
            </p>
            <p className="mt-3 text-xs leading-relaxed text-paper/65">
              Every article comes directly from PC hardware builds like Toasty Bros,
              AI workflow deals, and creator animation timelines.
            </p>
          </div>
        }
      />

      <section className="py-14 md:py-20">
        <div className="shell">
          <InsightsExplorer articles={articles} />
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
