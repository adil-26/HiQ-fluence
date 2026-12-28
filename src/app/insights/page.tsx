import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { InsightsExplorer } from "@/components/insights-explorer";
import { PageHero } from "@/components/page-hero";
import { articles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical notes on creator marketing, vetting, briefs and measurement — written from real campaign work.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Notes from the{" "}
            <span className="serif-accent text-lime">work.</span>
          </>
        }
        intro="Short, practical reads for marketers planning a creator campaign. No trend reports, no filler — just the decisions that tend to matter."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.04] p-5 backdrop-blur-sm md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/40">
              How we write these
            </p>
            <p className="mt-3 text-[0.82rem] leading-relaxed text-paper/60">
              These come from live campaigns and real negotiations. Names and numbers are removed, but the lessons are not.
            </p>
          </div>
        }
      />

      <section className="bg-paper py-14 md:py-20">
        <div className="shell">
          <InsightsExplorer articles={articles} />
        </div>
      </section>

      <CtaBand
        title={
          <>
            Reading is useful.{" "}
            <span className="serif-accent">A shortlist is better.</span>
          </>
        }
        text="Tell us who you need to reach. We’ll come back with creators worth a conversation, not a directory export."
      />
    </>
  );
}
