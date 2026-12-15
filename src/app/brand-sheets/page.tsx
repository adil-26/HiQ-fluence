import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { BrandSheetsClient } from "@/components/brand-sheets-client";

export const metadata: Metadata = {
  title: "Brand Details",
  description:
    "Row-column explorer for all verified brand leads, LinkedIn contacts, niche-filtered creator sheets, and raw 12-month YouTube Data API v3 sponsor detections.",
};

export default function BrandSheetsPage() {
  return (
    <>
      <PageHero
        eyebrow="Brand Details & Raw API Sheets"
        title={
          <>
            Every sheet,{" "}
            <span className="serif-accent text-lime">row by column.</span>
          </>
        }
        intro="Browse every creator and brand lead exactly as structured in your Excel workbooks — filter by niche, priority tier, outreach status, or inspect all 777 raw 12-month YouTube Data API sponsor detections."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              6 Excel-Mirror Tabs
            </p>
            <p className="mt-2 text-[0.95rem] font-medium text-paper">
              66 Brand Leads · 120 Creators · 777 Raw Detections
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-paper/50">
              Filter by individual niche, search by domain or promo code, view
              proof videos, or export any filtered view to CSV.
            </p>
          </div>
        }
      />

      <section className="py-10 md:py-14">
        <div className="shell">
          <BrandSheetsClient />
        </div>
      </section>
    </>
  );
}
