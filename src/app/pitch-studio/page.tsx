import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PitchStudioClient } from "@/components/pitch-studio-client";

export const metadata: Metadata = {
  title: "Pitch Studio",
  description:
    "Multi-tab outreach workspace with Fireflies AskFred, 120 new travel creators (4 view segments), 65 ranked tech creators (ProtoArc & Chillblast), 70 Ceptics creators, and 66 verified brand leads.",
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
        intro="Switch tabs across 120 New Travel creators (30 per view tier from 50K–100K to 500K+), 65 Tech Lineup creators, 50 ProtoArc creators, 70 Ceptics creators, 66 brand leads, and 1-year sponsor audits."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              7 Live Workspace Tabs
            </p>
            <p className="mt-2 text-[0.95rem] font-medium text-paper">
              305 Creators · 66 Brand Leads · 37 Audits
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-paper/50">
              Includes Harry Dry 2-line outreach, Fireflies AskFred follow-ups,
              6 travel sub-categories, and Chillblast UK + ProtoArc USA pitches.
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
