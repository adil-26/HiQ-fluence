import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { BrandSheetsClient } from "@/components/brand-sheets-client";
import { AdminGate } from "@/components/admin-gate";

export const metadata: Metadata = {
  title: "Brand Details · Admin",
  description:
    "Private internal explorer for brand leads, creator outreach lists, and YouTube API sponsor rows.",
  robots: { index: false, follow: false },
};

export default function BrandSheetsPage() {
  return (
    <>
      <PageHero
        eyebrow="Private Admin · Brand Details & Raw API"
        title={
          <>
            Every sheet,{" "}
            <span className="serif-accent text-lime">row by column.</span>
          </>
        }
        intro="Internal workspace for 120 new travel creators across 4 view segments, 65 ranked tech creators, 66 verified brand decision-makers, and 1,022 raw YouTube API detections."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              8 Excel-Mirror Tabs
            </p>
            <p className="mt-2 text-[0.95rem] font-medium text-paper">
              120 New Travel · 65 Tech · 70 Travel · 1,022 API Rows
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-paper/50">
              Admin-only dataset. Hidden from public site visitors and search indexing.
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
        <AdminGate workspaceName="Brand Details">
          <section className="py-10 md:py-14">
            <div className="shell">
              <BrandSheetsClient />
            </div>
          </section>
        </AdminGate>
      </Suspense>
    </>
  );
}
