"use client";

import { useEffect, useMemo, useState } from "react";
import { creatorsData, type CreatorLead } from "@/lib/creators-data";
import {
  buildPitchFromBrief,
  defaultCepticsBrief,
  extractPrimaryEmail,
  type PitchBrief,
} from "@/lib/pitch-builder";
import { ArrowUpRight, Check } from "@/components/icons";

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

export function PitchStudioClient() {
  const [serverKeyConfigured, setServerKeyConfigured] = useState<boolean | null>(
    null,
  );
  const [sessionApiKey, setSessionApiKey] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loadingMeetings, setLoadingMeetings] = useState(false);
  const [meetingsError, setMeetingsError] = useState("");
  const [meetings, setMeetings] = useState<FirefliesMeeting[]>([]);
  const [selectedMeetingId, setSelectedMeetingId] = useState<string | null>(null);

  const [brief, setBrief] = useState<PitchBrief>(defaultCepticsBrief);

  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState<"All" | "USA" | "Canada">("All");
  const [statusFilter, setStatusFilter] = useState<
    "All" | "Ready to Pitch" | "Reveal Email on YT" | "Do Not Pitch"
  >("All");
  const [selectedId, setSelectedId] = useState<number>(creatorsData[0]?.id ?? 1);

  const [overrides, setOverrides] = useState<
    Record<number, { subject: string; body: string }>
  >({});
  const [copiedType, setCopiedType] = useState<"subject" | "body" | "csv" | null>(
    null,
  );

  useEffect(() => {
    fetch("/api/fireflies")
      .then((r) => r.json())
      .then((d: { configured?: boolean }) => {
        setServerKeyConfigured(Boolean(d.configured));
      })
      .catch(() => setServerKeyConfigured(false));
  }, []);

  const filteredCreators = useMemo(() => {
    const q = search.trim().toLowerCase();
    return creatorsData.filter((c) => {
      if (countryFilter !== "All" && c.country !== countryFilter) return false;
      if (statusFilter === "Ready to Pitch" && c.status !== "Ready to Pitch") {
        return false;
      }
      if (
        statusFilter === "Reveal Email on YT" &&
        c.status !== "Reveal Email on YT"
      ) {
        return false;
      }
      if (
        statusFilter === "Do Not Pitch" &&
        !c.status.toLowerCase().includes("do not pitch")
      ) {
        return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.focus.toLowerCase().includes(q) ||
        c.contact.toLowerCase().includes(q)
      );
    });
  }, [search, countryFilter, statusFilter]);

  const selectedCreator: CreatorLead =
    creatorsData.find((c) => c.id === selectedId) ??
    filteredCreators[0] ??
    creatorsData[0];

  const activeDraft = useMemo(() => {
    const custom = overrides[selectedCreator.id];
    if (custom) return custom;
    return buildPitchFromBrief(selectedCreator, brief);
  }, [overrides, selectedCreator, brief]);

  const primaryEmail = extractPrimaryEmail(selectedCreator.contact);

  async function loadFirefliesMeetings() {
    setLoadingMeetings(true);
    setMeetingsError("");
    try {
      const res = await fetch("/api/fireflies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey: sessionApiKey.trim() || undefined,
          keyword: keyword.trim() || undefined,
          limit: 10,
        }),
      });
      const data = (await res.json()) as {
        transcripts?: FirefliesMeeting[];
        error?: string;
      };
      if (!res.ok) {
        setMeetingsError(data.error || "Could not fetch Fireflies transcripts.");
        return;
      }
      const list = data.transcripts ?? [];
      setMeetings(list);
      if (list.length === 0) {
        setMeetingsError("Connected to Fireflies, but no matching meetings were returned.");
      }
    } catch {
      setMeetingsError("Network error while calling /api/fireflies.");
    } finally {
      setLoadingMeetings(false);
    }
  }

  function applyMeetingToBrief(meeting: FirefliesMeeting) {
    setSelectedMeetingId(meeting.id);
    const summaryText =
      meeting.shortSummary || meeting.overview || meeting.actionItems.slice(0, 2).join(" ");
    const firstSentence = summaryText.split(/(?<=[.!?])\s+/)[0]?.trim() || "";
    setBrief((prev) => ({
      ...prev,
      meetingNotes: firstSentence.slice(0, 140),
    }));
  }

  function updateDraftField(field: "subject" | "body", value: string) {
    setOverrides((prev) => ({
      ...prev,
      [selectedCreator.id]: {
        subject: field === "subject" ? value : activeDraft.subject,
        body: field === "body" ? value : activeDraft.body,
      },
    }));
  }

  function applyBriefToAll() {
    setOverrides({});
  }

  async function copyText(text: string, type: "subject" | "body") {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 1800);
    } catch {
      // Clipboard blocked in non-secure context; ignore gracefully.
    }
  }

  function exportCsv() {
    const headers = [
      "#",
      "Creator",
      "Country",
      "Category",
      "Contact",
      "Status",
      "Subject",
      "Email Body",
    ];
    const escape = (v: string | number) =>
      `"${String(v).replace(/"/g, '""')}"`;

    const rows = filteredCreators.map((c) => {
      const draft = overrides[c.id] ?? buildPitchFromBrief(c, brief);
      return [
        c.id,
        c.name,
        c.country,
        c.category,
        c.contact,
        c.status,
        draft.subject,
        draft.body,
      ]
        .map(escape)
        .join(",");
    });

    const csv = [headers.map(escape).join(","), ...rows].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Ceptics_70_Creator_Pitches.csv";
    a.click();
    URL.revokeObjectURL(url);
    setCopiedType("csv");
    setTimeout(() => setCopiedType(null), 1800);
  }

  const mailtoHref = primaryEmail
    ? `mailto:${encodeURIComponent(primaryEmail)}?subject=${encodeURIComponent(
        activeDraft.subject,
      )}&body=${encodeURIComponent(activeDraft.body)}`
    : null;

  return (
    <div className="space-y-12">
      {/* 1. Fireflies API & Campaign Brief */}
      <section className="rounded-2xl border border-ink/15 bg-paper-2/45 p-6 md:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow text-slate">01 · Fireflies API + Brief</p>
            <h2 className="display mt-3 text-[clamp(1.5rem,2.6vw,2.1rem)]">
              Pull meeting context &amp; generate pitches
            </h2>
            <p className="mt-2 max-w-[60ch] text-[0.9rem] leading-relaxed text-slate">
              Connect your Fireflies API key (either via{" "}
              <code className="rounded bg-ink/10 px-1.5 py-0.5 text-xs text-ink">
                hiqfluence-site/.env.local
              </code>{" "}
              or for this browser session only) to pull meeting transcripts and feed
              them straight into your 70 creator pitch templates.
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
              serverKeyConfigured
                ? "border-ink/20 bg-lime text-ink"
                : "border-ink/15 bg-paper text-slate"
            }`}
          >
            <span
              className={`size-2 rounded-full ${
                serverKeyConfigured ? "bg-ink" : "bg-signal"
              }`}
            />
            {serverKeyConfigured === null
              ? "Checking server env…"
              : serverKeyConfigured
                ? "FIREFLIES_API_KEY loaded from .env.local"
                : "No server key in .env.local — enter below"}
          </span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
              Fireflies API Key (session-only if not in .env.local)
            </label>
            <input
              type="password"
              value={sessionApiKey}
              onChange={(e) => setSessionApiKey(e.target.value)}
              placeholder={
                serverKeyConfigured
                  ? "Using .env.local key (optional override)"
                  : "Paste Fireflies Developer API key"
              }
              className="mt-2 w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
            />
          </div>
          <div className="md:col-span-4">
            <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
              Meeting Filter Keyword (optional)
            </label>
            <input
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="e.g. Ceptics, travel, creator"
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
              <span>
                {loadingMeetings ? "Fetching meetings…" : "Load Fireflies meetings"}
              </span>
              <ArrowUpRight className="arrow size-3.5" />
            </button>
          </div>
        </div>

        {meetingsError ? (
          <div className="mt-4 rounded-xl border border-signal/40 bg-signal/10 px-4 py-3 text-sm text-ink">
            {meetingsError}
          </div>
        ) : null}

        {meetings.length > 0 ? (
          <div className="mt-6">
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate">
              Select a Fireflies meeting to inject into brief
            </p>
            <div className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {meetings.map((m) => {
                const active = selectedMeetingId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => applyMeetingToBrief(m)}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      active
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
                      className={`mt-1.5 line-clamp-2 text-xs leading-relaxed ${
                        active ? "text-paper/75" : "text-slate"
                      }`}
                    >
                      {m.shortSummary || m.overview || "No summary text."}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Brief customizer */}
        <div className="mt-6 grid gap-4 border-t border-ink/10 pt-6 md:grid-cols-3">
          <div>
            <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
              Brand Name
            </label>
            <input
              type="text"
              value={brief.brandName}
              onChange={(e) =>
                setBrief((b) => ({ ...b, brandName: e.target.value }))
              }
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
              onChange={(e) =>
                setBrief((b) => ({ ...b, productFocus: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
              Integration Slot
            </label>
            <input
              type="text"
              value={brief.slotFormat}
              onChange={(e) =>
                setBrief((b) => ({ ...b, slotFormat: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
              Kit / Sample Offer
            </label>
            <input
              type="text"
              value={brief.kitOffer}
              onChange={(e) =>
                setBrief((b) => ({ ...b, kitOffer: e.target.value }))
              }
              className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
              Closing CTA &amp; Sign-off
            </label>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              <input
                type="text"
                value={brief.ctaLine}
                onChange={(e) =>
                  setBrief((b) => ({ ...b, ctaLine: e.target.value }))
                }
                className="col-span-2 rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
              />
              <input
                type="text"
                value={brief.senderName}
                onChange={(e) =>
                  setBrief((b) => ({ ...b, senderName: e.target.value }))
                }
                className="rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium uppercase tracking-[0.12em] text-slate">
              Fireflies Angle / Note (optional)
            </label>
            <input
              type="text"
              value={brief.meetingNotes}
              onChange={(e) =>
                setBrief((b) => ({ ...b, meetingNotes: e.target.value }))
              }
              placeholder="e.g. Q1 North America flyer campaign"
              className="mt-1.5 w-full rounded-xl border border-ink/20 bg-paper px-3 py-2 text-sm text-ink focus:border-ink focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate">
            Default Ceptics values keep your 70 handcrafted Excel hooks &amp; pitches
            verbatim. Edit any brief field above to apply a Fireflies meeting angle
            across all 69 pitchable creators.
          </p>
          <button
            type="button"
            onClick={applyBriefToAll}
            className="rounded-full border border-ink/20 bg-paper px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Reset manual edits to brief
          </button>
        </div>
      </section>

      {/* 2. 70-Creator Queue & Live Mail Composer */}
      <section className="grid gap-8 lg:grid-cols-12">
        {/* Left: Creator List */}
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow text-slate">02 · Creator Queue</p>
              <h2 className="display mt-2 text-2xl">
                {filteredCreators.length} of {creatorsData.length} creators
              </h2>
            </div>
            <button
              type="button"
              onClick={exportCsv}
              className="rounded-full border border-ink/20 px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              {copiedType === "csv" ? "Exported CSV!" : "Export CSV"}
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search creator, niche, email..."
              className="w-full rounded-xl border border-ink/20 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:border-ink focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              {(["All", "USA", "Canada"] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCountryFilter(c)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    countryFilter === c
                      ? "bg-ink text-paper"
                      : "border border-ink/15 bg-paper text-slate hover:border-ink/40"
                  }`}
                >
                  {c}
                </button>
              ))}
              {(
                [
                  "All",
                  "Ready to Pitch",
                  "Reveal Email on YT",
                  "Do Not Pitch",
                ] as const
              ).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStatusFilter(s)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    statusFilter === s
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
                  onClick={() => setSelectedId(c.id)}
                  className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                    active
                      ? "border-ink bg-ink text-paper"
                      : "border-ink/15 bg-paper hover:border-ink/40"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium">
                      #{c.id} {c.name}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[0.65rem] font-medium ${
                        isBlocked
                          ? "bg-signal/25 text-signal"
                          : active
                            ? "bg-lime text-ink"
                            : "bg-ink/5 text-slate"
                      }`}
                    >
                      {c.country} · {formatSubs(c.subscribers)}
                    </span>
                  </div>
                  <p
                    className={`mt-1 text-xs ${
                      active ? "text-paper/70" : "text-slate"
                    }`}
                  >
                    {c.category} · {email ? email : c.status}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Pitch Composer */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-ink/15 bg-paper p-6 md:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink/10 pb-5">
              <div>
                <p className="eyebrow text-slate">
                  #{selectedCreator.id} · {selectedCreator.country} ·{" "}
                  {selectedCreator.category}
                </p>
                <h3 className="display mt-2 text-2xl text-ink">
                  {selectedCreator.name}
                </h3>
                <p className="mt-1 text-xs text-slate">
                  {formatSubs(selectedCreator.subscribers)} subs ·{" "}
                  {selectedCreator.viewRange} views · Last sponsor:{" "}
                  {selectedCreator.sponsor}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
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
                {mailtoHref ? (
                  <a href={mailtoHref} className="btn btn-lime !min-h-0 !px-4 !py-1.5 !text-xs">
                    <span>Open in Mail</span>
                    <ArrowUpRight className="arrow size-3" />
                  </a>
                ) : null}
              </div>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl border border-ink/10 bg-paper-2/40 px-4 py-3 text-xs text-slate">
                <span className="font-medium text-ink">To / Route:</span>{" "}
                {selectedCreator.contact}{" "}
                <span className="ml-2 rounded bg-ink/5 px-2 py-0.5 text-[0.7rem] text-ink">
                  {selectedCreator.status}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium uppercase tracking-[0.12em] text-slate">
                    Subject Line
                  </label>
                  <button
                    type="button"
                    onClick={() => copyText(activeDraft.subject, "subject")}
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
                  value={activeDraft.subject}
                  onChange={(e) => updateDraftField("subject", e.target.value)}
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
                    onClick={() => copyText(activeDraft.body, "body")}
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
                  value={activeDraft.body}
                  onChange={(e) => updateDraftField("body", e.target.value)}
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
    </div>
  );
}
