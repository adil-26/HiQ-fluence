"use client";

import { useMemo, useState } from "react";
import { creatorsData, type CreatorLead } from "@/lib/creators-data";
import { protoarcCreatorsData } from "@/lib/protoarc-data";
import {
  tech5AuditData,
  techBrandLeadsData,
  travelBrandLeadsData,
  type BrandLead,
} from "@/lib/brand-leads-data";
import { rawApiEvidenceData } from "@/lib/raw-api-evidence";
import { extractPrimaryEmail } from "@/lib/pitch-builder";
import { ArrowUpRight, Check } from "@/components/icons";

type SheetTab =
  | "tech-brands"
  | "travel-brands"
  | "protoarc-creators"
  | "travel-creators"
  | "tech5-audit"
  | "raw-api";

const SHEET_TABS: Array<{ id: SheetTab; label: string; count: string }> = [
  { id: "tech-brands", label: "Tech & Desk Brand Leads", count: String(techBrandLeadsData.length) },
  { id: "travel-brands", label: "Travel Brand Leads", count: String(travelBrandLeadsData.length) },
  { id: "protoarc-creators", label: "ProtoArc Creators (Sheet)", count: String(protoarcCreatorsData.length) },
  { id: "travel-creators", label: "Travel Creators (Sheet)", count: String(creatorsData.length) },
  { id: "tech5-audit", label: "5 Tech Channels Audit", count: String(tech5AuditData.length) },
  { id: "raw-api", label: "Raw YouTube API Scraping", count: String(rawApiEvidenceData.length) },
];

function formatSubs(value: number): string {
  if (!value) return "—";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}K`;
  return String(value);
}

function downloadCsv(filename: string, headers: string[], rows: Array<Array<string | number>>) {
  const escape = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = [headers.map(escape).join(","), ...rows.map((r) => r.map(escape).join(","))].join(
    "\r\n",
  );
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

type ModalPreview = {
  title: string;
  subtitle: string;
  contact: string;
  subject: string;
  body: string;
};

export function BrandSheetsClient() {
  const [tab, setTab] = useState<SheetTab>("tech-brands");
  const [search, setSearch] = useState("");
  const [nicheFilter, setNicheFilter] = useState("All");
  const [tierOrCountry, setTierOrCountry] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [onlyDirectEmail, setOnlyDirectEmail] = useState(false);

  // Raw API specific filters
  const [rawDataset, setRawDataset] = useState<"All" | "Travel 70" | "ProtoArc 50" | "5 Tech Channels">("All");
  const [rawSignal, setRawSignal] = useState<"All" | "phrase" | "link/code" | "youtube-flag">("All");
  const [rawCreatorFilter, setRawCreatorFilter] = useState("All");

  const [preview, setPreview] = useState<ModalPreview | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  function switchTab(next: SheetTab) {
    setTab(next);
    setSearch("");
    setNicheFilter("All");
    setTierOrCountry("All");
    setStatusFilter("All");
    setOnlyDirectEmail(false);
    setRawDataset("All");
    setRawSignal("All");
    setRawCreatorFilter("All");
  }

  async function copyQuick(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Clipboard unsupported
    }
  }

  // Distinct niches/verticals for current tab
  const brandVerticals = useMemo(() => {
    const src = tab === "travel-brands" ? travelBrandLeadsData : techBrandLeadsData;
    return ["All", ...Array.from(new Set(src.map((b) => b.vertical)))];
  }, [tab]);

  const protoarcNiches = useMemo(() => {
    const set = new Set(protoarcCreatorsData.map((c) => c.niche || c.category));
    return ["All", ...Array.from(set)];
  }, []);

  const travelNiches = useMemo(() => {
    const set = new Set(creatorsData.map((c) => c.niche || c.category));
    return ["All", ...Array.from(set)];
  }, []);

  const rawCreatorsList = useMemo(() => {
    const src =
      rawDataset === "All"
        ? rawApiEvidenceData
        : rawApiEvidenceData.filter((r) => r.dataset === rawDataset);
    return ["All", ...Array.from(new Set(src.map((r) => r.creator)))];
  }, [rawDataset]);

  // Filtered datasets
  const filteredBrands: BrandLead[] = useMemo(() => {
    const src = tab === "travel-brands" ? travelBrandLeadsData : techBrandLeadsData;
    const q = search.trim().toLowerCase();
    return src.filter((b) => {
      if (nicheFilter !== "All" && b.vertical !== nicheFilter) return false;
      if (tierOrCountry !== "All" && !b.priority.startsWith(tierOrCountry)) return false;
      if (statusFilter !== "All" && b.status !== statusFilter) return false;
      if (onlyDirectEmail && !extractPrimaryEmail(b.contact)) return false;
      if (!q) return true;
      return (
        b.brand.toLowerCase().includes(q) ||
        b.vertical.toLowerCase().includes(q) ||
        b.evidence.toLowerCase().includes(q) ||
        b.decisionMakers.toLowerCase().includes(q) ||
        b.contact.toLowerCase().includes(q) ||
        b.subject.toLowerCase().includes(q)
      );
    });
  }, [tab, search, nicheFilter, tierOrCountry, statusFilter, onlyDirectEmail]);

  const filteredCreators: CreatorLead[] = useMemo(() => {
    const src = tab === "protoarc-creators" ? protoarcCreatorsData : creatorsData;
    const q = search.trim().toLowerCase();
    return src.filter((c) => {
      const cNiche = c.niche || c.category;
      if (nicheFilter !== "All" && cNiche !== nicheFilter) return false;
      if (tierOrCountry !== "All") {
        if (tab === "protoarc-creators") {
          if (!(c.tier || c.category).startsWith(tierOrCountry)) return false;
        } else if (c.country !== tierOrCountry) {
          return false;
        }
      }
      if (statusFilter !== "All" && c.status !== statusFilter) return false;
      if (onlyDirectEmail && !extractPrimaryEmail(c.contact)) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        cNiche.toLowerCase().includes(q) ||
        c.contact.toLowerCase().includes(q) ||
        c.sponsor.toLowerCase().includes(q) ||
        (c.apiSponsors12Mo || "").toLowerCase().includes(q) ||
        c.focus.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q)
      );
    });
  }, [tab, search, nicheFilter, tierOrCountry, statusFilter, onlyDirectEmail]);

  const filteredTech5 = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return tech5AuditData;
    return tech5AuditData.filter(
      (r) =>
        r.channel.toLowerCase().includes(q) ||
        r.sponsors.toLowerCase().includes(q) ||
        r.contact.toLowerCase().includes(q),
    );
  }, [search]);

  const filteredRawApi = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rawApiEvidenceData.filter((r) => {
      if (rawDataset !== "All" && r.dataset !== rawDataset) return false;
      if (rawSignal !== "All" && r.signalType !== rawSignal) return false;
      if (rawCreatorFilter !== "All" && r.creator !== rawCreatorFilter) return false;
      if (!q) return true;
      return (
        r.creator.toLowerCase().includes(q) ||
        r.brand.toLowerCase().includes(q) ||
        r.dataset.toLowerCase().includes(q) ||
        r.latestDate.toLowerCase().includes(q)
      );
    });
  }, [rawDataset, rawSignal, rawCreatorFilter, search]);

  function handleExportCsv() {
    if (tab === "tech-brands" || tab === "travel-brands") {
      downloadCsv(
        tab === "travel-brands" ? "Travel_Brand_Leads.csv" : "Tech_Desk_Brand_Leads.csv",
        [
          "#", "Brand", "Vertical", "Sponsored Creators & Evidence",
          "Decision-Makers", "LinkedIn Search", "Email / Portal",
          "Priority", "Subject", "Pitch Email", "Status",
        ],
        filteredBrands.map((b) => [
          b.id, b.brand, b.vertical, b.evidence, b.decisionMakers,
          b.linkedinSearchUrl, b.contact, b.priority, b.subject, b.emailBody, b.status,
        ]),
      );
    } else if (tab === "protoarc-creators" || tab === "travel-creators") {
      downloadCsv(
        tab === "protoarc-creators" ? "ProtoArc_50_Sheet.csv" : "Travel_70_Sheet.csv",
        [
          "#", "Creator", "Location", "Niche", "Tier/Floor", "Channel URL",
          "Contact", "Subscribers", "Views", "Sponsor / Matched SKU",
          "12-Mo YouTube API Sponsors", "Subject", "Pitch Email", "Status",
        ],
        filteredCreators.map((c) => [
          c.id, c.name, c.country, c.niche || c.category, c.tier || "",
          c.channelUrl, c.contact, c.subscribers, c.viewRange, c.sponsor,
          c.apiSponsors12Mo || "", c.subject, c.emailBody, c.status,
        ]),
      );
    } else if (tab === "tech5-audit") {
      downloadCsv(
        "5_Tech_Channels_Audit.csv",
        ["#", "Channel", "YouTube URL", "Creator Email", "Scale", "12-Mo Sponsors", "Sources"],
        filteredTech5.map((r) => [r.id, r.channel, r.youtubeUrl, r.contact, r.scale, r.sponsors, r.sources]),
      );
    } else {
      downloadCsv(
        "Raw_YouTube_API_Sponsor_Evidence.csv",
        ["#", "Dataset", "Creator", "Channel URL", "Detected Brand / Domain", "Videos", "Latest Date", "Signal", "Proof 1", "Proof 2", "Proof 3"],
        filteredRawApi.map((r) => [
          r.id, r.dataset, r.creator, r.channelUrl, r.brand, r.videosCount, r.latestDate, r.signalType, r.proof1, r.proof2, r.proof3,
        ]),
      );
    }
    setCopiedId("csv");
    setTimeout(() => setCopiedId(null), 1600);
  }

  return (
    <div className="space-y-6">
      {/* Top Sheet Tabs */}
      <div className="rounded-2xl border border-ink/15 bg-paper p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-3.5">
          <p className="eyebrow text-slate">Excel Sheets &amp; Raw API Tables</p>
          <button
            type="button"
            onClick={handleExportCsv}
            className="rounded-full border border-ink/20 bg-paper px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            {copiedId === "csv" ? "Exported Filtered CSV!" : "Export Filtered CSV"}
          </button>
        </div>

        <div role="tablist" aria-label="Sheet datasets" className="mt-4 flex flex-wrap gap-2">
          {SHEET_TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => switchTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "bg-ink text-paper"
                    : "border border-ink/20 bg-paper text-ink hover:border-ink"
                }`}
              >
                <span>{t.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.65rem] ${
                    active ? "bg-lime text-ink" : "bg-ink/5 text-slate"
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filter Toolbar */}
        <div className="mt-5 grid gap-3 border-t border-ink/10 pt-4 md:grid-cols-12">
          <div className="md:col-span-4">
            <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
              Search rows
            </label>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by brand, creator, email, sponsor, code..."
              className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-2 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
            />
          </div>

          {(tab === "tech-brands" || tab === "travel-brands") ? (
            <>
              <div className="md:col-span-3">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Vertical / Niche
                </label>
                <select
                  value={nicheFilter}
                  onChange={(e) => setNicheFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  {brandVerticals.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Priority Tier
                </label>
                <select
                  value={tierOrCountry}
                  onChange={(e) => setTierOrCountry(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Tiers</option>
                  <option value="Tier 1">Tier 1</option>
                  <option value="Tier 2">Tier 2</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Outreach Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Ready to Pitch">Ready to Pitch</option>
                  <option value="Portal Application">Portal Application</option>
                  <option value="LinkedIn Outreach">LinkedIn Outreach</option>
                </select>
              </div>
              <div className="flex items-end md:col-span-1">
                <label className="flex cursor-pointer items-center gap-1.5 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyDirectEmail}
                    onChange={(e) => setOnlyDirectEmail(e.target.checked)}
                    className="size-4 accent-ink"
                  />
                  Email
                </label>
              </div>
            </>
          ) : null}

          {(tab === "protoarc-creators" || tab === "travel-creators") ? (
            <>
              <div className="md:col-span-3">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Creator Niche
                </label>
                <select
                  value={nicheFilter}
                  onChange={(e) => setNicheFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  {(tab === "protoarc-creators" ? protoarcNiches : travelNiches).map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  {tab === "protoarc-creators" ? "Reply Tier" : "Country"}
                </label>
                <select
                  value={tierOrCountry}
                  onChange={(e) => setTierOrCountry(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  {tab === "protoarc-creators" ? (
                    <>
                      <option value="All">All Tiers</option>
                      <option value="Tier 1">Tier 1</option>
                      <option value="Tier 2">Tier 2</option>
                      <option value="Tier 3">Tier 3</option>
                    </>
                  ) : (
                    <>
                      <option value="All">USA &amp; Canada</option>
                      <option value="USA">USA</option>
                      <option value="Canada">Canada</option>
                    </>
                  )}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Ready to Pitch">Ready to Pitch</option>
                  <option value="Reveal Email on YT">Reveal Email on YT</option>
                  <option value="Do Not Pitch (No Ads)">Do Not Pitch (No Ads)</option>
                </select>
              </div>
              <div className="flex items-end md:col-span-1">
                <label className="flex cursor-pointer items-center gap-1.5 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyDirectEmail}
                    onChange={(e) => setOnlyDirectEmail(e.target.checked)}
                    className="size-4 accent-ink"
                  />
                  Email
                </label>
              </div>
            </>
          ) : null}

          {tab === "raw-api" ? (
            <>
              <div className="md:col-span-3">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  API Scan Batch
                </label>
                <select
                  value={rawDataset}
                  onChange={(e) => {
                    setRawDataset(
                      e.target.value as "All" | "Travel 70" | "ProtoArc 50" | "5 Tech Channels",
                    );
                    setRawCreatorFilter("All");
                  }}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Scanned Batches</option>
                  <option value="Travel 70">Travel 70</option>
                  <option value="ProtoArc 50">ProtoArc 50</option>
                  <option value="5 Tech Channels">5 Tech Channels</option>
                </select>
              </div>
              <div className="md:col-span-3">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Creator
                </label>
                <select
                  value={rawCreatorFilter}
                  onChange={(e) => setRawCreatorFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  {rawCreatorsList.map((cr) => (
                    <option key={cr} value={cr}>
                      {cr}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Signal Type
                </label>
                <select
                  value={rawSignal}
                  onChange={(e) =>
                    setRawSignal(
                      e.target.value as "All" | "phrase" | "link/code" | "youtube-flag",
                    )
                  }
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Signals</option>
                  <option value="phrase">phrase</option>
                  <option value="link/code">link/code</option>
                  <option value="youtube-flag">youtube-flag</option>
                </select>
              </div>
            </>
          ) : null}
        </div>
      </div>

      {/* TABLE 1 & 2: TECH & TRAVEL BRAND LEADS (ROW x COLUMN) */}
      {(tab === "tech-brands" || tab === "travel-brands") ? (
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
          <div className="flex items-center justify-between border-b border-ink/10 bg-paper-2/40 px-4 py-2.5 text-xs text-slate">
            <span>
              Showing <strong className="text-ink">{filteredBrands.length}</strong> brand rows
            </span>
            <span>Scroll horizontally for all Excel columns</span>
          </div>
          <div className="max-h-[720px] overflow-auto">
            <table className="w-full min-w-[1380px] border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 bg-ink text-paper">
                <tr>
                  <th className="w-12 px-3 py-3 font-medium">#</th>
                  <th className="w-40 px-3 py-3 font-medium">Sponsor Brand</th>
                  <th className="w-40 px-3 py-3 font-medium">Category / Vertical</th>
                  <th className="w-72 px-3 py-3 font-medium">Sponsored Creators &amp; Evidence</th>
                  <th className="w-64 px-3 py-3 font-medium">LinkedIn Decision-Makers</th>
                  <th className="w-32 px-3 py-3 font-medium">LinkedIn Search</th>
                  <th className="w-56 px-3 py-3 font-medium">Official Email / Portal</th>
                  <th className="w-32 px-3 py-3 font-medium">Priority</th>
                  <th className="w-56 px-3 py-3 font-medium">Agency Pitch Subject</th>
                  <th className="w-32 px-3 py-3 font-medium">Status</th>
                  <th className="w-36 px-3 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredBrands.map((b, idx) => {
                  const email = extractPrimaryEmail(b.contact);
                  return (
                    <tr
                      key={b.id}
                      className={idx % 2 === 0 ? "bg-paper align-top" : "bg-paper-2/25 align-top"}
                    >
                      <td className="px-3 py-3 font-mono text-slate">{b.id}</td>
                      <td className="px-3 py-3 font-semibold text-ink">{b.brand}</td>
                      <td className="px-3 py-3 text-slate">{b.vertical}</td>
                      <td className="px-3 py-3 leading-relaxed text-ink/85">{b.evidence}</td>
                      <td className="whitespace-pre-line px-3 py-3 leading-relaxed text-slate">
                        {b.decisionMakers}
                      </td>
                      <td className="px-3 py-3">
                        <a
                          href={b.linkedinSearchUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-2.5 py-1 text-[0.7rem] font-medium text-ink hover:bg-ink hover:text-paper"
                        >
                          LinkedIn <ArrowUpRight className="size-3" />
                        </a>
                      </td>
                      <td className="whitespace-pre-line break-all px-3 py-3 text-ink">
                        {b.contact}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-medium ${
                            b.priority.startsWith("Tier 1")
                              ? "bg-lime text-ink"
                              : "bg-ink/10 text-ink"
                          }`}
                        >
                          {b.priority}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-medium text-ink">{b.subject}</td>
                      <td className="px-3 py-3 text-slate">{b.status}</td>
                      <td className="px-3 py-3">
                        <div className="flex flex-col gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setPreview({
                                title: b.brand,
                                subtitle: `${b.vertical} · ${b.priority}`,
                                contact: b.contact,
                                subject: b.subject,
                                body: b.emailBody,
                              })
                            }
                            className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-medium text-paper hover:bg-ink/85"
                          >
                            View Pitch
                          </button>
                          {email ? (
                            <a
                              href={`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
                                b.subject,
                              )}&body=${encodeURIComponent(b.emailBody)}`}
                              className="inline-flex items-center justify-center gap-1 rounded-full border border-ink/20 px-2.5 py-1 text-[0.7rem] font-medium text-ink hover:bg-lime"
                            >
                              Mail <ArrowUpRight className="size-2.5" />
                            </a>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* TABLE 3 & 4: PROTOARC & TRAVEL CREATOR SHEETS (ROW x COLUMN) */}
      {(tab === "protoarc-creators" || tab === "travel-creators") ? (
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
          <div className="flex items-center justify-between border-b border-ink/10 bg-paper-2/40 px-4 py-2.5 text-xs text-slate">
            <span>
              Showing <strong className="text-ink">{filteredCreators.length}</strong> creator rows
            </span>
            <span>Includes 12-month YouTube API sponsor detections &amp; tailored pitch</span>
          </div>
          <div className="max-h-[720px] overflow-auto">
            <table className="w-full min-w-[1560px] border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 bg-ink text-paper">
                <tr>
                  <th className="w-10 px-3 py-3 font-medium">#</th>
                  <th className="w-40 px-3 py-3 font-medium">Creator</th>
                  <th className="w-24 px-3 py-3 font-medium">Location</th>
                  <th className="w-40 px-3 py-3 font-medium">Niche</th>
                  <th className="w-36 px-3 py-3 font-medium">
                    {tab === "protoarc-creators" ? "Reply Tier" : "50K+ Floor"}
                  </th>
                  <th className="w-56 px-3 py-3 font-medium">Contact Email / Portal</th>
                  <th className="w-20 px-3 py-3 font-medium">Subs</th>
                  <th className="w-24 px-3 py-3 font-medium">Views</th>
                  <th className="w-52 px-3 py-3 font-medium">
                    {tab === "protoarc-creators" ? "Matched ProtoArc SKU" : "Verified Sponsors"}
                  </th>
                  <th className="w-64 px-3 py-3 font-medium">12-Mo YouTube API Sponsors (Raw)</th>
                  <th className="w-52 px-3 py-3 font-medium">Cold Email Subject</th>
                  <th className="w-32 px-3 py-3 font-medium">Status</th>
                  <th className="w-32 px-3 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredCreators.map((c, idx) => {
                  const email = extractPrimaryEmail(c.contact);
                  return (
                    <tr
                      key={c.id}
                      className={idx % 2 === 0 ? "bg-paper align-top" : "bg-paper-2/25 align-top"}
                    >
                      <td className="px-3 py-3 font-mono text-slate">{c.id}</td>
                      <td className="px-3 py-3 font-semibold text-ink">
                        <a
                          href={c.channelUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          {c.name} <ArrowUpRight className="size-3 opacity-50" />
                        </a>
                      </td>
                      <td className="px-3 py-3 text-slate">{c.country}</td>
                      <td className="px-3 py-3 text-ink">{c.niche || c.category}</td>
                      <td className="px-3 py-3 text-slate">{c.tier || "—"}</td>
                      <td className="break-all px-3 py-3 text-ink">{c.contact}</td>
                      <td className="px-3 py-3 font-mono text-slate">
                        {formatSubs(c.subscribers)}
                      </td>
                      <td className="px-3 py-3 text-slate">{c.viewRange}</td>
                      <td className="px-3 py-3 leading-relaxed text-ink/85">{c.sponsor}</td>
                      <td className="px-3 py-3 leading-relaxed text-slate">
                        {c.apiSponsors12Mo || "None detected"}
                      </td>
                      <td className="px-3 py-3 font-medium text-ink">{c.subject}</td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-medium ${
                            c.status.toLowerCase().includes("do not")
                              ? "bg-signal/20 text-signal"
                              : c.status.toLowerCase().includes("ready")
                                ? "bg-lime text-ink"
                                : "bg-ink/10 text-slate"
                          }`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <div className="flex flex-col gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setPreview({
                                title: c.name,
                                subtitle: `${c.niche || c.category} · ${formatSubs(c.subscribers)} subs`,
                                contact: c.contact,
                                subject: c.subject,
                                body: c.emailBody,
                              })
                            }
                            className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-medium text-paper hover:bg-ink/85"
                          >
                            View Pitch
                          </button>
                          {email ? (
                            <a
                              href={`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
                                c.subject,
                              )}&body=${encodeURIComponent(c.emailBody)}`}
                              className="inline-flex items-center justify-center gap-1 rounded-full border border-ink/20 px-2.5 py-1 text-[0.7rem] font-medium text-ink hover:bg-lime"
                            >
                              Mail <ArrowUpRight className="size-2.5" />
                            </a>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* TABLE 5: 5 TECH CHANNELS AUDIT */}
      {tab === "tech5-audit" ? (
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] border-collapse text-left text-xs">
              <thead className="bg-ink text-paper">
                <tr>
                  <th className="w-12 px-3 py-3 font-medium">#</th>
                  <th className="w-44 px-3 py-3 font-medium">Channel</th>
                  <th className="w-56 px-3 py-3 font-medium">Verified Creator Email / Portal</th>
                  <th className="w-44 px-3 py-3 font-medium">12-Mo Scale</th>
                  <th className="px-3 py-3 font-medium">12-Month API &amp; Verified Sponsors</th>
                  <th className="w-48 px-3 py-3 font-medium">Sources</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredTech5.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={idx % 2 === 0 ? "bg-paper align-top" : "bg-paper-2/25 align-top"}
                  >
                    <td className="px-3 py-3 font-mono text-slate">{row.id}</td>
                    <td className="px-3 py-3 font-semibold text-ink">
                      <a
                        href={row.youtubeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        {row.channel} <ArrowUpRight className="size-3 opacity-50" />
                      </a>
                    </td>
                    <td className="break-all px-3 py-3 text-ink">{row.contact}</td>
                    <td className="px-3 py-3 text-slate">{row.scale}</td>
                    <td className="whitespace-pre-line px-3 py-3 leading-relaxed text-ink/85">
                      {row.sponsors}
                    </td>
                    <td className="px-3 py-3 text-slate">{row.sources}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* TABLE 6: RAW YOUTUBE DATA API v3 SPONSOR EVIDENCE (777 ROWS) */}
      {tab === "raw-api" ? (
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
          <div className="flex items-center justify-between border-b border-ink/10 bg-paper-2/40 px-4 py-2.5 text-xs text-slate">
            <span>
              Showing <strong className="text-ink">{filteredRawApi.length}</strong> raw YouTube
              API sponsor detections (last 12 months)
            </span>
            <span>Exact output from Sponsor_Evidence sheets</span>
          </div>
          <div className="max-h-[720px] overflow-auto">
            <table className="w-full min-w-[1260px] border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 bg-ink text-paper">
                <tr>
                  <th className="w-12 px-3 py-3 font-medium">#</th>
                  <th className="w-32 px-3 py-3 font-medium">Batch</th>
                  <th className="w-44 px-3 py-3 font-medium">Creator</th>
                  <th className="w-52 px-3 py-3 font-medium">Detected Brand / Domain</th>
                  <th className="w-20 px-3 py-3 font-medium">Videos</th>
                  <th className="w-28 px-3 py-3 font-medium">Latest Date</th>
                  <th className="w-32 px-3 py-3 font-medium">Signal Type</th>
                  <th className="w-36 px-3 py-3 font-medium">Proof Video 1</th>
                  <th className="w-36 px-3 py-3 font-medium">Proof Video 2</th>
                  <th className="w-36 px-3 py-3 font-medium">Proof Video 3</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredRawApi.map((row, idx) => (
                  <tr
                    key={row.id}
                    className={idx % 2 === 0 ? "bg-paper align-top" : "bg-paper-2/25 align-top"}
                  >
                    <td className="px-3 py-2.5 font-mono text-slate">{row.id}</td>
                    <td className="px-3 py-2.5">
                      <span className="rounded-full bg-ink/5 px-2 py-0.5 text-[0.68rem] font-medium text-ink">
                        {row.dataset}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 font-medium text-ink">
                      <a
                        href={row.channelUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:underline"
                      >
                        {row.creator}
                      </a>
                    </td>
                    <td className="px-3 py-2.5 font-semibold text-ink">{row.brand}</td>
                    <td className="px-3 py-2.5 font-mono text-ink">{row.videosCount}</td>
                    <td className="px-3 py-2.5 font-mono text-slate">{row.latestDate}</td>
                    <td className="px-3 py-2.5 text-slate">{row.signalType}</td>
                    {[row.proof1, row.proof2, row.proof3].map((pUrl, pIdx) => (
                      <td key={pIdx} className="px-3 py-2.5">
                        {pUrl ? (
                          <a
                            href={pUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-ink underline-offset-4 hover:underline"
                          >
                            Watch #{pIdx + 1} <ArrowUpRight className="size-3 opacity-60" />
                          </a>
                        ) : (
                          <span className="text-slate/40">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* Modal Preview for Full Pitch Email */}
      {preview ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm"
          onClick={() => setPreview(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-ink/15 bg-paper p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-ink/10 pb-4">
              <div>
                <p className="eyebrow text-slate">{preview.subtitle}</p>
                <h3 className="display mt-1.5 text-2xl text-ink">{preview.title}</h3>
                <p className="mt-1 break-all text-xs text-slate">To: {preview.contact}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="rounded-full border border-ink/20 px-3 py-1 text-xs font-medium text-ink hover:bg-ink hover:text-paper"
              >
                Close
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-ink/10 bg-paper-2/40 px-3.5 py-2.5 text-xs">
                <span>
                  <strong className="text-ink">Subject:</strong> {preview.subject}
                </span>
                <button
                  type="button"
                  onClick={() => copyQuick(preview.subject, "modal-subj")}
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-ink hover:underline"
                >
                  {copiedId === "modal-subj" ? (
                    <>
                      <Check className="size-3.5" /> Copied
                    </>
                  ) : (
                    "Copy subject"
                  )}
                </button>
              </div>

              <pre className="max-h-[340px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-ink/10 bg-paper-2/25 p-4 font-sans text-sm leading-relaxed text-ink">
                {preview.body}
              </pre>

              <div className="flex flex-wrap justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => copyQuick(preview.body, "modal-body")}
                  className="btn btn-lime !min-h-0 !px-5 !py-2 !text-xs"
                >
                  <span>{copiedId === "modal-body" ? "Copied Email!" : "Copy Full Email"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
