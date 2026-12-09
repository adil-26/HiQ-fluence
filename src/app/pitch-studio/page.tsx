import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PitchStudioClient } from "@/components/pitch-studio-client";

export const metadata: Metadata = {
  title: "Pitch Studio",
  description:
    "Connect Fireflies meeting transcripts and generate ready-to-send Ceptics creator pitch emails across all 70 US and Canada travel creators.",
};

export default function PitchStudioPage() {
  return (
    <>
      <PageHero
        eyebrow="Outreach Workspace"
        title={
          <>
            Fireflies to{" "}
            <span className="serif-accent text-lime">creator pitch.</span>
          </>
        }
        intro="Pull meeting summaries from Fireflies, customize your campaign brief, and send tailored 60-second sponsorship pitches across all 70 US & Canada travel creators."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              Loaded workbook
            </p>
            <p className="mt-2 text-[0.95rem] font-medium text-paper">
              70 US &amp; Canada Creators
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-paper/50">
              Pre-populated with your Ceptics hitchhiking, vanlife, sailing, and
              travel-guide pitch templates.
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
