import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { InsightsExplorer } from "@/components/insights-explorer";
import { CtaBand } from "@/components/cta-band";
import { articles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical guidance on influencer marketing strategy, working with YouTube and social media creators, creator partnerships and campaign performance.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={
          <>
            What actually works with{" "}
            <span className="serif-accent text-lime">creators.</span>
          </>
        }
        intro="Short, practical reads for marketers planning their first or next creator campaign. No trend reports, no listicles — just the decisions that tend to matter."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              A note on the writing
            </p>
            <p className="mt-3 text-[0.82rem] leading-relaxed text-paper/60">
              These pieces are written from live campaigns. Client names and
              numbers are removed, but the situations are real.
            </p>
            <p className="mt-4 font-serif text-[0.95rem] italic text-paper/45">
              Updated when we learn something worth changing.
            </p>
          </div>
        }
      />

      <section className="py-16 md:py-24">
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
