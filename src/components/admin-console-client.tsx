"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BrandSheetsClient } from "@/components/brand-sheets-client";
import { PitchStudioClient } from "@/components/pitch-studio-client";
import { ArrowUpRight } from "@/components/icons";
import { newTravelCreatorsData } from "@/lib/new-travel-data";
import { techLineupData } from "@/lib/tech-lineup-data";
import { protoarcCreatorsData } from "@/lib/protoarc-data";
import { creatorsData } from "@/lib/creators-data";
import { techBrandLeadsData, travelBrandLeadsData } from "@/lib/brand-leads-data";
import { rawApiEvidenceData } from "@/lib/raw-api-evidence";

type AdminSection = "overview" | "pitch-studio" | "brand-sheets";

export function AdminConsoleClient() {
  const router = useRouter();
  const [section, setSection] = useState<AdminSection>("overview");
  const [signingOut, setSigningOut] = useState(false);
  const [firefliesReady, setFirefliesReady] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/fireflies")
      .then((r) => r.json())
      .then((d: { configured?: boolean }) => setFirefliesReady(Boolean(d.configured)))
      .catch(() => setFirefliesReady(false));
  }, []);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  const totalCreators =
    newTravelCreatorsData.length +
    techLineupData.length +
    protoarcCreatorsData.length +
    creatorsData.length;
  const totalBrands = techBrandLeadsData.length + travelBrandLeadsData.length;

  const datasets = [
    {
      name: "New Travel · 4 View Tiers",
      rows: newTravelCreatorsData.length,
      breakdown: "30× 50K-100K · 30× 100K-250K · 30× 250K-500K · 30× 500K+",
      emails: newTravelCreatorsData.filter((c) => c.contact.includes("@")).length,
      actionLabel: "Open in Sheets",
      target: "brand-sheets" as AdminSection,
    },
    {
      name: "Tech Lineup · ProtoArc USA + Chillblast UK",
      rows: techLineupData.length,
      breakdown: "50 ProtoArc (USA) + 15 Chillblast (UK) · 50K–100K ranked",
      emails: techLineupData.filter((c) => c.contact.includes("@")).length,
      actionLabel: "Write Follow-Ups",
      target: "pitch-studio" as AdminSection,
    },
    {
      name: "ProtoArc · 50 Creators",
      rows: protoarcCreatorsData.length,
      breakdown: "USA desk setup, ergonomic chairs & WFH creators",
      emails: protoarcCreatorsData.filter((c) => c.contact.includes("@")).length,
      actionLabel: "Open Composer",
      target: "pitch-studio" as AdminSection,
    },
    {
      name: "Ceptics · 70 Travel Creators",
      rows: creatorsData.length,
      breakdown: "USA & Canada hitchhiking, vanlife, sailing & travel vlogs",
      emails: creatorsData.filter((c) => c.contact.includes("@")).length,
      actionLabel: "Open Composer",
      target: "pitch-studio" as AdminSection,
    },
    {
      name: "Tech & Travel Brand Leads",
      rows: totalBrands,
      breakdown: `${techBrandLeadsData.length} Tech/Desk + ${travelBrandLeadsData.length} Travel with LinkedIn contacts`,
      emails: [...techBrandLeadsData, ...travelBrandLeadsData].filter((b) =>
        b.contact.includes("@"),
      ).length,
      actionLabel: "Open Brand Table",
      target: "brand-sheets" as AdminSection,
    },
    {
      name: "Raw YouTube Data API Sponsor Logs",
      rows: rawApiEvidenceData.length,
      breakdown: "245 New Travel + 777 Prior 12-month sponsor proofs",
      emails: rawApiEvidenceData.length,
      actionLabel: "Inspect Raw Rows",
      target: "brand-sheets" as AdminSection,
    },
  ];

  const navItems: Array<{ id: AdminSection; label: string; count: string }> = [
    { id: "overview", label: "Dashboard Overview", count: "Home" },
    { id: "pitch-studio", label: "Pitch Studio & AskFred", count: "7 tabs" },
    { id: "brand-sheets", label: "Data Tables & Raw API", count: "8 tabs" },
  ];

  return (
    <div className="min-h-screen bg-paper-2/40 lg:flex">
      {/* Left Admin Sidebar */}
      <aside className="flex shrink-0 flex-col justify-between bg-ink p-5 text-paper lg:sticky lg:top-0 lg:h-screen lg:w-72">
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="font-display text-lg font-semibold tracking-tight text-paper">
                HiQfluence <span className="text-lime">Admin</span>
              </p>
              <p className="text-[0.65rem] uppercase tracking-[0.16em] text-paper/45">
                Internal Agency Console
              </p>
            </div>
            <span className="rounded bg-lime px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-ink">
              Private
            </span>
          </div>

          <nav aria-label="Admin sections" className="mt-6 space-y-1.5">
            {navItems.map((item) => {
              const active = section === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSection(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                    active
                      ? "bg-lime text-ink"
                      : "text-paper/75 hover:bg-white/10 hover:text-paper"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[0.62rem] ${
                      active ? "bg-ink/15 text-ink" : "bg-white/10 text-paper/65"
                    }`}
                  >
                    {item.count}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="px-1 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-paper/40">
              System Status
            </p>
            <div className="mt-3 space-y-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-paper/65">Admin Session</span>
                <span className="inline-flex items-center gap-1.5 text-lime">
                  <span className="size-1.5 rounded-full bg-lime" /> Active
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-paper/65">Fireflies AskFred</span>
                <span
                  className={`inline-flex items-center gap-1.5 ${
                    firefliesReady ? "text-lime" : "text-signal"
                  }`}
                >
                  <span
                    className={`size-1.5 rounded-full ${
                      firefliesReady ? "bg-lime" : "bg-signal"
                    }`}
                  />
                  {firefliesReady === null
                    ? "Checking"
                    : firefliesReady
                      ? "Connected"
                      : "Session Key"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-paper/65">Public Sitemap</span>
                <span className="text-paper/80">Hidden</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2 border-t border-white/10 pt-4">
          <Link
            href="/"
            className="flex w-full items-center justify-between rounded-xl border border-white/15 px-3.5 py-2 text-xs text-paper/75 transition-colors hover:bg-white/10 hover:text-paper"
          >
            <span>View Public Website</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="w-full rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-paper transition-colors hover:bg-signal hover:text-ink"
          >
            {signingOut ? "Signing out…" : "Sign Out"}
          </button>
        </div>
      </aside>

      {/* Main Workspace Area */}
      <div className="flex-1">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 bg-paper/95 px-6 py-4 backdrop-blur">
          <div>
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-slate">
              Admin Console /{" "}
              {section === "overview"
                ? "Overview"
                : section === "pitch-studio"
                  ? "Pitch Studio"
                  : "Brand Details & Sheets"}
            </p>
            <h1 className="display mt-0.5 text-xl text-ink">
              {section === "overview"
                ? "Creator & Sponsor Operations"
                : section === "pitch-studio"
                  ? "Pitch Studio · Harry Dry + Fireflies AskFred"
                  : "Master Sheets · Row × Column & Raw YouTube API"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-ink/15 bg-paper-2/60 px-3 py-1 text-xs font-medium text-ink">
              {totalCreators} Creators
            </span>
            <span className="rounded-full border border-ink/15 bg-paper-2/60 px-3 py-1 text-xs font-medium text-ink">
              {totalBrands} Brands
            </span>
            <span className="rounded-full bg-lime px-3 py-1 text-xs font-semibold text-ink">
              {rawApiEvidenceData.length} API Logs
            </span>
          </div>
        </header>

        <main className="p-6 md:p-8">
          {section === "overview" ? (
            <div className="space-y-8">
              {/* KPI Row */}
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-ink/15 bg-paper p-5">
                  <p className="eyebrow text-slate">Indexed Creators</p>
                  <p className="display mt-2 text-4xl text-ink">{totalCreators}</p>
                  <p className="mt-1.5 text-xs text-slate">
                    120 New Travel · 65 Tech Lineup · 70 Travel · 50 ProtoArc
                  </p>
                </div>
                <div className="rounded-2xl border border-ink/15 bg-paper p-5">
                  <p className="eyebrow text-slate">Brand Decision-Makers</p>
                  <p className="display mt-2 text-4xl text-ink">{totalBrands}</p>
                  <p className="mt-1.5 text-xs text-slate">
                    48 Tech/Desk brands + 18 Travel brands with LinkedIn links
                  </p>
                </div>
                <div className="rounded-2xl border border-ink/15 bg-paper p-5">
                  <p className="eyebrow text-slate">1-Yr Sponsor Detections</p>
                  <p className="display mt-2 text-4xl text-ink">
                    {rawApiEvidenceData.length}
                  </p>
                  <p className="mt-1.5 text-xs text-slate">
                    Direct YouTube Data API v3 proof links &amp; video counts
                  </p>
                </div>
                <div className="rounded-2xl border border-ink/15 bg-lime p-5 text-ink">
                  <p className="eyebrow text-ink/70">New Travel 4 View Tiers</p>
                  <p className="display mt-2 text-4xl">4 × 30</p>
                  <p className="mt-1.5 text-xs text-ink/80">
                    30 each in 50K–100K, 100K–250K, 250K–500K &amp; 500K+
                  </p>
                </div>
              </div>

              {/* Dataset Inventory Table */}
              <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-6 py-4">
                  <div>
                    <h2 className="display text-lg text-ink">Private Databases &amp; Outreach Queues</h2>
                    <p className="text-xs text-slate">
                      Hidden from public visitors. Click any row action to jump straight to editing or emailing.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSection("pitch-studio")}
                      className="rounded-full bg-ink px-4 py-2 text-xs font-medium text-paper hover:opacity-90"
                    >
                      Open Pitch Studio
                    </button>
                    <button
                      type="button"
                      onClick={() => setSection("brand-sheets")}
                      className="rounded-full border border-ink/20 px-4 py-2 text-xs font-medium text-ink hover:bg-paper-2"
                    >
                      Open Excel Tables
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead className="bg-paper-2/70 text-[0.68rem] uppercase tracking-[0.1em] text-slate">
                      <tr>
                        <th className="px-6 py-3 font-medium">Dataset</th>
                        <th className="px-4 py-3 font-medium">Records</th>
                        <th className="px-4 py-3 font-medium">Direct Emails</th>
                        <th className="px-4 py-3 font-medium">Coverage</th>
                        <th className="px-6 py-3 text-right font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ink/10">
                      {datasets.map((row) => (
                        <tr key={row.name} className="hover:bg-paper-2/30">
                          <td className="px-6 py-3.5 font-semibold text-ink">{row.name}</td>
                          <td className="px-4 py-3.5 font-mono text-ink">{row.rows}</td>
                          <td className="px-4 py-3.5 font-mono text-ink">{row.emails}</td>
                          <td className="px-4 py-3.5 text-slate">{row.breakdown}</td>
                          <td className="px-6 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => setSection(row.target)}
                              className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1 text-[0.72rem] font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
                            >
                              {row.actionLabel} <ArrowUpRight className="size-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          ) : section === "pitch-studio" ? (
            <PitchStudioClient />
          ) : (
            <BrandSheetsClient />
          )}
        </main>
      </div>
    </div>
  );
}
