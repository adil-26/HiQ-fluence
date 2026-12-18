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
        intro="Browse every creator and brand lead in Row × Column Excel tables — ranked top-to-bottom for 50K–100K consistent views and uploaders, with a dedicated Travel Niche tab, Instagram handles, follow-ups, and 777 raw YouTube API detections."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              8 Excel-Mirror Tabs
            </p>
            <p className="mt-2 text-[0.95rem] font-medium text-paper">
              120 New Travel · 65 Tech · 70 Travel · 66 Brands
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-paper/50">
              Includes 30 new travel creators per view tier (50K–100K to 500K+),
              IG handles, Harry Dry pitches, and 777 raw YouTube API rows.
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
