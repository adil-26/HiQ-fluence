import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PitchStudioClient } from "@/components/pitch-studio-client";
import { AdminGate } from "@/components/admin-gate";

export const metadata: Metadata = {
  title: "Pitch Studio · Admin",
  description:
    "Private outreach workspace with Fireflies AskFred, 305 creators, 66 brand leads, and sponsor audits.",
  robots: { index: false, follow: false },
};

export default function PitchStudioPage() {
  return (
    <>
      <PageHero
        eyebrow="Private Admin · Outreach Workspace"
        title={
          <>
            Fireflies to{" "}
            <span className="serif-accent text-lime">creator &amp; brand pitch.</span>
          </>
        }
        intro="Private workspace across 120 New Travel creators, 65 Tech Lineup creators, 50 ProtoArc creators, 70 Ceptics creators, 66 brand leads, and 1-year sponsor audits."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              7 Private Workspace Tabs
            </p>
            <p className="mt-2 text-[0.95rem] font-medium text-paper">
              305 Creators · 66 Brand Leads · 37 Audits
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-paper/50">
              Admin-only toolset. Not listed on the public site.
            </p>
          </div>
        }
      />

      <Suspense
        fallback={
          <section className="py-12">
            <div className="shell text-sm text-slate">Checking admin session…</div>
          </section>
        }
      >
        <AdminGate workspaceName="Pitch Studio">
          <section className="py-12 md:py-16">
            <div className="shell">
              <PitchStudioClient />
            </div>
          </section>
        </AdminGate>
      </Suspense>
    </>
  );
}
