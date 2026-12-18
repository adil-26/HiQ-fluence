"use client";

import { useEffect, useMemo, useState } from "react";
import { creatorsData, type CreatorLead } from "@/lib/creators-data";
import { newTravelCreatorsData } from "@/lib/new-travel-data";
import { protoarcCreatorsData } from "@/lib/protoarc-data";
import {
  protoarcSponsorAuditData,
  tech5AuditData,
  techBrandLeadsData,
  travelBrandLeadsData,
  type BrandLead,
} from "@/lib/brand-leads-data";
import {
  buildHarryDryFollowUp,
  buildPitchFromBrief,
  defaultCepticsBrief,
  defaultProtoarcBrief,
  defaultTechLineupBrief,
  extractPrimaryEmail,
  techLineupCreatorsData,
  type CampaignKey,
  type PitchBrief,
} from "@/lib/pitch-builder";
import { ArrowUpRight, Check } from "@/components/icons";

type StudioTab =
  | "techlineup"
  | "newtravel"
  | "protoarc"
  | "ceptics"
  | "tech-brands"
  | "travel-brands"
  | "sponsor-audits";

type FollowUpStage = "day3_bump" | "day7_proof" | "day12_breakup";

type FirefliesMeeting = {
  id: string;
  title: string;
  date: number | string | null;
  durationMinutes: number | null;
  shortSummary: string;
  overview: string;
  actionItems: string[];
  keywords: string[];
};

type AskFredThreadItem = {
  id: string;
  title: string;
  createdAt: string;
};

const CREATOR_CAMPAIGNS: Record<
  CampaignKey,
  {
    label: string;
    subtitle: string;
    csvName: string;
    creators: CreatorLead[];
    defaultBrief: PitchBrief;
  }
> = {
  techlineup: {
    label: "Tech Lineup · 65 Creators (ProtoArc USA + Chillblast UK)",
    subtitle: "Top-to-bottom ranked tech creators for Day-3 / Day-7 / Day-12 follow-up pitches",
    csvName: "Tech_65_FollowUp_Pitches.csv",
    creators: techLineupCreatorsData,
    defaultBrief: defaultTechLineupBrief,
  },
  newtravel: {
    label: "New Travel · 120 Creators (4 View Segments × 30)",
    subtitle: "Fresh US/CA/EN travel vloggers across 6 categories (50K–100K, 100K–250K, 250K–500K, 500K+)",
    csvName: "New_Travel_120_View_Segments.csv",
    creators: newTravelCreatorsData,
    defaultBrief: defaultCepticsBrief,
  },
  protoarc: {
    label: "ProtoArc · 50 Creators",
    subtitle: "USA desk setup, ergonomic & WFH creators (10K–100K view sweet spot)",
    csvName: "ProtoArc_50_Creator_Pitches.csv",
    creators: protoarcCreatorsData,
    defaultBrief: defaultProtoarcBrief,
  },
  ceptics: {
    label: "Ceptics · 70 Travel",
    subtitle: "USA & Canada travel vlog, hitchhiking, vanlife & sailing creators",
    csvName: "Ceptics_70_Creator_Pitches.csv",
    creators: creatorsData,
    defaultBrief: defaultCepticsBrief,
  },
};

const TABS: Array<{ id: StudioTab; label: string; badge: string }> = [
  { id: "techlineup", label: "Tech Lineup · Follow-Ups", badge: "65" },
  { id: "newtravel", label: "New Travel · 4 View Tiers", badge: "120" },
  { id: "protoarc", label: "ProtoArc Creators", badge: "50" },
  { id: "ceptics", label: "Ceptics Travel", badge: "70" },
  { id: "tech-brands", label: "Tech & Desk Brand Leads", badge: "48" },
  { id: "travel-brands", label: "Travel Brand Leads", badge: "18" },
  { id: "sponsor-audits", label: "1-Yr Sponsor Audits", badge: "5 + 32" },
];

const FOLLOWUP_STAGES: Array<{ id: FollowUpStage; label: string }> = [
  { id: "day3_bump", label: "Day-3 Bump" },
  { id: "day7_proof", label: "Day-7 Angle Swap" },
  { id: "day12_breakup", label: "Day-12 Breakup" },
];

function formatSubs(value: number): string {
  if (!value) return "—";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${Math.round(value / 1_000)}K`;
  return String(value);
}

function formatMeetingDate(value: number | string | null): string {
  if (!value) return "Recent meeting";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "Recent meeting";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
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

export function PitchStudioClient() {
  const [activeTab, setActiveTab] = useState<StudioTab>("techlineup");

  // Fireflies API state
  const [serverKeyConfigured, setServerKeyConfigured] = useState<boolean | null>(null);
  const [sessionApiKey, setSessionApiKey] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loadingMeetings, setLoadingMeetings] = useState(false);
  const [meetingsError, setMeetingsError] = useState("");
  const [meetings, setMeetings] = useState<FirefliesMeeting[]>([]);
  const [askfredThreads, setAskfredThreads] = useState<AskFredThreadItem[]>([]);
  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(null);
  const [writingWithFireflies, setWritingWithFireflies] = useState<string | null>(null);
  const [firefliesWriteError, setFirefliesWriteError] = useState("");
  const [followupStage, setFollowupStage] = useState<FollowUpStage>("day3_bump");
  const [batchProgress, setBatchProgress] = useState<string | null>(null);

  const [briefs, setBriefs] = useState<Record<CampaignKey, PitchBrief>>({
    techlineup: defaultTechLineupBrief,
    newtravel: defaultCepticsBrief,
    protoarc: defaultProtoarcBrief,
    ceptics: defaultCepticsBrief,
  });

  // Creator outreach filters & selection
  const [creatorSearch, setCreatorSearch] = useState("");
  const [secondaryFilter, setSecondaryFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Ready to Pitch" | "Reveal Email on YT" | "Do Not Pitch"
  >("All");
  const [selectedCreatorIds, setSelectedCreatorIds] = useState<Record<CampaignKey, number>>({
    techlineup: techLineupCreatorsData[0]?.id ?? 1,
    newtravel: newTravelCreatorsData[0]?.id ?? 1,
    protoarc: protoarcCreatorsData[0]?.id ?? 1,
    ceptics: creatorsData[0]?.id ?? 1,
  });
  const [creatorOverrides, setCreatorOverrides] = useState<
    Record<string, { subject: string; body: string }>
  >({});

  // Brand leads filters & selection
  const [brandSearch, setBrandSearch] = useState("");
  const [brandTierFilter, setBrandTierFilter] = useState<"All" | "Tier 1" | "Tier 2">("All");
  const [brandStatusFilter, setBrandStatusFilter] = useState<string>("All");
  const [selectedBrandIds, setSelectedBrandIds] = useState<
    Record<"tech-brands" | "travel-brands", number>
  >({
    "tech-brands": techBrandLeadsData[0]?.id ?? 1,
    "travel-brands": travelBrandLeadsData[0]?.id ?? 1,
  });
  const [brandOverrides, setBrandOverrides] = useState<
    Record<string, { subject: string; body: string }>
  >({});

  // Sponsor audit search & sub-view
  const [auditSearch, setAuditSearch] = useState("");
  const [auditGroup, setAuditGroup] = useState<"all" | "tech5" | "protoarc">("all");

  const [copiedType, setCopiedType] = useState<"subject" | "body" | "csv" | null>(null);

  useEffect(() => {
    fetch("/api/fireflies")
      .then((r) => r.json())
      .then((d: { configured?: boolean }) => {
        setServerKeyConfigured(Boolean(d.configured));
        try {
          const saved = window.localStorage.getItem("hiq_fireflies_key");
          if (saved) setSessionApiKey(saved);
        } catch {
          // Storage unavailable
        }
      })
      .catch(() => setServerKeyConfigured(false));
  }, []);

  function updateSessionApiKey(next: string) {
    setSessionApiKey(next);
    try {
      if (next.trim()) {
        window.localStorage.setItem("hiq_fireflies_key", next.trim());
      } else {
        window.localStorage.removeItem("hiq_fireflies_key");
      }
    } catch {
      // Storage unavailable
    }
  }

  function handleTabChange(next: StudioTab) {
    setActiveTab(next);
    setCreatorSearch("");
    setSecondaryFilter("All");
    setStatusFilter("All");
    setBrandSearch("");
    setBrandTierFilter("All");
    setBrandStatusFilter("All");
  }

  const creatorCampaignKey: CampaignKey =
    activeTab === "ceptics"
      ? "ceptics"
      : activeTab === "newtravel"
        ? "newtravel"
        : activeTab === "techlineup"
          ? "techlineup"
          : "protoarc";
  const activeCreatorCampaign = CREATOR_CAMPAIGNS[creatorCampaignKey];
  const brief = briefs[creatorCampaignKey];

  function updateBrief(updater: (prev: PitchBrief) => PitchBrief) {
    setBriefs((prev) => ({
      ...prev,
      [creatorCampaignKey]: updater(prev[creatorCampaignKey]),
    }));
  }

  const secondaryOptions =
    creatorCampaignKey === "techlineup"
      ? (["All", "ProtoArc (USA)", "Chillblast (UK)", "50K–100K Constant"] as const)
      : creatorCampaignKey === "newtravel"
        ? (["All", "50K-100K", "100K-250K", "250K-500K", "500K+"] as const)
        : creatorCampaignKey === "protoarc"
          ? (["All", "Tier 1", "Tier 2", "Tier 3"] as const)
          : (["All", "USA", "Canada"] as const);

  const filteredCreators = useMemo(() => {
    const q = creatorSearch.trim().toLowerCase();
    return activeCreatorCampaign.creators.filter((c) => {
      if (secondaryFilter !== "All") {
        if (creatorCampaignKey === "techlineup") {
          if (secondaryFilter === "50K–100K Constant") {
            if (c.viewBand !== "50K–100K Constant") return false;
          } else if (c.tier !== secondaryFilter) {
            return false;
          }
        } else if (creatorCampaignKey === "newtravel") {
          if (c.viewBand !== secondaryFilter) return false;
        } else if (creatorCampaignKey === "protoarc") {
          if (!c.category.startsWith(secondaryFilter)) return false;
        } else if (c.country !== secondaryFilter) {
          return false;
        }
      }
      if (statusFilter === "Ready to Pitch" && !c.status.toLowerCase().includes("ready")) {
        return false;
      }
      if (statusFilter === "Reveal Email on YT" && !c.status.toLowerCase().includes("reveal")) {
        return false;
      }
      if (statusFilter === "Do Not Pitch" && !c.status.toLowerCase().includes("do not pitch")) {
        return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.focus.toLowerCase().includes(q) ||
        c.sponsor.toLowerCase().includes(q) ||
        c.contact.toLowerCase().includes(q)
      );
    });
  }, [activeCreatorCampaign.creators, creatorCampaignKey, creatorSearch, secondaryFilter, statusFilter]);

  const selectedCreator: CreatorLead =
    activeCreatorCampaign.creators.find((c) => c.id === selectedCreatorIds[creatorCampaignKey]) ??
    filteredCreators[0] ??
    activeCreatorCampaign.creators[0];

  const creatorOverrideKey = `${creatorCampaignKey}:${selectedCreator.id}`;
  const activeCreatorDraft = useMemo(() => {
    const custom = creatorOverrides[creatorOverrideKey];
    if (custom) return custom;
    return buildPitchFromBrief(selectedCreator, brief, creatorCampaignKey);
  }, [creatorOverrides, creatorOverrideKey, selectedCreator, brief, creatorCampaignKey]);

  const activeBrandTab = activeTab === "travel-brands" ? "travel-brands" : "tech-brands";
  const allBrandsForTab: BrandLead[] =
    activeBrandTab === "travel-brands" ? travelBrandLeadsData : techBrandLeadsData;

  const filteredBrands = useMemo(() => {
    const q = brandSearch.trim().toLowerCase();
    return allBrandsForTab.filter((b) => {
      if (brandTierFilter !== "All" && !b.priority.startsWith(brandTierFilter)) return false;
      if (brandStatusFilter !== "All" && b.status !== brandStatusFilter) return false;
      if (!q) return true;
      return (
        b.brand.toLowerCase().includes(q) ||
        b.vertical.toLowerCase().includes(q) ||
        b.evidence.toLowerCase().includes(q) ||
        b.decisionMakers.toLowerCase().includes(q) ||
        b.contact.toLowerCase().includes(q)
      );
    });
  }, [allBrandsForTab, brandSearch, brandTierFilter, brandStatusFilter]);

  const selectedBrand: BrandLead =
    allBrandsForTab.find((b) => b.id === selectedBrandIds[activeBrandTab]) ??
    filteredBrands[0] ??
    allBrandsForTab[0];

  const brandOverrideKey = `${activeBrandTab}:${selectedBrand.id}`;
  const activeBrandDraft = brandOverrides[brandOverrideKey] ?? {
    subject: selectedBrand.subject,
    body: selectedBrand.emailBody,
  };

  const filteredTech5 = useMemo(() => {
    const q = auditSearch.trim().toLowerCase();
    if (!q) return tech5AuditData;
    return tech5AuditData.filter(
      (item) =>
        item.channel.toLowerCase().includes(q) ||
        item.sponsors.toLowerCase().includes(q) ||
        item.contact.toLowerCase().includes(q),
    );
  }, [auditSearch]);

  const filteredProtoarcAudit = useMemo(() => {
    const q = auditSearch.trim().toLowerCase();
    if (!q) return protoarcSponsorAuditData;
    return protoarcSponsorAuditData.filter(
      (item) =>
        item.creator.toLowerCase().includes(q) ||
        item.sponsors.toLowerCase().includes(q) ||
        item.contact.toLowerCase().includes(q),
    );
  }, [auditSearch]);

  async function loadFirefliesMeetings() {
    setLoadingMeetings(true);
    setMeetingsError("");
    try {
      const res = await fetch("/api/fireflies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "list",
          apiKey: sessionApiKey.trim() || undefined,
          keyword: keyword.trim() || undefined,
          limit: 10,
        }),
      });
      const data = (await res.json()) as {
        transcripts?: FirefliesMeeting[];
        askfredThreads?: AskFredThreadItem[];
        error?: string;
      };
      if (!res.ok) {
        setMeetingsError(data.error || "Could not fetch Fireflies workspace.");
        return;
      }
      const list = data.transcripts ?? [];
      const threads = data.askfredThreads ?? [];
      setMeetings(list);
      setAskfredThreads(threads);
      if (list.length === 0 && threads.length === 0) {
        setMeetingsError(
          "Connected to Fireflies, but no recorded transcripts or AskFred threads were found yet.",
        );
      }
    } catch {
      setMeetingsError("Network error while calling /api/fireflies.");
    } finally {
      setLoadingMeetings(false);
    }
  }

  async function writeEmailWithFireflies(
    targetType: "creator" | "brand",
    mode: "initial" | "followup" = "initial",
    stageOverride?: FollowUpStage,
  ) {
    const stage = stageOverride ?? followupStage;
    const busyKey = `${targetType}:${mode}`;
    setWritingWithFireflies(busyKey);
    setFirefliesWriteError("");
    const effectiveBrand =
      creatorCampaignKey === "techlineup"
        ? selectedCreator.tier?.includes("Chillblast")
          ? "Chillblast"
          : "ProtoArc"
        : brief.brandName;
    const effectiveProduct =
      creatorCampaignKey === "techlineup"
        ? selectedCreator.sponsor
        : brief.productFocus;
    try {
      const bodyPayload =
        targetType === "creator"
          ? {
            action: "write_mail",
            apiKey: sessionApiKey.trim() || undefined,
            targetType: "creator",
            mode,
            followupStage: stage,
            targetName: selectedCreator.name,
            niche: `${selectedCreator.category} (${selectedCreator.focus})`,
            brandName: effectiveBrand,
            productFocus: effectiveProduct,
            recentSponsor: selectedCreator.apiSponsors12Mo || selectedCreator.sponsor,
            originalSubject: selectedCreator.subject,
            originalBody: selectedCreator.emailBody,
            notes: brief.meetingNotes,
            fallbackSubject:
              mode === "followup"
                ? `Re: ${selectedCreator.subject.replace(/^re:\s*/i, "")}`
                : activeCreatorDraft.subject,
          }
          : {
            action: "write_mail",
            apiKey: sessionApiKey.trim() || undefined,
            targetType: "brand",
            mode,
            followupStage: stage,
            targetName: selectedBrand.brand,
            niche: selectedBrand.vertical,
            recentSponsor: selectedBrand.evidence,
            originalSubject: selectedBrand.subject,
            originalBody: selectedBrand.emailBody,
            notes: brief.meetingNotes,
            fallbackSubject:
              mode === "followup"
                ? `Re: ${selectedBrand.subject.replace(/^re:\s*/i, "")}`
                : activeBrandDraft.subject,
          };

      const res = await fetch("/api/fireflies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bodyPayload),
      });
      const data = (await res.json()) as {
        subject?: string;
        body?: string;
        needsKey?: boolean;
        error?: string;
      };
      if (!res.ok || !data.body) {
        if (data.needsKey && targetType === "creator") {
          const fallbackDraft = buildHarryDryFollowUp(
            selectedCreator,
            stage,
            creatorCampaignKey,
            brief.senderName,
          );
          setCreatorOverrides((prev) => ({
            ...prev,
            [creatorOverrideKey]: fallbackDraft,
          }));
          setFirefliesWriteError(
            "No Fireflies API key configured on this server — loaded Harry Dry copywriting draft instead (or paste your Fireflies key above to use AskFred AI).",
          );
          return;
        }
        setFirefliesWriteError(data.error || "Fireflies AskFred could not generate this draft.");
        return;
      }

      if (targetType === "creator") {
        setCreatorOverrides((prev) => ({
          ...prev,
          [creatorOverrideKey]: {
            subject: data.subject || activeCreatorDraft.subject,
            body: data.body ?? activeCreatorDraft.body,
          },
        }));
      } else {
        setBrandOverrides((prev) => ({
          ...prev,
          [brandOverrideKey]: {
            subject: data.subject || activeBrandDraft.subject,
            body: data.body ?? activeBrandDraft.body,
          },
        }));
      }
    } catch {
      setFirefliesWriteError("Network error while contacting Fireflies AskFred.");
    } finally {
      setWritingWithFireflies(null);
    }
  }

  function fillAllFollowUpsHarryDry() {
    setFirefliesWriteError("");
    const updates: Record<string, { subject: string; body: string }> = {};
    for (const c of filteredCreators) {
      if (c.status.toLowerCase().includes("do not pitch")) continue;
      updates[`${creatorCampaignKey}:${c.id}`] = buildHarryDryFollowUp(
        c,
        followupStage,
        creatorCampaignKey,
        brief.senderName,
      );
    }
    setCreatorOverrides((prev) => ({ ...prev, ...updates }));
  }

  async function writeBatchFollowUpsWithFireflies(limit = 5) {
    const candidates = filteredCreators
      .filter((c) => {
        const email = extractPrimaryEmail(c.contact);
        const key = `${creatorCampaignKey}:${c.id}`;
        return (
          Boolean(email) &&
          !c.status.toLowerCase().includes("do not pitch") &&
          !creatorOverrides[key]
        );
      })
      .slice(0, limit);

    if (candidates.length === 0) {
      setFirefliesWriteError(
        "All visible creators with emails in this filter already have custom/AskFred follow-up drafts.",
      );
      return;
    }

    setFirefliesWriteError("");
    setWritingWithFireflies("batch:followup");
    try {
      for (let idx = 0; idx < candidates.length; idx++) {
        const c = candidates[idx];
        setBatchProgress(`AskFred ${idx + 1}/${candidates.length}: ${c.name}`);
        const brandForCreator =
          creatorCampaignKey === "techlineup"
            ? c.tier?.includes("Chillblast")
              ? "Chillblast"
              : "ProtoArc"
            : brief.brandName;
        const productForCreator =
          creatorCampaignKey === "techlineup" ? c.sponsor : brief.productFocus;
        const res = await fetch("/api/fireflies", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "write_mail",
            apiKey: sessionApiKey.trim() || undefined,
            targetType: "creator",
            mode: "followup",
            followupStage,
            targetName: c.name,
            niche: `${c.category} (${c.focus})`,
            brandName: brandForCreator,
            productFocus: productForCreator,
            recentSponsor: c.apiSponsors12Mo || c.sponsor,
            originalSubject: c.subject,
            originalBody: c.emailBody,
            notes: brief.meetingNotes,
            fallbackSubject: `Re: ${c.subject.replace(/^re:\s*/i, "")}`,
          }),
        });
        const data = (await res.json()) as {
          subject?: string;
          body?: string;
          error?: string;
        };
        if (!res.ok || !data.body) {
          setFirefliesWriteError(
            data.error || `Stopped on ${c.name}: Fireflies AskFred failed.`,
          );
          break;
        }
        const key = `${creatorCampaignKey}:${c.id}`;
        setCreatorOverrides((prev) => ({
          ...prev,
          [key]: {
            subject: data.subject || `Re: ${c.subject}`,
            body: data.body ?? c.emailBody,
          },
        }));
      }
    } catch {
      setFirefliesWriteError("Network error during batch AskFred follow-up generation.");
    } finally {
      setBatchProgress(null);
      setWritingWithFireflies(null);
    }
  }

  function applyMeetingToBrief(meeting: FirefliesMeeting) {
    setSelectedMeetingId(meeting.id);
    const summaryText =
      meeting.shortSummary || meeting.overview || meeting.actionItems.slice(0, 2).join(" ");
    const firstSentence = summaryText.split(/(?<=[.!?])\s+/)[0]?.trim() || "";
    updateBrief((prev) => ({
      ...prev,
      meetingNotes: firstSentence.slice(0, 140),
    }));
  }

  async function copyText(text: string, type: "subject" | "body") {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 1800);
    } catch {
      // Clipboard blocked in non-secure context
    }
  }

  function exportCreatorsCsv() {
    const rows = filteredCreators.map((c) => {
      const draft =
        creatorOverrides[`${creatorCampaignKey}:${c.id}`] ??
        buildPitchFromBrief(c, brief, creatorCampaignKey);
      return [
        c.id,
        c.name,
        c.country,
        c.category,
        c.contact,
        c.status,
        draft.subject,
        draft.body,
      ];
    });
    downloadCsv(
      activeCreatorCampaign.csvName,
      ["#", "Creator", "Location", "Category / Tier", "Contact", "Status", "Subject", "Email Body"],
      rows,
    );
    setCopiedType("csv");
    setTimeout(() => setCopiedType(null), 1800);
  }

  function exportBrandsCsv() {
    const rows = filteredBrands.map((b) => {
      const draft = brandOverrides[`${activeBrandTab}:${b.id}`] ?? {
        subject: b.subject,
        body: b.emailBody,
      };
      return [
        b.id,
        b.brand,
        b.vertical,
        b.evidence,
        b.decisionMakers,
        b.linkedinSearchUrl,
        b.contact,
        b.priority,
        b.status,
        draft.subject,
        draft.body,
      ];
    });
    downloadCsv(
      activeBrandTab === "travel-brands"
        ? "Travel_Brand_Leads.csv"
        : "Tech_Desk_37_Brand_Leads.csv",
      [
        "#",
        "Brand",
        "Vertical",
        "Sponsored Creators & Evidence",
        "Decision-Makers",
        "LinkedIn Search",
        "Partnership Email / Portal",
        "Priority",
        "Status",
        "Subject",
        "Pitch Email",
      ],
      rows,
    );
    setCopiedType("csv");
    setTimeout(() => setCopiedType(null), 1800);
  }

  const isCreatorTab =
    activeTab === "techlineup" ||
    activeTab === "newtravel" ||
    activeTab === "protoarc" ||
    activeTab === "ceptics";
  const isBrandTab = activeTab === "tech-brands" || activeTab === "travel-brands";

  const creatorMailto = (() => {
    const email = extractPrimaryEmail(selectedCreator.contact);
    return email
      ? `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
        activeCreatorDraft.subject,
      )}&body=${encodeURIComponent(activeCreatorDraft.body)}`
      : null;
  })();

  const brandMailto = (() => {
    const email = extractPrimaryEmail(selectedBrand.contact);
    return email
      ? `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
        activeBrandDraft.subject,
      )}&body=${encodeURIComponent(activeBrandDraft.body)}`
      : null;
  })();

  return (
    <div className="space-y-10">
      {/* Navigation Tabs */}
      <section className="rounded-2xl border border-ink/15 bg-paper p-4 md:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-4">
          <div>
            <p className="eyebrow text-slate">Outreach Workspace Tabs</p>
            <p className="mt-1 text-sm text-slate">
              Switch between creator pitches, verified brand leads with LinkedIn decision-makers, and 1-year sponsor audits.
            </p>
          </div>
        </div>
        <div role="tablist" aria-label="Pitch Studio datasets" className="mt-4 flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors ${active
                  ? "bg-ink text-paper"
                  : "border border-ink/20 bg-paper text-ink hover:border-ink"
                  }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[0.65rem] ${active ? "bg-lime text-ink" : "bg-ink/5 text-slate"
                    }`}
                >
                  {tab.badge}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Fireflies API Connector (shown on creator & brand tabs) */}
      {!(activeTab === "sponsor-audits") ? (
        <section className="rounded-2xl border border-ink/15 bg-paper-2/45 p-6 md:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="eyebrow text-slate">Fireflies API + Meeting Brief</p>
              <h2 className="display mt-2 text-[clamp(1.35rem,2.3vw,1.9rem)]">
                Pull meeting context into your pitches
              </h2>
            </div>
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${serverKeyConfigured
                ? "border-ink/20 bg-lime text-ink"
                : "border-ink/15 bg-paper text-slate"
                }`}
            >
              <span
                className={`size-2 rounded-full ${serverKeyConfigured ? "bg-ink" : "bg-signal"
                  }`}
              />
              {serverKeyConfigured === null
                ? "Checking server env…"
                : serverKeyConfigured
                  ? "FIREFLIES_API_KEY loaded"
                  : "No .env.local key — enter for session"}
            </span>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-12">
            <div className="md:col-span-5">
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
                Fireflies API Key (session-only)
              </label>
              <input
                type="password"
                value={sessionApiKey}
                onChange={(e) => updateSessionApiKey(e.target.value)}
                placeholder={
                  serverKeyConfigured
                    ? "Using .env.local key (optional override)"
                    : "Paste Fireflies Developer API key (saved in browser)"
                }
                className="mt-2 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
              />
            </div>
            <div className="md:col-span-4">
              <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
                Keyword Filter (optional)
              </label>
              <input
                type="text"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="e.g. ProtoArc, ScatterVolt, Ceptics"
                className="mt-2 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
              />
            </div>
            <div className="flex items-end md:col-span-3">
              <button
                type="button"
                onClick={loadFirefliesMeetings}
                disabled={loadingMeetings}
                className="btn btn-lime w-full justify-center disabled:opacity-60"
              >
                <span>{loadingMeetings ? "Fetching…" : "Load Fireflies"}</span>
                <ArrowUpRight className="arrow size-3.5" />
              </button>
            </div>
          </div>

          {meetingsError ? (
            <div className="mt-4 rounded-xl border border-signal/40 bg-signal/10 px-4 py-3 text-sm text-ink">
              {meetingsError}
            </div>
          ) : null}

          {askfredThreads.length > 0 ? (
            <div className="mt-5 rounded-xl border border-ink/15 bg-paper p-4">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate">
                Fireflies AskFred Mail Threads ({askfredThreads.length})
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {askfredThreads.map((t) => (
                  <span
                    key={t.id}
                    className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper-2/60 px-3 py-1.5 text-xs text-ink"
                  >
                    <span className="size-1.5 rounded-full bg-ink" />
                    <span className="font-medium">{t.title}</span>
                    <span className="text-[0.68rem] text-slate">
                      {formatMeetingDate(t.createdAt)}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {meetings.length > 0 ? (
            <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {meetings.map((m) => {
                const active = selectedMeetingId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => applyMeetingToBrief(m)}
                    className={`rounded-xl border p-4 text-left transition-colors ${active
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/15 bg-paper hover:border-ink/40"
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs opacity-70">
                      <span>{formatMeetingDate(m.date)}</span>
                      {m.durationMinutes ? <span>{m.durationMinutes} min</span> : null}
                    </div>
                    <p className="mt-1.5 font-medium">{m.title}</p>
                    <p
                      className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${active ? "text-paper/75" : "text-slate"
                        }`}
                    >
                      {m.shortSummary || m.overview || "No summary text."}
                    </p>
                  </button>
                );
              })}
            </div>
          ) : null}

          {isCreatorTab ? (
            <div className="mt-6 grid gap-4 border-t border-ink/10 pt-5 md:grid-cols-3">
              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={brief.brandName}
                  onChange={(e) => updateBrief((b) => ({ ...b, brandName: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
                  Product Focus
                </label>
                <input
                  type="text"
                  value={brief.productFocus}
                  onChange={(e) => updateBrief((b) => ({ ...b, productFocus: e.target.value }))}
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
                  Fireflies Angle / Note
                </label>
                <input
                  type="text"
                  value={brief.meetingNotes}
                  onChange={(e) => updateBrief((b) => ({ ...b, meetingNotes: e.target.value }))}
                  placeholder="Optional meeting note injected into pitches"
                  className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                />
              </div>
            </div>
          ) : null}
        </section>
      ) : null}

      {/* TAB TYPE A: CREATOR OUTREACH (ProtoArc / Ceptics) */}
      {isCreatorTab ? (
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow text-slate">{activeCreatorCampaign.label}</p>
                <h2 className="display mt-2 text-2xl">
                  {filteredCreators.length} of {activeCreatorCampaign.creators.length} creators
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={fillAllFollowUpsHarryDry}
                  disabled={writingWithFireflies !== null}
                  className="rounded-full bg-ink px-3.5 py-2 text-xs font-medium text-paper transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  Fill All Follow-Ups (Harry Dry)
                </button>
                <button
                  type="button"
                  onClick={() => writeBatchFollowUpsWithFireflies(5)}
                  disabled={writingWithFireflies !== null}
                  className="rounded-full bg-lime px-3.5 py-2 text-xs font-medium text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  {batchProgress ? batchProgress : "Write Next 5 (AskFred)"}
                </button>
                <button
                  type="button"
                  onClick={exportCreatorsCsv}
                  className="rounded-full border border-ink/20 px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
                >
                  {copiedType === "csv" ? "Exported CSV!" : "Export CSV"}
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              <input
                type="search"
                value={creatorSearch}
                onChange={(e) => setCreatorSearch(e.target.value)}
                placeholder="Search creator, niche, SKU, sponsor, email..."
                className="w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
              />
              <div className="flex flex-wrap gap-2">
                {secondaryOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSecondaryFilter(opt)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${secondaryFilter === opt
                      ? "bg-ink text-paper"
                      : "border border-ink/15 bg-paper text-slate hover:border-ink/40"
                      }`}
                  >
                    {opt}
                  </button>
                ))}
                {(["All", "Ready to Pitch", "Reveal Email on YT", "Do Not Pitch"] as const)
                  .filter(
                    (s) =>
                      !((creatorCampaignKey === "protoarc" || creatorCampaignKey === "techlineup") &&
                        s === "Do Not Pitch"),
                  )
                  .map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStatusFilter(s)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${statusFilter === s
                        ? "bg-lime text-ink"
                        : "border border-ink/15 bg-paper text-slate hover:border-ink/40"
                        }`}
                    >
                      {s}
                    </button>
                  ))}
              </div>
            </div>

            <div className="mt-4 max-h-[640px] space-y-2 overflow-y-auto pr-1">
              {filteredCreators.map((c) => {
                const active = c.id === selectedCreator.id;
                const email = extractPrimaryEmail(c.contact);
                const isBlocked = c.status.toLowerCase().includes("do not pitch");
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() =>
                      setSelectedCreatorIds((prev) => ({
                        ...prev,
                        [creatorCampaignKey]: c.id,
                      }))
                    }
                    className={`w-full rounded-xl border p-3.5 text-left transition-colors ${active
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/15 bg-paper hover:border-ink/40"
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">
                        #{c.id} {c.name}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${isBlocked
                          ? "bg-signal/25 text-signal"
                          : active
                            ? "bg-lime text-ink"
                            : "bg-ink/5 text-slate"
                          }`}
                      >
                        {c.country} · {formatSubs(c.subscribers)}
                      </span>
                    </div>
                    <p className={`mt-1 text-xs ${active ? "text-paper/70" : "text-slate"}`}>
                      {c.category} · {email ? email : c.status}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-ink/15 bg-paper p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-5">
                <div>
                  <p className="eyebrow text-slate">
                    #{selectedCreator.id} · {selectedCreator.country} · {selectedCreator.category}
                  </p>
                  <h3 className="display mt-2 text-2xl text-ink">{selectedCreator.name}</h3>
                  <p className="mt-1 text-xs text-slate">
                    {formatSubs(selectedCreator.subscribers)} subs · {selectedCreator.viewRange} views ·{" "}
                    {creatorCampaignKey === "protoarc" ? "Matched SKU:" : "Last sponsor:"}{" "}
                    {selectedCreator.sponsor}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => writeEmailWithFireflies("creator", "initial")}
                    disabled={writingWithFireflies !== null}
                    className="inline-flex items-center gap-1 rounded-full border border-ink/25 bg-paper-2/70 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-50"
                  >
                    {writingWithFireflies === "creator:initial"
                      ? "Writing via AskFred…"
                      : "Write with Fireflies AskFred"}
                  </button>
                  <button
                    type="button"
                    onClick={() => writeEmailWithFireflies("creator", "followup")}
                    disabled={writingWithFireflies !== null}
                    className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-50"
                  >
                    {writingWithFireflies === "creator:followup"
                      ? "Writing Follow-Up…"
                      : "Follow-Up via AskFred"}
                  </button>
                  {selectedCreator.channelUrl ? (
                    <a
                      href={selectedCreator.channelUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1.5 text-xs font-medium text-ink hover:bg-ink hover:text-paper"
                    >
                      YouTube <ArrowUpRight className="size-3" />
                    </a>
                  ) : null}
                  {creatorMailto ? (
                    <a href={creatorMailto} className="btn btn-lime !min-h-0 !px-4 !py-1.5 !text-xs">
                      <span>Open in Mail</span>
                      <ArrowUpRight className="arrow size-3" />
                    </a>
                  ) : null}
                </div>
              </div>

              {firefliesWriteError ? (
                <div className="mt-4 rounded-xl border border-signal/40 bg-signal/10 px-4 py-2.5 text-xs text-ink">
                  {firefliesWriteError}
                </div>
              ) : null}

              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-ink/10 bg-paper-2/40 px-4 py-3 text-xs text-slate">
                  <div>
                    <span className="font-medium text-ink">To / Route:</span> {selectedCreator.contact}{" "}
                    <span className="ml-2 rounded bg-ink/5 px-2 py-0.5 text-[0.7rem] text-ink">
                      {selectedCreator.status}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-[0.72rem]">
                    {selectedCreator.viewBand ? (
                      <span className="rounded-full bg-lime px-2.5 py-0.5 font-medium text-ink">
                        {selectedCreator.viewBand} ({formatSubs(selectedCreator.medianViews ?? 0)} med)
                      </span>
                    ) : null}
                    {selectedCreator.uploaderTier ? (
                      <span>
                        Cadence: <strong className="text-ink">{selectedCreator.uploaderTier}</strong> ({selectedCreator.uploads90d ?? 0}/90d)
                      </span>
                    ) : null}
                    {selectedCreator.igHandle ? (
                      <a
                        href={`https://www.instagram.com/${selectedCreator.igHandle.replace(/^@/, "")}/`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-ink underline-offset-4 hover:underline"
                      >
                        IG: {selectedCreator.igHandle} <ArrowUpRight className="size-3" />
                      </a>
                    ) : null}
                  </div>
                </div>

                {selectedCreator.followUpEmail || selectedCreator.igDmFollowUp ? (
                  <div className="space-y-2 rounded-xl border border-ink/10 bg-paper-2/40 p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[0.68rem] font-medium uppercase tracking-[0.12em] text-slate">
                        Harry Dry Follow-Ups (Instant · Click to Load):
                      </span>
                      {FOLLOWUP_STAGES.map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() => {
                            setFollowupStage(st.id);
                            setFirefliesWriteError("");
                            const draft = buildHarryDryFollowUp(
                              selectedCreator,
                              st.id,
                              creatorCampaignKey,
                              brief.senderName,
                            );
                            setCreatorOverrides((prev) => ({
                              ...prev,
                              [creatorOverrideKey]: draft,
                            }));
                          }}
                          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${followupStage === st.id
                            ? "bg-ink text-paper"
                            : "border border-ink/15 bg-paper text-ink hover:border-ink/40"
                            }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[0.68rem] font-medium uppercase tracking-[0.12em] text-slate">
                        Quick Templates:
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCreatorOverrides((prev) => {
                            const next = { ...prev };
                            delete next[creatorOverrideKey];
                            return next;
                          })
                        }
                        className="rounded-full border border-ink/20 bg-paper px-3 py-1 text-xs font-medium text-ink hover:bg-ink hover:text-paper"
                      >
                        Initial Pitch (Day 0)
                      </button>
                      {selectedCreator.followUpEmail ? (
                        <button
                          type="button"
                          onClick={() => {
                            const lines = (selectedCreator.followUpEmail || "").split(/\n\n+/);
                            const subjLine = lines[0]?.startsWith("Subject:")
                              ? lines[0].replace(/^Subject:\s*/, "")
                              : `Re: ${activeCreatorDraft.subject}`;
                            const bodyText = lines[0]?.startsWith("Subject:")
                              ? lines.slice(1).join("\n\n")
                              : selectedCreator.followUpEmail || "";
                            setCreatorOverrides((prev) => ({
                              ...prev,
                              [creatorOverrideKey]: { subject: subjLine, body: bodyText },
                            }));
                          }}
                          className="rounded-full bg-lime px-3 py-1 text-xs font-medium text-ink hover:opacity-90"
                        >
                          Sheet Follow-Up
                        </button>
                      ) : null}
                      {selectedCreator.igDmFollowUp ? (
                        <button
                          type="button"
                          onClick={() =>
                            setCreatorOverrides((prev) => ({
                              ...prev,
                              [creatorOverrideKey]: {
                                subject: "Instagram DM Nudge (Day 7)",
                                body: selectedCreator.igDmFollowUp || "",
                              },
                            }))
                          }
                          className="rounded-full border border-ink/20 bg-paper px-3 py-1 text-xs font-medium text-ink hover:bg-ink hover:text-paper"
                        >
                          IG DM Nudge (Day 7)
                        </button>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium uppercase tracking-[0.12em] text-slate">
                      Subject Line
                    </label>
                    <button
                      type="button"
                      onClick={() => copyText(activeCreatorDraft.subject, "subject")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink underline-offset-4 hover:underline"
                    >
                      {copiedType === "subject" ? (
                        <>
                          <Check className="size-3.5" /> Copied subject
                        </>
                      ) : (
                        "Copy subject"
                      )}
                    </button>
                  </div>
                  <input
                    type="text"
                    value={activeCreatorDraft.subject}
                    onChange={(e) =>
                      setCreatorOverrides((prev) => ({
                        ...prev,
                        [creatorOverrideKey]: {
                          subject: e.target.value,
                          body: activeCreatorDraft.body,
                        },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-2.5 text-sm font-medium text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium uppercase tracking-[0.12em] text-slate">
                      Pitch Email Body
                    </label>
                    <button
                      type="button"
                      onClick={() => copyText(activeCreatorDraft.body, "body")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink underline-offset-4 hover:underline"
                    >
                      {copiedType === "body" ? (
                        <>
                          <Check className="size-3.5" /> Copied email
                        </>
                      ) : (
                        "Copy email"
                      )}
                    </button>
                  </div>
                  <textarea
                    rows={11}
                    value={activeCreatorDraft.body}
                    onChange={(e) =>
                      setCreatorOverrides((prev) => ({
                        ...prev,
                        [creatorOverrideKey]: {
                          subject: activeCreatorDraft.subject,
                          body: e.target.value,
                        },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper p-3.5 text-sm leading-relaxed text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <div className="rounded-xl border border-ink/10 bg-paper-2/40 p-4 text-xs leading-relaxed text-slate">
                  <span className="font-medium text-ink">Channel Focus:</span>{" "}
                  {selectedCreator.focus}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* TAB TYPE B: BRAND LEADS (37 Tech/Desk Brands or 7 Travel Brands) */}
      {isBrandTab ? (
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="eyebrow text-slate">
                  {activeBrandTab === "travel-brands"
                    ? "Active Travel Sponsor Brands"
                    : "Verified Tech & Desk Brand Leads"}
                </p>
                <h2 className="display mt-2 text-2xl">
                  {filteredBrands.length} of {allBrandsForTab.length} brands
                </h2>
              </div>
              <button
                type="button"
                onClick={exportBrandsCsv}
                className="rounded-full border border-ink/20 px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                {copiedType === "csv" ? "Exported CSV!" : "Export CSV"}
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              <input
                type="search"
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                placeholder="Search brand, decision-maker, creator, email..."
                className="w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
              />
              {activeBrandTab === "tech-brands" ? (
                <div className="flex flex-wrap gap-2">
                  {(["All", "Tier 1", "Tier 2"] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setBrandTierFilter(tier)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${brandTierFilter === tier
                        ? "bg-ink text-paper"
                        : "border border-ink/15 bg-paper text-slate hover:border-ink/40"
                        }`}
                    >
                      {tier}
                    </button>
                  ))}
                  {["All", "Ready to Pitch", "Portal Application", "LinkedIn Outreach"].map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setBrandStatusFilter(st)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${brandStatusFilter === st
                          ? "bg-lime text-ink"
                          : "border border-ink/15 bg-paper text-slate hover:border-ink/40"
                          }`}
                      >
                        {st}
                      </button>
                    ),
                  )}
                </div>
              ) : null}
            </div>

            <div className="mt-4 max-h-[640px] space-y-2 overflow-y-auto pr-1">
              {filteredBrands.map((b) => {
                const active = b.id === selectedBrand.id;
                const email = extractPrimaryEmail(b.contact);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() =>
                      setSelectedBrandIds((prev) => ({
                        ...prev,
                        [activeBrandTab]: b.id,
                      }))
                    }
                    className={`w-full rounded-xl border p-3.5 text-left transition-colors ${active
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/15 bg-paper hover:border-ink/40"
                      }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">
                        #{b.id} {b.brand}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${active ? "bg-lime text-ink" : "bg-ink/5 text-slate"
                          }`}
                      >
                        {b.priority.split(":")[0]}
                      </span>
                    </div>
                    <p className={`mt-1 text-xs ${active ? "text-paper/70" : "text-slate"}`}>
                      {b.vertical} · {email ? email : b.status}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-ink/15 bg-paper p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-5">
                <div>
                  <p className="eyebrow text-slate">
                    #{selectedBrand.id} · {selectedBrand.vertical} · {selectedBrand.priority}
                  </p>
                  <h3 className="display mt-2 text-2xl text-ink">{selectedBrand.brand}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => writeEmailWithFireflies("brand", "initial")}
                    disabled={writingWithFireflies !== null}
                    className="inline-flex items-center gap-1 rounded-full border border-ink/25 bg-paper-2/70 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-50"
                  >
                    {writingWithFireflies === "brand:initial"
                      ? "Writing via AskFred…"
                      : "Write with Fireflies AskFred"}
                  </button>
                  <button
                    type="button"
                    onClick={() => writeEmailWithFireflies("brand", "followup")}
                    disabled={writingWithFireflies !== null}
                    className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-50"
                  >
                    {writingWithFireflies === "brand:followup"
                      ? "Writing Follow-Up…"
                      : "Follow-Up via AskFred"}
                  </button>
                  {selectedBrand.linkedinSearchUrl ? (
                    <a
                      href={selectedBrand.linkedinSearchUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1.5 text-xs font-medium text-ink hover:bg-ink hover:text-paper"
                    >
                      LinkedIn People <ArrowUpRight className="size-3" />
                    </a>
                  ) : null}
                  {brandMailto ? (
                    <a href={brandMailto} className="btn btn-lime !min-h-0 !px-4 !py-1.5 !text-xs">
                      <span>Open in Mail</span>
                      <ArrowUpRight className="arrow size-3" />
                    </a>
                  ) : null}
                </div>
              </div>

              {firefliesWriteError ? (
                <div className="mt-4 rounded-xl border border-signal/40 bg-signal/10 px-4 py-2.5 text-xs text-ink">
                  {firefliesWriteError}
                </div>
              ) : null}

              <div className="mt-5 space-y-4">
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-ink/10 bg-paper-2/40 px-3 py-2.5">
                  <span className="text-[0.68rem] font-medium uppercase tracking-[0.12em] text-slate">
                    AskFred Follow-Up Stage:
                  </span>
                  {FOLLOWUP_STAGES.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setFollowupStage(st.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${followupStage === st.id
                        ? "bg-ink text-paper"
                        : "border border-ink/15 bg-paper text-ink hover:border-ink/40"
                        }`}
                    >
                      {st.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setBrandOverrides((prev) => {
                        const next = { ...prev };
                        delete next[brandOverrideKey];
                        return next;
                      })
                    }
                    className="ml-auto rounded-full border border-ink/20 bg-paper px-3 py-1 text-xs font-medium text-ink hover:bg-ink hover:text-paper"
                  >
                    Reset Initial Pitch
                  </button>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-ink/10 bg-paper-2/40 p-3.5 text-xs leading-relaxed text-slate">
                    <p className="font-medium uppercase tracking-[0.1em] text-ink">
                      Decision-Makers &amp; Roles
                    </p>
                    <p className="mt-1.5 whitespace-pre-line">{selectedBrand.decisionMakers}</p>
                  </div>
                  <div className="rounded-xl border border-ink/10 bg-paper-2/40 p-3.5 text-xs leading-relaxed text-slate">
                    <p className="font-medium uppercase tracking-[0.1em] text-ink">
                      Partnership Email / Portal
                    </p>
                    <p className="mt-1.5 whitespace-pre-line break-all">{selectedBrand.contact}</p>
                    <span className="mt-2 inline-block rounded bg-ink/5 px-2 py-0.5 text-[0.7rem] text-ink">
                      {selectedBrand.status}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-ink/10 bg-paper-2/40 p-3.5 text-xs leading-relaxed text-slate">
                  <span className="font-medium text-ink">Verified 2025–2026 Evidence:</span>{" "}
                  {selectedBrand.evidence}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium uppercase tracking-[0.12em] text-slate">
                      Agency Pitch Subject Line
                    </label>
                    <button
                      type="button"
                      onClick={() => copyText(activeBrandDraft.subject, "subject")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink underline-offset-4 hover:underline"
                    >
                      {copiedType === "subject" ? (
                        <>
                          <Check className="size-3.5" /> Copied subject
                        </>
                      ) : (
                        "Copy subject"
                      )}
                    </button>
                  </div>
                  <input
                    type="text"
                    value={activeBrandDraft.subject}
                    onChange={(e) =>
                      setBrandOverrides((prev) => ({
                        ...prev,
                        [brandOverrideKey]: {
                          subject: e.target.value,
                          body: activeBrandDraft.body,
                        },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-2.5 text-sm font-medium text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-medium uppercase tracking-[0.12em] text-slate">
                      Ready-to-Send Agency Pitch
                    </label>
                    <button
                      type="button"
                      onClick={() => copyText(activeBrandDraft.body, "body")}
                      className="inline-flex items-center gap-1 text-xs font-medium text-ink underline-offset-4 hover:underline"
                    >
                      {copiedType === "body" ? (
                        <>
                          <Check className="size-3.5" /> Copied email
                        </>
                      ) : (
                        "Copy email"
                      )}
                    </button>
                  </div>
                  <textarea
                    rows={10}
                    value={activeBrandDraft.body}
                    onChange={(e) =>
                      setBrandOverrides((prev) => ({
                        ...prev,
                        [brandOverrideKey]: {
                          subject: activeBrandDraft.subject,
                          body: e.target.value,
                        },
                      }))
                    }
                    className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper p-3.5 text-sm leading-relaxed text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* TAB TYPE C: 1-YEAR SPONSOR AUDITS (5 Tech Channels + 22 ProtoArc Creators) */}
      {activeTab === "sponsor-audits" ? (
        <section className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="eyebrow text-slate">Dec 2025 – Dec 2026 Sponsor Audit</p>
              <h2 className="display mt-2 text-2xl">
                5 Tech Channels &amp; 32 ProtoArc Creators
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={auditSearch}
                onChange={(e) => setAuditSearch(e.target.value)}
                placeholder="Filter by creator, brand, or code..."
                className="w-64 rounded-xl border border-ink/20 bg-paper px-3.5 py-2 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
              />
              {(
                [
                  { id: "all", label: "All (37)" },
                  { id: "tech5", label: "5 Tech Channels" },
                  { id: "protoarc", label: "32 ProtoArc Creators" },
                ] as const
              ).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setAuditGroup(g.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${auditGroup === g.id
                    ? "bg-ink text-paper"
                    : "border border-ink/15 bg-paper text-slate hover:border-ink/40"
                    }`}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {auditGroup !== "protoarc" ? (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-ink">
                Toasty Bros + ScatterVolt + Fluxphy + TechSource + Linus Tech Tips
              </h3>
              <div className="grid gap-4 md:grid-cols-2">
                {filteredTech5.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-ink/15 bg-paper p-5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium uppercase tracking-[0.1em] text-slate">
                          #{item.id} · {item.scale}
                        </p>
                        <h4 className="display mt-1 text-xl text-ink">{item.channel}</h4>
                      </div>
                      <a
                        href={item.youtubeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1 text-xs font-medium text-ink hover:bg-ink hover:text-paper"
                      >
                        YouTube <ArrowUpRight className="size-3" />
                      </a>
                    </div>
                    <p className="mt-2 rounded-lg bg-paper-2/60 px-3 py-2 text-xs text-ink">
                      <span className="font-medium">Creator Contact:</span> {item.contact}
                    </p>
                    <p className="mt-3 whitespace-pre-line text-xs leading-relaxed text-slate">
                      {item.sponsors}
                    </p>
                    <p className="mt-3 text-[0.7rem] text-slate/70">
                      Source: {item.sources}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ) : null}

          {auditGroup !== "tech5" ? (
            <div className="space-y-4">
              <h3 className="font-display text-lg font-semibold text-ink">
                ProtoArc Creators — Verified Past 1-Year Sponsors ({filteredProtoarcAudit.length})
              </h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredProtoarcAudit.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-ink/15 bg-paper p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-slate">
                        #{item.id} · {item.viewRange}
                      </span>
                      <span className="rounded-full bg-lime px-2.5 py-0.5 text-[0.65rem] font-medium text-ink">
                        Verified 2026
                      </span>
                    </div>
                    <h4 className="display mt-1.5 text-lg text-ink">{item.creator}</h4>
                    <p className="mt-1.5 break-all text-xs font-medium text-ink/80">
                      {item.contact}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-slate">
                      {item.sponsors}
                    </p>
                    <p className="mt-3 text-[0.7rem] text-slate/70">
                      Source: {item.source}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      ) : null}
    </div>
  );
}
