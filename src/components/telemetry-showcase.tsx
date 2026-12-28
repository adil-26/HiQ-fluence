"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/icons";

const runList = [
  {
    id: "hiq_logo_anim",
    label: "hiq_logo_anim",
    sub: "AI + After Effects",
    status: "emerald",
    headline: "AI-Accelerated Logo Animation for HiQfluence",
    summary:
      "Created a brand and logo animation system for HiQfluence using AI and After Effects, balancing speed and quality.",
    metricA: "48h Turnaround",
    metricB: "4K Master",
    pointLabel: "FRAME 04",
    matchVal: "94.2%",
    deltaVal: "+18.4%",
  },
  {
    id: "toasty_bros_pc",
    label: "toasty_bros_pc",
    sub: "PC Hardware · US",
    status: "emerald",
    headline: "Toasty Bros Hardware Sponsorship",
    summary:
      "Verified PC hardware campaign matching mid-roll product placement directly with custom rig builders.",
    metricA: "Median Vetted",
    metricB: "100% On-Time",
    pointLabel: "DAY 07",
    matchVal: "88.4%",
    deltaVal: "+14.2%",
  },
  {
    id: "ai_labs_saas",
    label: "ai_labs_saas",
    sub: "AI Tools · UK/US",
    status: "emerald",
    headline: "AI Labs Product Walkthroughs",
    summary:
      "Screen-first workflow integrations turning skeptical tech viewers into active trial signups.",
    metricA: "1-Page Brief",
    metricB: "UTM Verified",
    pointLabel: "WEEK 02",
    matchVal: "84.6%",
    deltaVal: "+12.8%",
  },
  {
    id: "anim_trial_02",
    label: "anim_trial_02",
    sub: "Creator · 2 Free",
    status: "sky",
    headline: "First 2 Animations Free Studio",
    summary:
      "Retention-focused 2D Stickman, 3D Cinematic, Horror & Motion cuts delivered free on your upload.",
    metricA: "$0 Deposit",
    metricB: "12 Styles",
    pointLabel: "MIN 03:00",
    matchVal: "91.0%",
    deltaVal: "+22.1%",
  },
] as const;

type TabKey = "Overview" | "Animation" | "Metrics" | "Routing" | "iPhone UI";
const tabs: TabKey[] = ["Overview", "Animation", "Metrics", "Routing", "iPhone UI"];

export function VeyraActionBar() {
  const [mode, setMode] = useState<"brand" | "creator">("brand");

  return (
    <div className="telemetry-card mx-auto mt-7 w-full max-w-2xl rounded-2xl p-3 sm:p-3.5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1.5 rounded-xl bg-black/40 p-1 text-xs">
          <button
            type="button"
            onClick={() => setMode("brand")}
            className={`rounded-lg px-3 py-1.5 font-medium transition ${
              mode === "brand"
                ? "bg-emerald-400/20 text-[#6ee7b7] ring-1 ring-emerald-400/35"
                : "text-paper/55 hover:text-paper"
            }`}
          >
            For Brands
          </button>
          <button
            type="button"
            onClick={() => setMode("creator")}
            className={`rounded-lg px-3 py-1.5 font-medium transition ${
              mode === "creator"
                ? "bg-emerald-400/20 text-[#6ee7b7] ring-1 ring-emerald-400/35"
                : "text-paper/55 hover:text-paper"
            }`}
          >
            For Creators (2 Free)
          </button>
        </div>

        <div className="flex flex-1 items-center justify-between gap-3 px-1 text-left sm:justify-end">
          <div className="min-w-0">
            <p className="truncate font-mono text-[0.65rem] uppercase tracking-[0.12em] text-paper/45">
              {mode === "brand" ? "US & UK Shortlist" : "12 Animation Styles"}
            </p>
            <p className="truncate text-xs font-medium text-paper">
              {mode === "brand"
                ? "48h vetted creator shortlist"
                : "First 2 animations free ($0)"}
            </p>
          </div>
          <Link
            href={mode === "brand" ? "/contact" : "/contact?role=creator"}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#6ee7b7] px-3.5 py-2 text-xs font-bold text-[#050a08] transition hover:brightness-105"
          >
            <span>{mode === "brand" ? "Get Shortlist" : "Claim 2 Free"}</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function TabbedTelemetryConsole({
  initialTab = "Overview",
}: {
  initialTab?: TabKey;
}) {
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);
  const [selectedId, setSelectedId] = useState<(typeof runList)[number]["id"]>(
    initialTab === "Animation" ? "hiq_logo_anim" : "hiq_logo_anim",
  );
  const activeRun = runList.find((r) => r.id === selectedId) ?? runList[0];

  return (
    <div className="telemetry-panel mx-auto mt-10 w-full max-w-[1040px] overflow-hidden rounded-2xl text-left">
      <div className="grid md:grid-cols-12">
        {/* Left Sidebar — TRAINING RUNS style */}
        <aside className="border-b border-white/[0.08] bg-black/25 md:col-span-3 md:border-b-0 md:border-r">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
            <span className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-paper/55">
              ACTIVE WORKFLOWS
            </span>
            <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[0.6rem] text-paper/60">
              ALL ▾
            </span>
          </div>

          <div className="space-y-1 p-2.5">
            {runList.map((run) => {
              const isSelected = run.id === selectedId;
              return (
                <button
                  key={run.id}
                  type="button"
                  onClick={() => setSelectedId(run.id)}
                  className={`flex w-full items-start justify-between rounded-lg px-3 py-2 text-left transition ${
                    isSelected
                      ? "bg-white/[0.06] ring-1 ring-white/15"
                      : "hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs font-medium text-paper">
                      {run.label}
                    </p>
                    <p className="truncate font-mono text-[0.64rem] text-paper/45">
                      {run.sub}
                    </p>
                  </div>
                  <span
                    className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                      run.status === "emerald" ? "bg-[#6ee7b7]" : "bg-sky-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="border-t border-white/[0.08] p-3">
            <Link
              href={activeTab === "Animation" ? "/contact?role=creator" : "/contact"}
              className="flex w-full items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] py-2 font-mono text-[0.66rem] font-semibold tracking-[0.1em] text-paper/75 transition hover:border-emerald-400/40 hover:text-[#6ee7b7]"
            >
              + NEW REQUEST
            </Link>
          </div>
        </aside>

        {/* Right Main Console */}
        <div className="flex flex-col justify-between md:col-span-9">
          {/* Top Tabs Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5 sm:px-5">
            <div className="flex flex-wrap items-center gap-4 text-xs">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative py-1 font-medium transition ${
                    activeTab === tab
                      ? "text-paper"
                      : "text-paper/45 hover:text-paper/80"
                  }`}
                >
                  {tab}
                  {activeTab === tab ? (
                    <span className="absolute -bottom-[11px] left-0 right-0 h-[1.5px] bg-[#6ee7b7]" />
                  ) : null}
                </button>
              ))}
            </div>

            <div className="hidden items-center gap-2 font-mono text-[0.62rem] text-paper/55 sm:flex">
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5">
                {activeRun.metricA}
              </span>
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[#6ee7b7]">
                {activeRun.metricB}
              </span>
            </div>
          </div>

          {/* Center Dynamic Panel Content */}
          <div className="p-4 sm:p-6">
            {activeTab === "iPhone UI" ? (
              <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                <div className="max-w-sm space-y-2">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
                    ● MOBILE PREVIEW
                  </p>
                  <h3 className="text-lg font-semibold text-paper">
                    {activeRun.headline}
                  </h3>
                  <p className="text-xs leading-relaxed text-paper/60">
                    {activeRun.summary}
                  </p>
                </div>

                <div className="iphone-bezel w-full max-w-[270px]">
                  <div className="iphone-screen p-4 text-left">
                    <div className="flex items-center justify-between text-[0.62rem] font-semibold text-paper/80">
                      <span>9:41</span>
                      <div className="h-4 w-16 rounded-full bg-black ring-1 ring-white/10" />
                      <span>5G</span>
                    </div>
                    <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#6ee7b7]">
                      HiQfluence Studio
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-paper">
                      {activeRun.label}
                    </p>
                    <div className="telemetry-subcard mt-3 rounded-xl p-2.5">
                      <p className="font-mono text-[0.6rem] text-paper/50">STATUS</p>
                      <p className="mt-0.5 text-xs font-medium text-[#6ee7b7]">
                        {activeRun.metricA} · {activeRun.metricB}
                      </p>
                    </div>
                    <Link
                      href="/contact"
                      className="mt-4 block w-full rounded-lg bg-[#6ee7b7] py-2 text-center font-mono text-[0.7rem] font-bold text-[#050a08]"
                    >
                      OPEN REQUEST
                    </Link>
                  </div>
                </div>
              </div>
            ) : activeTab === "Animation" ? (
              <div className="grid gap-5 md:grid-cols-12 md:items-center">
                {/* Live AI + After Effects Logo Animation Preview */}
                <div className="telemetry-card relative flex flex-col items-center justify-center overflow-hidden rounded-xl p-6 md:col-span-5">
                  <div className="relative flex size-24 items-center justify-center">
                    <svg viewBox="0 0 96 96" className="size-24">
                      <circle
                        cx="48"
                        cy="48"
                        r="38"
                        stroke="rgba(110,231,183,0.22)"
                        strokeWidth="1.5"
                        fill="none"
                      />
                      <g className="orbit-spin">
                        <circle cx="48" cy="10" r="3" fill="#6ee7b7" />
                      </g>
                      <g className="logo-pulse">
                        <rect
                          x="28"
                          y="28"
                          width="40"
                          height="40"
                          rx="11"
                          fill="#0b1512"
                          stroke="#6ee7b7"
                          strokeWidth="1.75"
                        />
                        <path
                          d="M38 38V58M58 38V58M38 48H58"
                          stroke="#ffffff"
                          strokeWidth="3.2"
                          strokeLinecap="round"
                        />
                      </g>
                    </svg>
                  </div>
                  <p className="mt-3 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
                    AI + AFTER EFFECTS LOOP
                  </p>
                </div>

                {/* Exact Contra-style Showcase Card Copy */}
                <div className="space-y-3 md:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[0.64rem] text-[#6ee7b7]">
                    FEATURED MOTION SPEC
                  </span>
                  <h3 className="text-lg font-semibold leading-snug text-paper sm:text-xl">
                    AI-Accelerated Logo Animation for HiQfluence
                  </h3>
                  <p className="text-sm leading-relaxed text-paper/65">
                    Created a brand and logo animation system for HiQfluence using AI
                    and After Effects, balancing speed and quality—plus 12 YouTube
                    formats starting with your first 2 animations free.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1 font-mono text-[0.65rem] text-paper/70">
                    <span className="telemetry-subcard rounded px-2.5 py-1">
                      AI STORYBOARDING
                    </span>
                    <span className="telemetry-subcard rounded px-2.5 py-1">
                      AFTER EFFECTS MASTER
                    </span>
                    <span className="telemetry-subcard rounded px-2.5 py-1 text-[#6ee7b7]">
                      FIRST 2 CUTS FREE
                    </span>
                  </div>
                </div>
              </div>
            ) : activeTab === "Metrics" ? (
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="telemetry-subcard rounded-xl p-4">
                  <p className="font-mono text-[0.64rem] text-paper/50">
                    VETTING RULE
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-paper">
                    Last 12 Long-Form Median
                  </p>
                  <p className="mt-1 text-xs text-paper/60">
                    Strips out one-hit viral spikes before pricing slots.
                  </p>
                </div>
                <div className="telemetry-subcard rounded-xl p-4">
                  <p className="font-mono text-[0.64rem] text-paper/50">
                    SPONSOR AUDIT
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-[#6ee7b7]">
                    12-Mo Description Scan
                  </p>
                  <p className="mt-1 text-xs text-paper/60">
                    Repeat brand renewals verify real buyer clicks.
                  </p>
                </div>
                <div className="telemetry-subcard rounded-xl p-4">
                  <p className="font-mono text-[0.64rem] text-paper/50">
                    VERIFIED WORK
                  </p>
                  <p className="mt-1.5 text-lg font-semibold text-paper">
                    Toasty Bros & AI Labs
                  </p>
                  <p className="mt-1 text-xs text-paper/60">
                    Alongside multi-genre US & UK creator sprints.
                  </p>
                </div>
              </div>
            ) : activeTab === "Routing" ? (
              <div className="telemetry-subcard flex flex-col justify-between gap-4 rounded-xl p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[0.65rem] text-[#6ee7b7]">
                    {activeRun.label} · WORKFLOW ROUTE
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-paper">
                    {activeRun.headline}
                  </h3>
                  <p className="mt-1 max-w-md text-xs text-paper/60">
                    {activeRun.summary}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="shrink-0 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2 font-mono text-xs font-semibold text-paper transition hover:border-emerald-400/40 hover:text-[#6ee7b7]"
                >
                  RUN BRIEF →
                </Link>
              </div>
            ) : (
              /* Overview Dual-Curve Telemetry Chart matching screenshot 2 */
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.68rem]">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 text-paper/80">
                      <span className="h-0.5 w-3 bg-[#6ee7b7]" />
                      Match {activeRun.matchVal}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-paper/80">
                      <span className="h-0.5 w-3 bg-[#818cf8]" />
                      Drop Risk 0.18
                    </span>
                  </div>
                  <span className="text-paper/45">SMOOTHING 0.60 · NORMALIZED</span>
                </div>

                {/* Chart + Floating Tooltip + Brand Motion Banner */}
                <div className="relative mt-4">
                  <svg
                    viewBox="0 0 680 185"
                    className="h-44 w-full overflow-visible sm:h-48"
                    aria-hidden="true"
                  >
                    <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
                      <line x1="0" y1="30" x2="680" y2="30" />
                      <line x1="0" y1="75" x2="680" y2="75" />
                      <line x1="0" y1="120" x2="680" y2="120" />
                      <line x1="0" y1="165" x2="680" y2="165" />
                    </g>

                    {/* Descending Risk Line */}
                    <path
                      d="M15 24 C120 42, 230 62, 340 80 C450 98, 560 112, 665 124"
                      fill="none"
                      stroke="#818cf8"
                      strokeWidth="1.8"
                    />

                    {/* Ascending Match / Retention Line */}
                    <path
                      d="M15 154 C95 142, 165 124, 240 114 C320 104, 390 88, 470 72 C535 58, 595 52, 665 44 L665 165 L15 165 Z"
                      fill="rgba(110,231,183,0.08)"
                    />
                    <path
                      d="M15 154 C95 142, 165 124, 240 114 C320 104, 390 88, 470 72 C535 58, 595 52, 665 44"
                      fill="none"
                      stroke="#6ee7b7"
                      strokeWidth="2.1"
                    />

                    {/* Vertical Crosshair */}
                    <line
                      x1="540"
                      y1="10"
                      x2="540"
                      y2="165"
                      stroke="rgba(255,255,255,0.18)"
                    />
                    <circle
                      cx="540"
                      cy="57"
                      r="5"
                      fill="#050a08"
                      stroke="#6ee7b7"
                      strokeWidth="2.4"
                    />
                    <circle cx="540" cy="110" r="3.5" fill="#818cf8" />
                  </svg>

                  {/* Floating Dark Telemetry Tooltip */}
                  <div className="telemetry-card absolute right-[24%] top-4 hidden rounded-lg px-3 py-2 font-mono text-[0.66rem] shadow-2xl sm:block">
                    <p className="text-paper/50">{activeRun.pointLabel}</p>
                    <p className="mt-1 flex items-center gap-3 text-paper">
                      <span>Match</span>
                      <span className="text-[#6ee7b7]">{activeRun.matchVal}</span>
                      <span className="text-[#6ee7b7]">{activeRun.deltaVal}</span>
                    </p>
                  </div>
                </div>

                {/* Compact Selected Run Caption */}
                <div className="telemetry-subcard mt-3 flex flex-col justify-between gap-2 rounded-lg px-3.5 py-2.5 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-paper">
                      {activeRun.headline}
                    </p>
                    <p className="truncate text-[0.72rem] text-paper/55">
                      {activeRun.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("Animation")}
                    className="shrink-0 font-mono text-[0.66rem] font-semibold text-[#6ee7b7] hover:underline"
                  >
                    WATCH MOTION →
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Bottom 5-Metric Strip matching screenshot 2 */}
          <div className="grid grid-cols-2 gap-px border-t border-white/[0.08] bg-white/[0.08] sm:grid-cols-5">
            <div className="bg-[#080c0b] px-4 py-3">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-paper/45">
                SHORTLIST SLA
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-paper">
                48 Hours <span className="text-[0.62rem] text-[#6ee7b7]">SLA</span>
              </p>
            </div>
            <div className="bg-[#080c0b] px-4 py-3">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-paper/45">
                MEDIAN FLOOR
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-paper">
                50K–500K+
              </p>
            </div>
            <div className="bg-[#080c0b] px-4 py-3">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-paper/45">
                ANIMATION TRIAL
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#6ee7b7]">
                2 Free <span className="text-[0.62rem] text-paper/55">12 STYLES</span>
              </p>
            </div>
            <div className="bg-[#080c0b] px-4 py-3">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-paper/45">
                VERIFIED WORK
              </p>
              <p className="mt-1 truncate font-mono text-sm font-semibold text-paper">
                Toasty Bros
              </p>
            </div>
            <div className="col-span-2 bg-[#080c0b] px-4 py-3 sm:col-span-1">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.1em] text-paper/45">
                MARKETS
              </p>
              <p className="mt-1 font-mono text-sm font-semibold text-paper">
                US & UK <span className="text-[0.62rem] text-paper/55">+ AI LABS</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const matrixRows = ["ch1", "ch2", "ch3", "ch4"];

export function FigTechnicalCards() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* FIG. 01 — Creator Vetting Matrix Card */}
      <article className="telemetry-card flex flex-col justify-between overflow-hidden rounded-2xl text-left">
        <div className="relative p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.68rem] tracking-[0.12em] text-paper/50">
              FIG. 01
            </span>
          </div>

          <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-block rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.64rem] text-paper/75">
                AUDITED 12 / 15 UPLOADS
              </div>
              <div className="h-1 w-32 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-4/5 bg-[#6ee7b7]" />
              </div>
            </div>

            {/* Floating Mini Chart Card matching FIG. 03 */}
            <div className="telemetry-panel w-44 rounded-xl p-3">
              <div className="flex items-center justify-between font-mono text-[0.58rem] text-paper/50">
                <span>MEDIAN MATCH</span>
                <span className="size-1.5 rounded-full bg-[#6ee7b7]" />
              </div>
              <p className="mt-1 font-mono text-lg font-semibold text-paper">
                0.842 <span className="text-[0.64rem] text-[#6ee7b7]">+18.4%</span>
              </p>
              <svg viewBox="0 0 140 34" className="mt-1.5 h-7 w-full" aria-hidden="true">
                <path
                  d="M2 28 L32 24 L62 20 L92 14 L138 6"
                  fill="none"
                  stroke="#6ee7b7"
                  strokeWidth="1.8"
                />
                <circle cx="138" cy="6" r="2.5" fill="#6ee7b7" />
              </svg>
            </div>
          </div>

          {/* Rank Placement Matrix Grid */}
          <div className="mt-4 space-y-1.5">
            {matrixRows.map((row, rIdx) => (
              <div key={row} className="flex items-center gap-2">
                <span className="w-7 font-mono text-[0.62rem] text-paper/45">
                  {row}
                </span>
                <div className="grid flex-1 grid-cols-12 gap-1">
                  {Array.from({ length: 12 }).map((_, cIdx) => {
                    const lit = rIdx === 1 && cIdx >= 2 && cIdx <= 8;
                    const soft = rIdx === 2 && cIdx >= 4 && cIdx <= 6;
                    return (
                      <span
                        key={cIdx}
                        className={`h-3.5 rounded-[3px] ${
                          lit
                            ? "bg-[#6ee7b7] shadow-[0_0_8px_rgba(110,231,183,0.45)]"
                            : soft
                              ? "bg-emerald-400/25"
                              : "bg-white/[0.06]"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[0.62rem] text-paper/45">
            <span>50K–500K+ MEDIAN · US & UK</span>
            <span className="text-[#6ee7b7]">TOASTY BROS · AI LABS</span>
          </div>
        </div>

        <div className="border-t border-white/[0.08] bg-black/25 p-5 sm:p-6">
          <p className="font-mono text-[0.65rem] tracking-[0.12em] text-[#6ee7b7]">
            ● 01 / INFLUENCER MARKETING
          </p>
          <h3 className="mt-2 text-lg font-semibold text-paper">
            Median-view vetting at scale.
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-paper/60">
            We audit 12-month median views, past sponsors, and direct creator inboxes
            to hand your team a verified shortlist in 48 hours.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-paper/85 transition hover:border-emerald-400/40 hover:text-[#6ee7b7]"
          >
            GET SHORTLIST &gt;
          </Link>
        </div>
      </article>

      {/* FIG. 02 — Campaign & Logo Animation Gateway Card */}
      <article className="telemetry-card flex flex-col justify-between overflow-hidden rounded-2xl text-left">
        <div className="relative p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[0.68rem] tracking-[0.12em] text-paper/50">
              FIG. 02
            </span>
            <div className="flex items-center gap-2 font-mono text-[0.62rem]">
              <span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[#6ee7b7]">
                ● 48h turnaround
              </span>
              <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 text-paper/75">
                AI + AFTER EFFECTS
              </span>
            </div>
          </div>

          {/* Node Gateway Diagram matching FIG. 04 */}
          <div className="relative mt-5 grid grid-cols-3 items-center gap-2 font-mono text-[0.62rem]">
            <div className="space-y-2">
              <div className="telemetry-subcard rounded-md px-2.5 py-1.5 text-paper/75">
                ● brand brief
              </div>
              <div className="telemetry-subcard rounded-md px-2.5 py-1.5 text-paper/75">
                ● voiceover
              </div>
              <div className="telemetry-subcard rounded-md px-2.5 py-1.5 text-paper/55">
                ● sample kit
              </div>
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="rounded-lg border border-emerald-400/35 bg-emerald-400/[0.08] px-3 py-2.5 text-center shadow-[0_0_24px_rgba(110,231,183,0.12)]">
                <p className="font-semibold text-[#6ee7b7]">HIQFLUENCE CORE</p>
                <p className="mt-0.5 text-[0.55rem] text-paper/55">
                  vet · animate · ship
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="telemetry-subcard flex items-center justify-between rounded-md px-2.5 py-1.5">
                <span className="text-[#6ee7b7]">● sprint-01</span>
                <span className="text-[#6ee7b7]">Live</span>
              </div>
              <div className="telemetry-subcard flex items-center justify-between rounded-md px-2.5 py-1.5">
                <span className="text-sky-300">● 2-free-cut</span>
                <span className="text-paper/65">$0</span>
              </div>
              <div className="telemetry-subcard flex items-center justify-between rounded-md px-2.5 py-1.5">
                <span className="text-paper/50">● 12-styles</span>
                <span className="text-paper/45">Ready</span>
              </div>
            </div>
          </div>

          {/* Latency Spectrum Bars matching bottom of FIG. 04 */}
          <div className="mt-5 flex h-7 items-end gap-1.5">
            {[18, 28, 42, 95, 58, 36, 26, 22, 18, 16, 14, 14].map((h, idx) => (
              <span
                key={idx}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-sm ${
                  idx === 3 ? "bg-[#6ee7b7]" : "bg-white/15"
                }`}
              />
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between font-mono text-[0.62rem] text-paper/45">
            <span>AI-ACCELERATED LOGO & CHANNEL ANIMATION</span>
            <span>0 — 48H</span>
          </div>
        </div>

        <div className="border-t border-white/[0.08] bg-black/25 p-5 sm:p-6">
          <p className="font-mono text-[0.65rem] tracking-[0.12em] text-[#6ee7b7]">
            ● 02 / CREATOR ANIMATION
          </p>
          <h3 className="mt-2 text-lg font-semibold text-paper">
            AI speed. After Effects craft.
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-paper/60">
            12 2D, 3D, and Motion formats engineered for logo reveals and YouTube
            retention—creators test their first 2 animations free.
          </p>
          <Link
            href="/creator-animation"
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-paper/85 transition hover:border-emerald-400/40 hover:text-[#6ee7b7]"
          >
            OPEN ANIMATION STUDIO &gt;
          </Link>
        </div>
      </article>
    </div>
  );
}
