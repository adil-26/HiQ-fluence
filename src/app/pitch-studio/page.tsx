import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PitchStudioClient } from "@/components/pitch-studio-client";

export const metadata: Metadata = {
  title: "Pitch Studio",
  description:
    "Multi-tab outreach workspace with Fireflies transcripts, 50 ProtoArc creators, 70 Ceptics creators, 66 verified brand leads with LinkedIn contacts, and 1-year YouTube API sponsor audits.",
};

export default function PitchStudioPage() {
  return (
    <>
      <PageHero
        eyebrow="Outreach Workspace"
        title={
          <>
            Fireflies to{" "}
            <span className="serif-accent text-lime">creator &amp; brand pitch.</span>
          </>
        }
        intro="Switch tabs across ProtoArc (50 creators), Ceptics (70 travel creators), 66 verified brand leads with LinkedIn decision-makers, and 1-year YouTube Data API sponsor audits."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              5 Live Workspace Tabs
            </p>
            <p className="mt-2 text-[0.95rem] font-medium text-paper">
              120 Creators · 66 Brand Leads · 37 Audits
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-paper/50">
              Includes ScatterVolt, Toasty Bros, Fluxphy, TechSource, Linus Tech
              Tips, and ProtoArc 1-year sponsor contacts.
            </p>
          </div>
        }
      />

      <section className="py-12 md:py-16">
        <div className="shell">
          <PitchStudioClient />
        </div>
      </section>
    </>
  );
}
