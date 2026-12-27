"use client";

import { useMemo, useState } from "react";
import { creatorsData, type CreatorLead } from "@/lib/creators-data";
import { newTravelCreatorsData } from "@/lib/new-travel-data";
import { protoarcCreatorsData } from "@/lib/protoarc-data";
import { protoarcNewCreatorsData } from "@/lib/protoarc-new-data";
import { usUk50to100kCreatorsData } from "@/lib/usuk-50-100k-data";
import { techLineupData, type TechLineupRow } from "@/lib/tech-lineup-data";
import {
  tech5AuditData,
  techBrandLeadsData,
  travelBrandLeadsData,
  type BrandLead,
} from "@/lib/brand-leads-data";
import { rawApiEvidenceData } from "@/lib/raw-api-evidence";
import {
  animationCreatorsData,
  type AnimationCreatorLead,
} from "@/lib/animation-creators-data";
import {
  usUk100CreatorsData,
  type UsUkCreatorLead,
} from "@/lib/usuk-100-creators-data";
import {
  facelessAiLeadsData,
  type FacelessAiLead,
} from "@/lib/faceless-ai-leads-data";
import { extractPrimaryEmail } from "@/lib/pitch-builder";
import { ArrowUpRight, Check } from "@/components/icons";

type SheetTab =
  | "usuk-50-100k"
  | "protoarc-new"
  | "faceless-ai"
  | "usuk-100"
  | "anim-creators"
  | "tech-lineup"
  | "new-travel"
  | "travel-creators"
  | "protoarc-creators"
  | "tech-brands"
  | "travel-brands"
  | "tech5-audit"
  | "raw-api";

const SHEET_TABS: Array<{ id: SheetTab; label: string; count: string }> = [
  { id: "usuk-50-100k", label: "US & UK · 50K–100K Median", count: String(usUk50to100kCreatorsData.length) },
  { id: "protoarc-new", label: "ProtoArc · New 38 Deep Scrape", count: String(protoarcNewCreatorsData.length) },
  { id: "faceless-ai", label: "Faceless AI & Animated · IG/TT", count: String(facelessAiLeadsData.length) },
  { id: "usuk-100", label: "Creator Animation Leads · USA/UK", count: String(usUk100CreatorsData.length) },
  { id: "anim-creators", label: "High-Chance Animation Leads · YT+TT+IG", count: String(animationCreatorsData.length) },
  { id: "tech-brands", label: "Tech & Desk Brand Leads", count: String(techBrandLeadsData.length) },
  { id: "travel-brands", label: "Travel Brand Leads", count: String(travelBrandLeadsData.length) },
  { id: "new-travel", label: "New Travel · 4 View Tiers", count: String(newTravelCreatorsData.length) },
  { id: "tech-lineup", label: "Tech Lineup · 50K–100K", count: String(techLineupData.length) },
  { id: "travel-creators", label: "Travel Niche · Old 70", count: String(creatorsData.length) },
  { id: "protoarc-creators", label: "ProtoArc Sheet", count: String(protoarcCreatorsData.length) },
  { id: "tech5-audit", label: "5 Tech Channels Audit", count: String(tech5AuditData.length) },
  { id: "raw-api", label: "Raw YouTube API Scraping", count: String(rawApiEvidenceData.length) },
];

function formatNum(value: number | undefined): string {
  if (!value) return "—";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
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
  phone?: string;
  team?: string;
  evidence?: string;
  subject: string;
  body: string;
  followUpEmail?: string;
  igDm?: string;
};

export function BrandSheetsClient() {
  const [tab, setTab] = useState<SheetTab>("usuk-50-100k");
  const [search, setSearch] = useState("");
  const [nicheFilter, setNicheFilter] = useState("All");
  const [bandOrTier, setBandOrTier] = useState("All");
  const [uploaderOrStatus, setUploaderOrStatus] = useState("All");
  const [brandTargetFilter, setBrandTargetFilter] = useState("All");
  const [onlyDirectEmail, setOnlyDirectEmail] = useState(false);
  const [onlyHasIg, setOnlyHasIg] = useState(false);
  const [onlyHasPhone, setOnlyHasPhone] = useState(false);

  // Raw API specific filters
  const [rawDataset, setRawDataset] = useState<
    "All" | "New Travel 120" | "Travel 70" | "ProtoArc 50" | "5 Tech Channels"
  >("All");
  const [rawSignal, setRawSignal] = useState<"All" | "phrase" | "link/code" | "youtube-flag">("All");
  const [rawCreatorFilter, setRawCreatorFilter] = useState("All");

  const [preview, setPreview] = useState<ModalPreview | null>(null);
  const [modalTab, setModalTab] = useState<"initial" | "followup" | "ig">("initial");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  function switchTab(next: SheetTab) {
    setTab(next);
    setSearch("");
    setNicheFilter("All");
    setBandOrTier("All");
    setUploaderOrStatus("All");
    setBrandTargetFilter("All");
    setOnlyDirectEmail(false);
    setOnlyHasIg(false);
    setOnlyHasPhone(false);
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

  function openModal(item: ModalPreview, initialMode: "initial" | "followup" = "initial") {
    setModalTab(initialMode);
    setPreview(item);
  }

  const techLineupNiches = useMemo(
    () => ["All", ...Array.from(new Set(techLineupData.map((r) => r.niche)))],
    [],
  );
  const travelNiches = useMemo(
    () => ["All", ...Array.from(new Set(creatorsData.map((c) => c.niche || c.category)))],
    [],
  );
  const newTravelNiches = useMemo(
    () => ["All", ...Array.from(new Set(newTravelCreatorsData.map((c) => c.niche || c.category)))],
    [],
  );
  const protoarcNiches = useMemo(
    () => ["All", ...Array.from(new Set(protoarcCreatorsData.map((c) => c.niche || c.category)))],
    [],
  );
  const protoarcNewNiches = useMemo(
    () => ["All", ...Array.from(new Set(protoarcNewCreatorsData.map((c) => c.niche || c.category)))],
    [],
  );
  const usUk50to100kNiches = useMemo(
    () => ["All", ...Array.from(new Set(usUk50to100kCreatorsData.map((c) => c.niche || c.category)))],
    [],
  );
  const brandVerticals = useMemo(() => {
    const src = tab === "travel-brands" ? travelBrandLeadsData : techBrandLeadsData;
    return ["All", ...Array.from(new Set(src.map((b) => b.vertical)))];
  }, [tab]);

  const facelessNiches = useMemo(
    () => ["All", ...Array.from(new Set(facelessAiLeadsData.map((f) => f.niche)))],
    [],
  );

  const filteredFacelessAi: FacelessAiLead[] = useMemo(() => {
    const q = search.trim().toLowerCase();
    return facelessAiLeadsData.filter((f) => {
      if (nicheFilter !== "All" && f.niche !== nicheFilter) return false;
      if (bandOrTier !== "All" && !f.group.startsWith(bandOrTier)) return false;
      if (onlyDirectEmail && !extractPrimaryEmail(f.contact)) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.niche.toLowerCase().includes(q) ||
        f.instagramHandle.toLowerCase().includes(q) ||
        f.tiktokHandle.toLowerCase().includes(q) ||
        f.contact.toLowerCase().includes(q) ||
        f.formatMatch.toLowerCase().includes(q)
      );
    });
  }, [search, nicheFilter, bandOrTier, onlyDirectEmail]);

  const usUkNiches = useMemo(
    () => ["All", ...Array.from(new Set(usUk100CreatorsData.map((u) => u.niche)))],
    [],
  );

  const filteredUsUk: UsUkCreatorLead[] = useMemo(() => {
    const q = search.trim().toLowerCase();
    return usUk100CreatorsData.filter((u) => {
      if (nicheFilter !== "All" && u.niche !== nicheFilter) return false;
      if (bandOrTier === "USA" && !u.country.includes("USA")) return false;
      if (bandOrTier === "UK" && !u.country.includes("UK") && !u.country.includes("United Kingdom")) {
        return false;
      }
      if (onlyHasIg && !u.igStatus.startsWith("Verified 100K–1M IG")) return false;
      if (onlyDirectEmail && !extractPrimaryEmail(u.contact)) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.niche.toLowerCase().includes(q) ||
        u.country.toLowerCase().includes(q) ||
        u.igHandle.toLowerCase().includes(q) ||
        u.contact.toLowerCase().includes(q) ||
        u.verifiedSponsors.toLowerCase().includes(q) ||
        u.formatMatch.toLowerCase().includes(q)
      );
    });
  }, [search, nicheFilter, bandOrTier, onlyHasIg, onlyDirectEmail]);

  const animNiches = useMemo(
    () => ["All", ...Array.from(new Set(animationCreatorsData.map((a) => a.niche)))],
    [],
  );

  const filteredAnimCreators: AnimationCreatorLead[] = useMemo(() => {
    const q = search.trim().toLowerCase();
    return animationCreatorsData.filter((a) => {
      if (nicheFilter !== "All" && a.niche !== nicheFilter) return false;
      if (bandOrTier !== "All" && !a.formatMatch.toLowerCase().includes(bandOrTier.toLowerCase())) {
        return false;
      }
      if (!q) return true;
      return (
        a.creator.toLowerCase().includes(q) ||
        a.niche.toLowerCase().includes(q) ||
        a.tiktokHandle.toLowerCase().includes(q) ||
        a.instagramHandle.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.formatMatch.toLowerCase().includes(q)
      );
    });
  }, [search, nicheFilter, bandOrTier]);

  const rawCreatorsList = useMemo(() => {
    const src =
      rawDataset === "All"
        ? rawApiEvidenceData
        : rawApiEvidenceData.filter((r) => r.dataset === rawDataset);
    return ["All", ...Array.from(new Set(src.map((r) => r.creator)))];
  }, [rawDataset]);

  const filteredTechLineup: TechLineupRow[] = useMemo(() => {
    const q = search.trim().toLowerCase();
    return techLineupData.filter((r) => {
      if (brandTargetFilter !== "All" && r.brandTarget !== brandTargetFilter) return false;
      if (nicheFilter !== "All" && r.niche !== nicheFilter) return false;
      if (bandOrTier !== "All" && r.viewBand !== bandOrTier) return false;
      if (uploaderOrStatus !== "All" && r.uploaderTier !== uploaderOrStatus) return false;
      if (onlyDirectEmail && !extractPrimaryEmail(r.contact)) return false;
      if (onlyHasIg && !r.igHandle) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.niche.toLowerCase().includes(q) ||
        r.subNiche.toLowerCase().includes(q) ||
        r.contact.toLowerCase().includes(q) ||
        r.igHandle.toLowerCase().includes(q) ||
        r.lastSponsors.toLowerCase().includes(q) ||
        r.matchedProduct.toLowerCase().includes(q)
      );
    });
  }, [brandTargetFilter, nicheFilter, bandOrTier, uploaderOrStatus, onlyDirectEmail, onlyHasIg, search]);

  const filteredCreators: CreatorLead[] = useMemo(() => {
    const src =
      tab === "usuk-50-100k"
        ? usUk50to100kCreatorsData
        : tab === "protoarc-new"
          ? protoarcNewCreatorsData
          : tab === "protoarc-creators"
            ? protoarcCreatorsData
            : tab === "new-travel"
              ? newTravelCreatorsData
              : creatorsData;
    const q = search.trim().toLowerCase();
    return src.filter((c) => {
      const cNiche = c.niche || c.category;
      if (nicheFilter !== "All" && cNiche !== nicheFilter) return false;
      if (bandOrTier !== "All") {
        if ((tab === "travel-creators" || tab === "usuk-50-100k") && (bandOrTier === "USA" || bandOrTier === "Canada" || bandOrTier === "United Kingdom")) {
          if (c.country !== bandOrTier) return false;
        } else if ((c.viewBand || "") !== bandOrTier) {
          return false;
        }
      }
      if (uploaderOrStatus !== "All" && (c.uploaderTier || "") !== uploaderOrStatus) return false;
      if (onlyDirectEmail && !extractPrimaryEmail(c.contact)) return false;
      if (onlyHasIg && !c.igHandle) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        cNiche.toLowerCase().includes(q) ||
        c.contact.toLowerCase().includes(q) ||
        (c.igHandle || "").toLowerCase().includes(q) ||
        c.sponsor.toLowerCase().includes(q) ||
        (c.apiSponsors12Mo || "").toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q)
      );
    });
  }, [tab, search, nicheFilter, bandOrTier, uploaderOrStatus, onlyDirectEmail, onlyHasIg]);

  const filteredBrands: BrandLead[] = useMemo(() => {
    const src = tab === "travel-brands" ? travelBrandLeadsData : techBrandLeadsData;
    const q = search.trim().toLowerCase();
    return src.filter((b) => {
      if (nicheFilter !== "All" && b.vertical !== nicheFilter) return false;
      if (bandOrTier !== "All" && !b.priority.startsWith(bandOrTier)) return false;
      if (uploaderOrStatus !== "All" && b.status !== uploaderOrStatus) return false;
      if (onlyDirectEmail && !extractPrimaryEmail(b.contact)) return false;
      if (onlyHasPhone && (!b.phone || b.phone === "—" || b.phone.startsWith("Digital Only"))) return false;
      if (!q) return true;
      return (
        b.brand.toLowerCase().includes(q) ||
        b.vertical.toLowerCase().includes(q) ||
        b.evidence.toLowerCase().includes(q) ||
        b.decisionMakers.toLowerCase().includes(q) ||
        b.contact.toLowerCase().includes(q) ||
        (b.phone || "").toLowerCase().includes(q)
      );
    });
  }, [tab, search, nicheFilter, bandOrTier, uploaderOrStatus, onlyDirectEmail, onlyHasPhone]);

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
    if (tab === "faceless-ai") {
      downloadCsv(
        "HiQfluence_Faceless_AI_Animated_IG_TikTok_Leads.csv",
        [
          "#", "Creator / Page", "Segment", "Country", "Niche", "Scale",
          "Instagram Handle", "TikTok Handle", "Contact / Email",
          "Animation Format", "Why They Convert", "Ready Pitch", "Ready IG/TT DM",
        ],
        filteredFacelessAi.map((f) => [
          f.id, f.name, f.group, f.country, f.niche, f.scale,
          f.instagramHandle, f.tiktokHandle, f.contact,
          f.formatMatch, f.whyFit, f.pitchBody, f.dm,
        ]),
      );
    } else if (tab === "usuk-100") {
      downloadCsv(
        "HiQfluence_100Plus_US_UK_Sponsored_IG_Creators.csv",
        [
          "#", "Creator", "Country", "Niche", "IG Follower Verification", "Scale",
          "Instagram Handle", "Verified Contact", "Verified Recent Sponsors",
          "Animation Format Match", "Animation Fit Angle", "Source Pool", "Ready Pitch",
        ],
        filteredUsUk.map((u) => [
          u.id, u.name, u.country, u.niche, u.igStatus, u.igFollowers,
          u.igHandle, u.contact, u.verifiedSponsors, u.formatMatch,
          u.whyAnimationFit, u.sourcePool, u.pitchBody,
        ]),
      );
    } else if (tab === "anim-creators") {
      downloadCsv(
        "HiQfluence_High_Chance_Animation_Leads.csv",
        [
          "#", "Creator", "Outsource Chance", "Content Niche", "YouTube Scale",
          "YouTube Channel", "TikTok Handle", "Instagram Handle", "Verified Collab Email",
          "Best Animation Format Match", "Why They Will Hire HiQfluence", "Ready First 2 Free Pitch",
        ],
        filteredAnimCreators.map((a) => [
          a.id, a.creator, a.hireChance, a.niche, a.scale, a.youtubeUrl,
          a.tiktokHandle, a.instagramHandle, a.email, a.formatMatch, a.whyHighChance, a.pitchBody,
        ]),
      );
    } else if (tab === "tech-lineup") {
      downloadCsv(
        "Tech_Creators_Top_To_Bottom_50K_100K_Lineup.csv",
        [
          "Rank", "Brand Target", "Creator", "Niche", "View Band", "Median Views", "Avg Views",
          "% in 50K-100K", "Upload Consistency", "Uploads 90d", "Email / Contact", "Instagram",
          "Last Sponsors", "Follow-Up Email", "IG DM",
        ],
        filteredTechLineup.map((r) => [
          r.rank, r.brandTarget, r.name, r.niche, r.viewBand, r.medianViews, r.avgViews,
          `${r.in50to100kPct}%`, r.uploaderTier, r.uploads90d, r.contact, r.igHandle,
          r.lastSponsors, r.followUpEmail, r.igDmFollowUp,
        ]),
      );
    } else if (tab === "tech-brands" || tab === "travel-brands") {
      downloadCsv(
        tab === "travel-brands" ? "Travel_Brand_Leads.csv" : "Tech_Desk_Brand_Leads.csv",
        ["#", "Brand", "Vertical", "Sponsored Creators", "Marketing Team / Decision-Makers", "LinkedIn", "Email / Portal", "Phone Number(s)", "Priority", "Subject", "Pitch", "Status"],
        filteredBrands.map((b) => [
          b.id, b.brand, b.vertical, b.evidence, b.decisionMakers,
          b.linkedinSearchUrl, b.contact, b.phone || "—", b.priority, b.subject, b.emailBody, b.status,
        ]),
      );
    } else if (tab === "usuk-50-100k" || tab === "protoarc-new" || tab === "protoarc-creators" || tab === "travel-creators" || tab === "new-travel") {
      downloadCsv(
        tab === "usuk-50-100k"
          ? "HiQfluence_US_UK_50K_100K_Creators_2026.csv"
          : tab === "protoarc-new"
            ? "ProtoArc_New_38_DeepScrape.csv"
            : tab === "protoarc-creators"
              ? "ProtoArc_50_Sheet.csv"
              : tab === "new-travel"
                ? "New_Travel_120_View_Segments.csv"
                : "Travel_70_Niche_Sheet.csv",
        [
          "#", "Creator", "Location", "Niche", "View Band", "Median Views", "Avg Views",
          "Upload Consistency", "Uploads 90d", "Contact", "Instagram", "Last Sponsors",
          "12-Mo Raw API", "Subject", "Pitch Email", "Follow-Up Email", "Status",
        ],
        filteredCreators.map((c) => [
          c.id, c.name, c.country, c.niche || c.category, c.viewBand || "", c.medianViews || 0,
          c.avgViews || 0, c.uploaderTier || "", c.uploads90d || 0, c.contact, c.igHandle || "",
          c.sponsor, c.apiSponsors12Mo || "", c.subject, c.emailBody, c.followUpEmail || "", c.status,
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
          <p className="eyebrow text-slate">Excel Sheets, Top-to-Bottom Lineups &amp; Raw API</p>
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
          <div className="md:col-span-3">
            <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
              Search rows
            </label>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Creator, brand, IG, email, sponsor..."
              className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-2 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
            />
          </div>

          {tab === "faceless-ai" ? (
            <>
              <div className="md:col-span-3">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Faceless Niche
                </label>
                <select
                  value={nicheFilter}
                  onChange={(e) => setNicheFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  {facelessNiches.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Creator Segment
                </label>
                <select
                  value={bandOrTier}
                  onChange={(e) => setBandOrTier(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Faceless Segments ({facelessAiLeadsData.length})</option>
                  <option value="Group 1">Group 1: AI &amp; 3D Reels/TikTok</option>
                  <option value="Group 2">Group 2: Voiceover -&gt; Needs AI/3D</option>
                </select>
              </div>
              <div className="flex items-end gap-3 md:col-span-3">
                <label className="flex cursor-pointer items-center gap-1.5 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyDirectEmail}
                    onChange={(e) => setOnlyDirectEmail(e.target.checked)}
                    className="size-4 accent-ink"
                  />
                  Direct Email Only
                </label>
              </div>
            </>
          ) : null}

          {tab === "usuk-100" ? (
            <>
              <div className="md:col-span-3">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Niche
                </label>
                <select
                  value={nicheFilter}
                  onChange={(e) => setNicheFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  {usUkNiches.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Market
                </label>
                <select
                  value={bandOrTier}
                  onChange={(e) => setBandOrTier(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">USA + UK ({usUk100CreatorsData.length})</option>
                  <option value="USA">USA Only</option>
                  <option value="UK">UK Only</option>
                </select>
              </div>
              <div className="flex items-end gap-3 md:col-span-4">
                <label className="flex cursor-pointer items-center gap-1.5 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyHasIg}
                    onChange={(e) => setOnlyHasIg(e.target.checked)}
                    className="size-4 accent-ink"
                  />
                  Verified 100K–1M IG Only (50)
                </label>
                <label className="flex cursor-pointer items-center gap-1.5 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyDirectEmail}
                    onChange={(e) => setOnlyDirectEmail(e.target.checked)}
                    className="size-4 accent-ink"
                  />
                  Direct Email Only
                </label>
              </div>
            </>
          ) : null}

          {tab === "anim-creators" ? (
            <>
              <div className="md:col-span-4">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Content Niche
                </label>
                <select
                  value={nicheFilter}
                  onChange={(e) => setNicheFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  {animNiches.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-4">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Animation Format Fit
                </label>
                <select
                  value={bandOrTier}
                  onChange={(e) => setBandOrTier(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Animation Formats</option>
                  <option value="2D Cartoon">2D Cartoon Animation</option>
                  <option value="2D Stickman">2D Stickman Animation</option>
                  <option value="2D Explainer">2D Explainer Animation</option>
                  <option value="3D Documentary">3D Documentary Animation</option>
                  <option value="3D Horror">3D Horror Animation</option>
                  <option value="3D Cinematic">3D Cinematic Animation</option>
                  <option value="3D Character">3D Character Animation</option>
                  <option value="Animated Shorts">Animated Shorts</option>
                  <option value="Motion Graphics">Motion Graphics</option>
                  <option value="Long-Form">Long-Form Animation</option>
                  <option value="Frame-by-Frame">Frame-by-Frame Animation</option>
                </select>
              </div>
            </>
          ) : null}

          {tab === "tech-lineup" ? (
            <>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Brand Target
                </label>
                <select
                  value={brandTargetFilter}
                  onChange={(e) => setBrandTargetFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">ProtoArc + Chillblast</option>
                  <option value="ProtoArc (USA)">ProtoArc (USA)</option>
                  <option value="Chillblast (UK)">Chillblast (UK)</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Niche
                </label>
                <select
                  value={nicheFilter}
                  onChange={(e) => setNicheFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  {techLineupNiches.map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  View Consistency
                </label>
                <select
                  value={bandOrTier}
                  onChange={(e) => setBandOrTier(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All View Bands</option>
                  <option value="50K–100K Constant">50K–100K Constant</option>
                  <option value="25K–50K Rising">25K–50K Rising</option>
                  <option value="100K+ Constant">100K+ Constant</option>
                  <option value="Under 25K">Under 25K</option>
                  <option value="No Recent Long-Form">No Recent Long-Form</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Upload Cadence
                </label>
                <select
                  value={uploaderOrStatus}
                  onChange={(e) => setUploaderOrStatus(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Uploaders</option>
                  <option value="Constant (Weekly+)">Constant (Weekly+)</option>
                  <option value="Constant (Biweekly+)">Constant (Biweekly+)</option>
                  <option value="Active (Monthly)">Active (Monthly)</option>
                  <option value="Inactive (&gt;90d)">Inactive (&gt;90d)</option>
                </select>
              </div>
              <div className="flex items-end gap-2 md:col-span-1">
                <label className="flex cursor-pointer items-center gap-1 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyDirectEmail}
                    onChange={(e) => setOnlyDirectEmail(e.target.checked)}
                    className="size-3.5 accent-ink"
                  />
                  Email
                </label>
                <label className="flex cursor-pointer items-center gap-1 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyHasIg}
                    onChange={(e) => setOnlyHasIg(e.target.checked)}
                    className="size-3.5 accent-ink"
                  />
                  IG
                </label>
              </div>
            </>
          ) : null}

          {(tab === "usuk-50-100k" || tab === "protoarc-new" || tab === "protoarc-creators" || tab === "travel-creators" || tab === "new-travel") ? (
            <>
              <div className="md:col-span-3">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  {tab === "protoarc-creators" || tab === "protoarc-new" || tab === "usuk-50-100k" ? "Tech / Desk Niche" : "Travel Sub-Category"}
                </label>
                <select
                  value={nicheFilter}
                  onChange={(e) => setNicheFilter(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  {(tab === "usuk-50-100k"
                    ? usUk50to100kNiches
                    : tab === "protoarc-new"
                      ? protoarcNewNiches
                      : tab === "protoarc-creators"
                        ? protoarcNiches
                        : tab === "new-travel"
                          ? newTravelNiches
                          : travelNiches
                  ).map((n) => (
                    <option key={n} value={n}>{n}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  {tab === "new-travel"
                    ? "View Segment"
                    : tab === "travel-creators"
                      ? "View Band / Country"
                      : tab === "usuk-50-100k"
                        ? "Country"
                        : "View Band"}
                </label>
                <select
                  value={bandOrTier}
                  onChange={(e) => setBandOrTier(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">{tab === "usuk-50-100k" ? "USA & UK (All 61)" : "All View Segments"}</option>
                  {tab === "usuk-50-100k" ? (
                    <>
                      <option value="USA">USA Only</option>
                      <option value="United Kingdom">UK Only</option>
                    </>
                  ) : tab === "new-travel" ? (
                    <>
                      <option value="50K-100K">50K–100K (30)</option>
                      <option value="100K-250K">100K–250K (30)</option>
                      <option value="250K-500K">250K–500K (30)</option>
                      <option value="500K+">500K+ (30)</option>
                    </>
                  ) : (
                    <>
                      {tab === "travel-creators" ? (
                        <>
                          <option value="USA">USA Only</option>
                          <option value="Canada">Canada Only</option>
                        </>
                      ) : null}
                      <option value="50K–100K Constant">50K–100K Constant</option>
                      <option value="25K–50K Rising">25K–50K Rising</option>
                      <option value="100K+ Constant">100K+ Constant</option>
                      <option value="Under 25K">Under 25K</option>
                    </>
                  )}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Upload Cadence
                </label>
                <select
                  value={uploaderOrStatus}
                  onChange={(e) => setUploaderOrStatus(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Uploaders</option>
                  <option value="Constant (Weekly+)">Constant (Weekly+)</option>
                  <option value="Constant (Biweekly+)">Constant (Biweekly+)</option>
                  <option value="Active (Monthly)">Active (Monthly)</option>
                  <option value="Inactive (&gt;90d)">Inactive (&gt;90d)</option>
                </select>
              </div>
              <div className="flex items-end gap-3 md:col-span-2">
                <label className="flex cursor-pointer items-center gap-1.5 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyDirectEmail}
                    onChange={(e) => setOnlyDirectEmail(e.target.checked)}
                    className="size-4 accent-ink"
                  />
                  Email
                </label>
                <label className="flex cursor-pointer items-center gap-1.5 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyHasIg}
                    onChange={(e) => setOnlyHasIg(e.target.checked)}
                    className="size-4 accent-ink"
                  />
                  IG Handle
                </label>
              </div>
            </>
          ) : null}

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
                    <option key={v} value={v}>{v}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Priority Tier
                </label>
                <select
                  value={bandOrTier}
                  onChange={(e) => setBandOrTier(e.target.value)}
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
                  value={uploaderOrStatus}
                  onChange={(e) => setUploaderOrStatus(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Statuses</option>
                  <option value="Ready to Pitch">Ready to Pitch</option>
                  <option value="Portal Application">Portal Application</option>
                  <option value="LinkedIn Outreach">LinkedIn Outreach</option>
                </select>
              </div>
              <div className="flex flex-wrap items-end gap-3 md:col-span-2">
                <label className="flex cursor-pointer items-center gap-1.5 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyDirectEmail}
                    onChange={(e) => setOnlyDirectEmail(e.target.checked)}
                    className="size-4 accent-ink"
                  />
                  Email
                </label>
                <label className="flex cursor-pointer items-center gap-1.5 py-2 text-xs text-ink">
                  <input
                    type="checkbox"
                    checked={onlyHasPhone}
                    onChange={(e) => setOnlyHasPhone(e.target.checked)}
                    className="size-4 accent-ink"
                  />
                  Has Phone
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
                      e.target.value as
                        | "All"
                        | "New Travel 120"
                        | "Travel 70"
                        | "ProtoArc 50"
                        | "5 Tech Channels",
                    );
                    setRawCreatorFilter("All");
                  }}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                >
                  <option value="All">All Scanned Batches ({rawApiEvidenceData.length})</option>
                  <option value="New Travel 120">New Travel 120 (245)</option>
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
                    <option key={cr} value={cr}>{cr}</option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3">
                <label className="block text-[0.65rem] font-medium uppercase tracking-[0.12em] text-slate">
                  Signal Type
                </label>
                <select
                  value={rawSignal}
                  onChange={(e) =>
                    setRawSignal(e.target.value as "All" | "phrase" | "link/code" | "youtube-flag")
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

      {/* TAB: FACELESS AI & ANIMATED IG/TIKTOK CREATORS */}
      {tab === "faceless-ai" ? (
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 bg-paper-2/40 px-4 py-2.5 text-xs text-slate">
            <span>
              Showing <strong className="text-ink">{filteredFacelessAi.length}</strong> faceless (&ldquo;without face&rdquo;) AI video, 3D CGI &amp; animated Reels/TikTok/Shorts creators
            </span>
            <span>Email + IG/TikTok DM ready</span>
          </div>
          <div className="max-h-[720px] overflow-auto">
            <table className="w-full min-w-[1620px] border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 bg-ink text-paper">
                <tr>
                  <th className="w-12 px-3 py-3 font-medium">#</th>
                  <th className="w-44 px-3 py-3 font-medium">Creator / Page</th>
                  <th className="w-44 px-3 py-3 font-medium">Segment</th>
                  <th className="w-44 px-3 py-3 font-medium">Faceless Niche</th>
                  <th className="w-28 px-3 py-3 font-medium">Scale</th>
                  <th className="w-40 px-3 py-3 font-medium">Instagram</th>
                  <th className="w-40 px-3 py-3 font-medium">TikTok</th>
                  <th className="w-56 px-3 py-3 font-medium">Contact / Email</th>
                  <th className="w-48 px-3 py-3 font-medium">Animation Format</th>
                  <th className="w-64 px-3 py-3 font-medium">Why They Convert</th>
                  <th className="w-32 px-3 py-3 font-medium">Outreach</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredFacelessAi.map((f, idx) => {
                  const primaryEmail = extractPrimaryEmail(f.contact);
                  return (
                    <tr
                      key={f.id}
                      className={idx % 2 === 0 ? "bg-paper align-top" : "bg-paper-2/25 align-top"}
                    >
                      <td className="px-3 py-3 font-mono text-slate">{f.id}</td>
                      <td className="px-3 py-3 font-semibold text-ink">{f.name}</td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-medium ${
                            f.group.startsWith("Group 1") ? "bg-lime text-ink" : "bg-ink/5 text-slate"
                          }`}
                        >
                          {f.group.split(":")[0]}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-slate">{f.niche}</td>
                      <td className="px-3 py-3 font-mono text-ink">{f.scale}</td>
                      <td className="px-3 py-3 font-mono text-ink/85">{f.instagramHandle}</td>
                      <td className="px-3 py-3 font-mono text-ink/85">{f.tiktokHandle}</td>
                      <td className="px-3 py-3">
                        <div className="break-all font-medium text-ink">{f.contact}</div>
                        {primaryEmail ? (
                          <button
                            type="button"
                            onClick={() => copyQuick(primaryEmail, `face-em-${f.id}`)}
                            className="mt-1 inline-flex items-center gap-1 text-[0.68rem] text-slate underline-offset-4 hover:text-ink hover:underline"
                          >
                            {copiedId === `face-em-${f.id}` ? (
                              <>
                                <Check className="size-2.5" /> Copied email
                              </>
                            ) : (
                              "Copy email"
                            )}
                          </button>
                        ) : null}
                      </td>
                      <td className="px-3 py-3">
                        <span className="rounded-full bg-ink/5 px-2.5 py-0.5 text-[0.68rem] font-medium text-ink">
                          {f.formatMatch}
                        </span>
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-ink/80">{f.whyFit}</td>
                      <td className="px-3 py-3">
                        <div className="flex flex-col gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              openModal({
                                title: f.name,
                                subtitle: `${f.group} · ${f.niche}`,
                                contact: f.contact,
                                evidence: `IG: ${f.instagramHandle} | TikTok: ${f.tiktokHandle}`,
                                subject: `2 free faceless ${f.formatMatch.split("/")[0].trim()} cuts for ${f.name}`,
                                body: f.pitchBody,
                                igDm: f.dm,
                              })
                            }
                            className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-medium text-paper hover:bg-ink/85"
                          >
                            View Pitch
                          </button>
                          {primaryEmail ? (
                            <a
                              href={`mailto:${encodeURIComponent(primaryEmail)}?subject=${encodeURIComponent(
                                `2 free faceless ${f.formatMatch.split("/")[0].trim()} cuts for ${f.name}`,
                              )}&body=${encodeURIComponent(f.pitchBody)}`}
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

      {/* TAB 0: 156 US & UK MULTI-NICHE SPONSORED CREATORS */}
      {tab === "usuk-100" ? (
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 bg-paper-2/40 px-4 py-2.5 text-xs text-slate">
            <span>
              Showing <strong className="text-ink">{filteredUsUk.length}</strong> USA &amp; UK creator/influencer leads (100% direct email + @Instagram handle) ready for animation outreach
            </span>
            <span>First 2 Animations Free · Email + IG DM ready</span>
          </div>
          <div className="max-h-[720px] overflow-auto">
            <table className="w-full min-w-[1680px] border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 bg-ink text-paper">
                <tr>
                  <th className="w-12 px-3 py-3 font-medium">#</th>
                  <th className="w-44 px-3 py-3 font-medium">Creator</th>
                  <th className="w-28 px-3 py-3 font-medium">Market</th>
                  <th className="w-44 px-3 py-3 font-medium">Niche</th>
                  <th className="w-48 px-3 py-3 font-medium">IG Verification</th>
                  <th className="w-36 px-3 py-3 font-medium">Instagram</th>
                  <th className="w-56 px-3 py-3 font-medium">Contact / Email</th>
                  <th className="w-60 px-3 py-3 font-medium">Verified Recent Sponsors</th>
                  <th className="w-48 px-3 py-3 font-medium">Animation Format Match</th>
                  <th className="w-64 px-3 py-3 font-medium">Why Animation Fits</th>
                  <th className="w-32 px-3 py-3 font-medium">Pitch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredUsUk.map((u, idx) => {
                  const primaryEmail = extractPrimaryEmail(u.contact);
                  const isVerifiedIg = u.igStatus.startsWith("Verified 100K–1M IG");
                  return (
                    <tr
                      key={u.id}
                      className={idx % 2 === 0 ? "bg-paper align-top" : "bg-paper-2/25 align-top"}
                    >
                      <td className="px-3 py-3 font-mono text-slate">{u.id}</td>
                      <td className="px-3 py-3 font-semibold text-ink">{u.name}</td>
                      <td className="px-3 py-3 text-slate">{u.country}</td>
                      <td className="px-3 py-3 text-ink/85">{u.niche}</td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-medium ${
                            isVerifiedIg ? "bg-lime text-ink" : "bg-ink/5 text-slate"
                          }`}
                        >
                          {u.igFollowers}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-mono text-ink/85">{u.igHandle}</td>
                      <td className="px-3 py-3">
                        <div className="break-all font-medium text-ink">{u.contact}</div>
                        {primaryEmail ? (
                          <button
                            type="button"
                            onClick={() => copyQuick(primaryEmail, `usuk-em-${u.id}`)}
                            className="mt-1 inline-flex items-center gap-1 text-[0.68rem] text-slate underline-offset-4 hover:text-ink hover:underline"
                          >
                            {copiedId === `usuk-em-${u.id}` ? (
                              <>
                                <Check className="size-2.5" /> Copied email
                              </>
                            ) : (
                              "Copy email"
                            )}
                          </button>
                        ) : null}
                      </td>
                      <td className="px-3 py-3 text-ink/80">{u.verifiedSponsors}</td>
                      <td className="px-3 py-3">
                        <span className="rounded-full bg-ink/5 px-2.5 py-0.5 text-[0.68rem] font-medium text-ink">
                          {u.formatMatch}
                        </span>
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-ink/80">{u.whyAnimationFit}</td>
                      <td className="px-3 py-3">
                        <div className="flex flex-col gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              openModal({
                                title: u.name,
                                subtitle: `${u.country} · ${u.niche} · ${u.igFollowers}`,
                                contact: u.contact,
                                evidence: `IG: ${u.igHandle} | Verified Sponsors: ${u.verifiedSponsors}`,
                                subject: `2 free ${u.formatMatch.split("/")[0].trim()} cuts for ${u.name}`,
                                body: u.pitchBody,
                                igDm: u.igDm,
                              })
                            }
                            className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-medium text-paper hover:bg-ink/85"
                          >
                            View Pitch
                          </button>
                          {primaryEmail ? (
                            <a
                              href={`mailto:${encodeURIComponent(primaryEmail)}?subject=${encodeURIComponent(
                                `2 free custom ${u.formatMatch.split("/")[0].trim()} cuts for ${u.name}`,
                              )}&body=${encodeURIComponent(u.pitchBody)}`}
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

      {/* TAB: ANIMATION CREATORS (YOUTUBE + TIKTOK + INSTAGRAM) */}
      {tab === "anim-creators" ? (
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 bg-paper-2/40 px-4 py-2.5 text-xs text-slate">
            <span>
              Showing <strong className="text-ink">{filteredAnimCreators.length}</strong> non-animator creators across YouTube + TikTok + Instagram ranked by outsource probability
            </span>
            <span>Zero self-animators · First 2 Animations Free outreach roster</span>
          </div>
          <div className="max-h-[720px] overflow-auto">
            <table className="w-full min-w-[1620px] border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 bg-ink text-paper">
                <tr>
                  <th className="w-12 px-3 py-3 font-medium">#</th>
                  <th className="w-44 px-3 py-3 font-medium">Creator (YouTube)</th>
                  <th className="w-36 px-3 py-3 font-medium">Outsource Chance</th>
                  <th className="w-44 px-3 py-3 font-medium">Content Niche</th>
                  <th className="w-28 px-3 py-3 font-medium">YT Scale</th>
                  <th className="w-36 px-3 py-3 font-medium">TikTok Handle</th>
                  <th className="w-36 px-3 py-3 font-medium">Instagram Handle</th>
                  <th className="w-56 px-3 py-3 font-medium">Verified Collab Email</th>
                  <th className="w-48 px-3 py-3 font-medium">Best Format Match</th>
                  <th className="w-72 px-3 py-3 font-medium">Why They Will Hire HiQfluence</th>
                  <th className="w-32 px-3 py-3 font-medium">Pitch</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredAnimCreators.map((a, idx) => {
                  const primaryEmail = extractPrimaryEmail(a.email);
                  return (
                    <tr
                      key={a.id}
                      className={idx % 2 === 0 ? "bg-paper align-top" : "bg-paper-2/25 align-top"}
                    >
                      <td className="px-3 py-3 font-mono text-slate">{a.id}</td>
                      <td className="px-3 py-3 font-semibold text-ink">
                        <a
                          href={a.youtubeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          {a.creator} <ArrowUpRight className="size-3 opacity-50" />
                        </a>
                      </td>
                      <td className="px-3 py-3">
                        <span className="rounded-full bg-lime px-2.5 py-0.5 text-[0.68rem] font-semibold text-ink">
                          {a.hireChance}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-slate">{a.niche}</td>
                      <td className="px-3 py-3 font-mono text-ink">{a.scale}</td>
                      <td className="px-3 py-3 font-mono text-ink/85">{a.tiktokHandle}</td>
                      <td className="px-3 py-3 font-mono text-ink/85">{a.instagramHandle}</td>
                      <td className="px-3 py-3">
                        <div className="break-all font-medium text-ink">{a.email}</div>
                        {primaryEmail ? (
                          <button
                            type="button"
                            onClick={() => copyQuick(primaryEmail, `anim-em-${a.id}`)}
                            className="mt-1 inline-flex items-center gap-1 text-[0.68rem] text-slate underline-offset-4 hover:text-ink hover:underline"
                          >
                            {copiedId === `anim-em-${a.id}` ? (
                              <>
                                <Check className="size-2.5" /> Copied email
                              </>
                            ) : (
                              "Copy email"
                            )}
                          </button>
                        ) : null}
                      </td>
                      <td className="px-3 py-3">
                        <span className="rounded-full bg-ink/5 px-2.5 py-0.5 text-[0.68rem] font-medium text-ink">
                          {a.formatMatch}
                        </span>
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-ink/80">{a.whyHighChance}</td>
                      <td className="px-3 py-3">
                        <div className="flex flex-col gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              openModal({
                                title: a.creator,
                                subtitle: `${a.hireChance} · ${a.niche}`,
                                contact: a.email,
                                evidence: `YT: ${a.youtubeUrl} | TT: ${a.tiktokHandle} | IG: ${a.instagramHandle}`,
                                subject: `2 free custom ${a.formatMatch.split("/")[0].trim()} cuts for ${a.creator}`,
                                body: a.pitchBody,
                              })
                            }
                            className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-medium text-paper hover:bg-ink/85"
                          >
                            View Pitch
                          </button>
                          {primaryEmail ? (
                            <a
                              href={`mailto:${encodeURIComponent(primaryEmail)}?subject=${encodeURIComponent(
                                `2 free custom ${a.formatMatch.split("/")[0].trim()} cuts for ${a.creator}`,
                              )}&body=${encodeURIComponent(a.pitchBody)}`}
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

      {/* TAB 1: TECH LINEUP TOP-TO-BOTTOM (50K-100K + CONSTANT UPLOADER) */}
      {tab === "tech-lineup" ? (
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 bg-paper-2/40 px-4 py-2.5 text-xs text-slate">
            <span>
              Ranked Top-to-Bottom: <strong className="text-ink">{filteredTechLineup.length}</strong>{" "}
              Tech Creators (50K–100K Constant + Constant Uploaders prioritized first)
            </span>
            <span>Live YouTube Data API v3 long-form stats + IG &amp; Follow-Up sequence</span>
          </div>
          <div className="max-h-[720px] overflow-auto">
            <table className="w-full min-w-[1600px] border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 bg-ink text-paper">
                <tr>
                  <th className="w-12 px-3 py-3 font-medium">Rank</th>
                  <th className="w-32 px-3 py-3 font-medium">Brand</th>
                  <th className="w-44 px-3 py-3 font-medium">Creator</th>
                  <th className="w-44 px-3 py-3 font-medium">Niche</th>
                  <th className="w-36 px-3 py-3 font-medium">View Band</th>
                  <th className="w-24 px-3 py-3 font-medium">Median Views</th>
                  <th className="w-24 px-3 py-3 font-medium">Avg Views</th>
                  <th className="w-20 px-3 py-3 font-medium">50–100K</th>
                  <th className="w-36 px-3 py-3 font-medium">Upload Cadence</th>
                  <th className="w-20 px-3 py-3 font-medium">90d Ups</th>
                  <th className="w-56 px-3 py-3 font-medium">Direct Email / Contact</th>
                  <th className="w-32 px-3 py-3 font-medium">Instagram</th>
                  <th className="w-60 px-3 py-3 font-medium">Last Brand Worked With</th>
                  <th className="w-44 px-3 py-3 font-medium">Pitch &amp; Follow-Up</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredTechLineup.map((r, idx) => {
                  const email = extractPrimaryEmail(r.contact);
                  return (
                    <tr
                      key={`${r.brandTarget}-${r.name}`}
                      className={idx % 2 === 0 ? "bg-paper align-top" : "bg-paper-2/25 align-top"}
                    >
                      <td className="px-3 py-3 font-mono font-semibold text-ink">#{r.rank}</td>
                      <td className="px-3 py-3">
                        <span className="rounded-full bg-ink/5 px-2.5 py-0.5 text-[0.68rem] font-medium text-ink">
                          {r.brandTarget}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-semibold text-ink">
                        <a
                          href={r.channelUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 hover:underline"
                        >
                          {r.name} <ArrowUpRight className="size-3 opacity-50" />
                        </a>
                      </td>
                      <td className="px-3 py-3 text-slate">
                        <div className="font-medium text-ink">{r.niche}</div>
                        <div className="text-[0.68rem]">{r.subNiche}</div>
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-medium ${
                            r.viewBand === "50K–100K Constant"
                              ? "bg-lime text-ink"
                              : r.viewBand === "25K–50K Rising"
                                ? "bg-ink text-paper"
                                : "bg-ink/10 text-slate"
                          }`}
                        >
                          {r.viewBand}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-mono font-semibold text-ink">
                        {formatNum(r.medianViews)}
                      </td>
                      <td className="px-3 py-3 font-mono text-slate">
                        {formatNum(r.avgViews)}
                      </td>
                      <td className="px-3 py-3 font-mono text-ink">{r.in50to100kPct}%</td>
                      <td className="px-3 py-3 text-slate">{r.uploaderTier}</td>
                      <td className="px-3 py-3 font-mono text-ink">
                        {r.uploads90d} ({r.daysSinceLast}d)
                      </td>
                      <td className="break-all px-3 py-3 text-ink">{r.contact}</td>
                      <td className="px-3 py-3">
                        {r.igHandle ? (
                          <a
                            href={r.igUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-ink underline-offset-4 hover:underline"
                          >
                            {r.igHandle} <ArrowUpRight className="size-3 opacity-50" />
                          </a>
                        ) : (
                          <span className="text-slate/45">—</span>
                        )}
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-slate">{r.lastSponsors}</td>
                      <td className="px-3 py-3">
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              openModal(
                                {
                                  title: r.name,
                                  subtitle: `${r.brandTarget} · ${r.viewBand} · ${r.uploaderTier}`,
                                  contact: r.contact,
                                  subject: r.subject,
                                  body: r.emailBody,
                                  followUpEmail: r.followUpEmail,
                                  igDm: r.igDmFollowUp,
                                },
                                "followup",
                              )
                            }
                            className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-medium text-paper hover:bg-ink/85"
                          >
                            Follow-Up &amp; Pitch
                          </button>
                          {email ? (
                            <a
                              href={`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
                                r.subject,
                              )}&body=${encodeURIComponent(r.emailBody)}`}
                              className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-2.5 py-1 text-[0.7rem] font-medium text-ink hover:bg-lime"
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

      {/* TAB 2 & 3: NEW PROTOARC (38), NEW TRAVEL (120), TRAVEL NICHE (70) & PROTOARC SHEET (50) */}
      {(tab === "usuk-50-100k" || tab === "protoarc-new" || tab === "travel-creators" || tab === "protoarc-creators" || tab === "new-travel") ? (
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 bg-paper-2/40 px-4 py-2.5 text-xs text-slate">
            <div className="flex flex-wrap items-center gap-2">
              <span>
                Showing <strong className="text-ink">{filteredCreators.length}</strong> creators
              </span>
              {tab === "new-travel" ? (
                <div className="ml-2 flex flex-wrap gap-1.5">
                  {([
                    ["All", "All 120"],
                    ["50K-100K", "50K–100K (30)"],
                    ["100K-250K", "100K–250K (30)"],
                    ["250K-500K", "250K–500K (30)"],
                    ["500K+", "500K+ (30)"],
                  ] as const).map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setBandOrTier(val)}
                      className={`rounded-full px-2.5 py-0.5 text-[0.7rem] font-medium transition-colors ${
                        bandOrTier === val
                          ? "bg-lime text-ink"
                          : "border border-ink/15 bg-paper text-slate hover:border-ink/40"
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <span>Includes live long-form median/avg views, upload cadence, IG handle &amp; 12-mo sponsors</span>
          </div>
          <div className="max-h-[720px] overflow-auto">
            <table className="w-full min-w-[1620px] border-collapse text-left text-xs">
              <thead className="sticky top-0 z-10 bg-ink text-paper">
                <tr>
                  <th className="w-10 px-3 py-3 font-medium">#</th>
                  <th className="w-40 px-3 py-3 font-medium">Creator</th>
                  <th className="w-24 px-3 py-3 font-medium">Location</th>
                  <th className="w-44 px-3 py-3 font-medium">Niche</th>
                  <th className="w-36 px-3 py-3 font-medium">View Band</th>
                  <th className="w-24 px-3 py-3 font-medium">Median Views</th>
                  <th className="w-36 px-3 py-3 font-medium">Upload Cadence</th>
                  <th className="w-56 px-3 py-3 font-medium">Email / Contact</th>
                  <th className="w-32 px-3 py-3 font-medium">Instagram</th>
                  <th className="w-56 px-3 py-3 font-medium">
                    {tab === "protoarc-creators" || tab === "protoarc-new" || tab === "usuk-50-100k" ? "Matched SKU" : "Verified Sponsors"}
                  </th>
                  <th className="w-60 px-3 py-3 font-medium">12-Mo YouTube API Sponsors</th>
                  <th className="w-32 px-3 py-3 font-medium">Status</th>
                  <th className="w-40 px-3 py-3 font-medium">Pitch &amp; Follow-Up</th>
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
                      <td className="px-3 py-3 text-ink">
                        <div className="font-medium">{c.niche || c.category}</div>
                        {c.subNiche && c.subNiche !== c.niche ? (
                          <div className="text-[0.68rem] text-slate">{c.subNiche}</div>
                        ) : null}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-[0.68rem] font-medium ${
                            c.viewBand === "50K–100K Constant" || c.viewBand === "50K-100K"
                              ? "bg-lime text-ink"
                              : "bg-ink/10 text-slate"
                          }`}
                        >
                          {c.viewBand || "—"}
                        </span>
                      </td>
                      <td className="px-3 py-3 font-mono font-semibold text-ink">
                        {formatNum(c.medianViews)}
                      </td>
                      <td className="px-3 py-3 text-slate">
                        {c.uploaderTier || "—"} ({c.uploads90d ?? 0}/90d)
                      </td>
                      <td className="break-all px-3 py-3 text-ink">{c.contact}</td>
                      <td className="px-3 py-3">
                        {c.igHandle ? (
                          <a
                            href={`https://www.instagram.com/${c.igHandle.replace(/^@/, "")}/`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-ink underline-offset-4 hover:underline"
                          >
                            {c.igHandle} <ArrowUpRight className="size-3 opacity-50" />
                          </a>
                        ) : (
                          <span className="text-slate/45">—</span>
                        )}
                      </td>
                      <td className="px-3 py-3 leading-relaxed text-ink/85">{c.sponsor}</td>
                      <td className="px-3 py-3 leading-relaxed text-slate">
                        {c.apiSponsors12Mo || "None detected"}
                      </td>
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
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              openModal(
                                {
                                  title: c.name,
                                  subtitle: `${c.niche || c.category} · ${formatNum(c.medianViews)} med views`,
                                  contact: c.contact,
                                  subject: c.subject,
                                  body: c.emailBody,
                                  followUpEmail: c.followUpEmail,
                                  igDm: c.igDmFollowUp,
                                },
                                "initial",
                              )
                            }
                            className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-medium text-paper hover:bg-ink/85"
                          >
                            Pitch &amp; Follow-Up
                          </button>
                          {email ? (
                            <a
                              href={`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
                                c.subject,
                              )}&body=${encodeURIComponent(c.emailBody)}`}
                              className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-2.5 py-1 text-[0.7rem] font-medium text-ink hover:bg-lime"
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

      {/* TAB 4 & 5: TECH & TRAVEL BRAND LEADS */}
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
                  <th className="w-72 px-3 py-3 font-medium">Who Sponsors This Brand (Creators)</th>
                  <th className="w-72 px-3 py-3 font-medium">Marketing Team &amp; Decision-Makers</th>
                  <th className="w-32 px-3 py-3 font-medium">LinkedIn Search</th>
                  <th className="w-56 px-3 py-3 font-medium">Official Email / Portal</th>
                  <th className="w-56 px-3 py-3 font-medium">Phone Desk</th>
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
                      <td className="whitespace-pre-line px-3 py-3 font-mono text-[0.72rem] leading-relaxed text-ink">
                        {b.phone || "—"}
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
                              openModal({
                                title: b.brand,
                                subtitle: `${b.vertical} · ${b.priority}`,
                                contact: b.contact,
                                phone: b.phone,
                                team: b.decisionMakers,
                                evidence: b.evidence,
                                subject: b.subject,
                                body: b.emailBody,
                              })
                            }
                            className="rounded-full bg-ink px-2.5 py-1 text-[0.7rem] font-medium text-paper hover:bg-ink/85"
                          >
                            Team &amp; Pitch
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

      {/* TAB 6: 5 TECH CHANNELS AUDIT */}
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

      {/* TAB 7: RAW YOUTUBE API SPONSOR EVIDENCE (777 ROWS) */}
      {tab === "raw-api" ? (
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-paper">
          <div className="flex items-center justify-between border-b border-ink/10 bg-paper-2/40 px-4 py-2.5 text-xs text-slate">
            <span>
              Showing <strong className="text-ink">{filteredRawApi.length}</strong> raw YouTube API sponsor detections (last 12 months)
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
                      <a href={row.channelUrl} target="_blank" rel="noreferrer" className="hover:underline">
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

      {/* Modal Preview for Pitch, Day-4 Follow-Up & IG DM */}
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
                {preview.phone && preview.phone !== "—" ? (
                  <p className="mt-1 whitespace-pre-line font-mono text-xs text-ink">
                    Phone: {preview.phone}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="rounded-full border border-ink/20 px-3 py-1 text-xs font-medium text-ink hover:bg-ink hover:text-paper"
              >
                Close
              </button>
            </div>

            {preview.followUpEmail || preview.igDm ? (
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setModalTab("initial")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                    modalTab === "initial"
                      ? "bg-ink text-paper"
                      : "border border-ink/20 text-ink"
                  }`}
                >
                  Initial Pitch (Day 0)
                </button>
                {preview.followUpEmail ? (
                  <button
                    type="button"
                    onClick={() => setModalTab("followup")}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                      modalTab === "followup"
                        ? "bg-lime text-ink"
                        : "border border-ink/20 text-ink"
                    }`}
                  >
                    Follow-Up Bump (Day 4)
                  </button>
                ) : null}
                {preview.igDm ? (
                  <button
                    type="button"
                    onClick={() => setModalTab("ig")}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                      modalTab === "ig"
                        ? "bg-lime text-ink"
                        : "border border-ink/20 text-ink"
                    }`}
                  >
                    Instagram DM Nudge (Day 7)
                  </button>
                ) : null}
              </div>
            ) : null}

            <div className="mt-4 space-y-3">
              {preview.team || preview.evidence ? (
                <div className="grid gap-3 rounded-xl border border-ink/10 bg-paper-2/30 p-3.5 text-xs sm:grid-cols-2">
                  {preview.team ? (
                    <div>
                      <p className="font-semibold uppercase tracking-[0.08em] text-slate">
                        Marketing Team
                      </p>
                      <p className="mt-1 whitespace-pre-line leading-relaxed text-ink">
                        {preview.team}
                      </p>
                    </div>
                  ) : null}
                  {preview.evidence ? (
                    <div>
                      <p className="font-semibold uppercase tracking-[0.08em] text-slate">
                        Sponsored Creators / Proof
                      </p>
                      <p className="mt-1 leading-relaxed text-ink/85">
                        {preview.evidence}
                      </p>
                    </div>
                  ) : null}
                </div>
              ) : null}
              {modalTab === "initial" ? (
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
              ) : null}

              <pre className="max-h-[340px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-ink/10 bg-paper-2/25 p-4 font-sans text-sm leading-relaxed text-ink">
                {modalTab === "followup"
                  ? preview.followUpEmail
                  : modalTab === "ig"
                    ? preview.igDm
                    : preview.body}
              </pre>

              <div className="flex flex-wrap justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    copyQuick(
                      modalTab === "followup"
                        ? preview.followUpEmail || ""
                        : modalTab === "ig"
                          ? preview.igDm || ""
                          : preview.body,
                      "modal-body",
                    )
                  }
                  className="btn btn-lime !min-h-0 !px-5 !py-2 !text-xs"
                >
                  <span>{copiedId === "modal-body" ? "Copied!" : "Copy Text"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
