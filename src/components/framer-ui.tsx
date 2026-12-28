"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent, type ReactNode } from "react";
import { ArrowRight } from "@/components/icons";

export function HeroEclipseShader() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-16 left-1/2 h-[540px] w-[1080px] max-w-[140vw] -translate-x-1/2 select-none"
    >
      {/* Left cyan/cobalt luminous arc */}
      <div className="absolute left-[4%] top-[22%] h-[340px] w-[360px] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(56,189,248,0.48),rgba(37,99,235,0.28)_42%,transparent_72%)] blur-[38px]" />
      {/* Right electric blue + subtle lime crescent glow */}
      <div className="absolute right-[6%] top-[18%] h-[360px] w-[380px] rounded-full bg-[radial-gradient(circle_at_70%_40%,rgba(56,189,248,0.46),rgba(200,245,60,0.16)_46%,transparent_74%)] blur-[40px]" />

      {/* Crisp geometric glass torus rings behind UI card */}
      <svg
        viewBox="0 0 1100 540"
        className="relative h-full w-full opacity-90"
        fill="none"
      >
        <defs>
          <linearGradient id="ringLeft" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#2563eb" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#050814" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ringRight" x1="100%" y1="10%" x2="10%" y2="95%">
            <stop offset="0%" stopColor="#c8f53c" stopOpacity="0.72" />
            <stop offset="48%" stopColor="#38bdf8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
          </linearGradient>
        </defs>

        <circle
          cx="285"
          cy="290"
          r="210"
          stroke="url(#ringLeft)"
          strokeWidth="2.2"
          opacity="0.75"
        />
        <circle
          cx="285"
          cy="290"
          r="176"
          stroke="url(#ringLeft)"
          strokeWidth="44"
          opacity="0.16"
        />

        <circle
          cx="810"
          cy="300"
          r="215"
          stroke="url(#ringRight)"
          strokeWidth="2.4"
          opacity="0.8"
        />
        <circle
          cx="810"
          cy="300"
          r="182"
          stroke="url(#ringRight)"
          strokeWidth="42"
          opacity="0.14"
        />
      </svg>
    </div>
  );
}

export function SpotlightGlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMove}
      className={`glass-card spotlight-card transition duration-300 hover:border-white/20 ${className}`}
    >
      {children}
    </div>
  );
}

const channelTabs = [
  {
    id: "Tech",
    label: "Tech (US/UK)",
    median: "~70.7K cohort avg",
    cadence: "Weekly uploads",
    path: "M0 86 C45 78, 78 36, 125 46 C172 56, 208 24, 255 34 C290 40, 315 16, 340 20",
    dotX: 255,
    dotY: 34,
  },
  {
    id: "Travel",
    label: "Travel",
    median: "74K median",
    cadence: "Biweekly uploads",
    path: "M0 90 C40 62, 85 52, 132 30 C180 12, 215 44, 260 26 C295 14, 320 22, 340 16",
    dotX: 260,
    dotY: 26,
  },
  {
    id: "SaaS",
    label: "SaaS & AI",
    median: "54K median",
    cadence: "Constant cadence",
    path: "M0 88 C55 82, 95 62, 145 50 C190 38, 222 20, 268 24 C304 28, 324 14, 340 18",
    dotX: 268,
    dotY: 24,
  },
  {
    id: "Builds",
    label: "PC Builds",
    median: "145K median",
    cadence: "Toasty Bros benchmark",
    path: "M0 82 C44 68, 86 24, 134 38 C178 52, 214 14, 262 20 C302 25, 322 10, 340 12",
    dotX: 262,
    dotY: 20,
  },
] as const;

export function BrandTelemetryShowcase() {
  const [activeTab, setActiveTab] = useState<(typeof channelTabs)[number]["id"]>("Tech");
  const [viewMode, setViewMode] = useState<"split" | "iphone">("split");
  const current = channelTabs.find((t) => t.id === activeTab) ?? channelTabs[0];

  return (
    <div className="relative mx-auto mt-12 w-full max-w-[1040px]">
      <HeroEclipseShader />

      {/* Crisp Framer Mode Switcher */}
      <div className="relative z-20 mb-4 flex items-center justify-center gap-2">
        <div className="glass-pill inline-flex rounded-full p-1 text-xs">
          <button
            type="button"
            onClick={() => setViewMode("split")}
            className={`rounded-full px-3.5 py-1 font-medium transition ${
              viewMode === "split"
                ? "bg-white/15 text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                : "text-paper/60 hover:text-paper"
            }`}
          >
            Dashboard + iPhone View
          </button>
          <button
            type="button"
            onClick={() => setViewMode("iphone")}
            className={`rounded-full px-3.5 py-1 font-medium transition ${
              viewMode === "iphone"
                ? "bg-lime font-semibold text-ink"
                : "text-paper/60 hover:text-paper"
            }`}
          >
            iPhone Pro App View
          </button>
        </div>
      </div>

      {viewMode === "iphone" ? (
        <div className="relative z-10 mx-auto max-w-[330px]">
          <IPhoneBrandView current={current} onSelect={setActiveTab} />
        </div>
      ) : (
        <div className="relative z-10 grid items-end gap-5 lg:grid-cols-12">
          {/* Scalable-style Centered Glass Console */}
          <div className="glass-panel rounded-[1.5rem] p-4 text-left sm:p-5 lg:col-span-8">
            {/* Top 3 KPI Row matching reference proportions */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <SpotlightGlassCard className="rounded-xl p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[0.68rem] text-paper/55">Shortlist Delivery</span>
                  <span className="rounded bg-lime/15 px-1.5 py-0.5 text-[0.62rem] font-semibold text-lime">
                    +SLA
                  </span>
                </div>
                <p className="mt-2 font-sans text-2xl font-semibold tracking-tight text-paper">
                  48 Hours
                </p>
              </SpotlightGlassCard>

              <SpotlightGlassCard className="rounded-xl p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[0.68rem] text-paper/55">Median View Floor</span>
                  <span className="rounded bg-lime/15 px-1.5 py-0.5 text-[0.62rem] font-semibold text-lime">
                    Vetted
                  </span>
                </div>
                <p className="mt-2 font-sans text-2xl font-semibold tracking-tight text-paper">
                  50K–500K+
                </p>
              </SpotlightGlassCard>

              <SpotlightGlassCard className="rounded-xl p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[0.68rem] text-paper/55">Named Proof</span>
                  <span className="rounded bg-sky-400/15 px-1.5 py-0.5 text-[0.62rem] font-semibold text-sky-300">
                    US & UK
                  </span>
                </div>
                <p className="mt-2 truncate font-sans text-lg font-semibold tracking-tight text-paper">
                  Toasty Bros · AI Labs
                </p>
              </SpotlightGlassCard>
            </div>

            {/* Bottom 3-Column Bento matching reference layout */}
            <div className="mt-3.5 grid gap-3 md:grid-cols-12">
              {/* Left Specs + Action */}
              <div className="glass-card flex flex-col justify-between rounded-xl p-3.5 md:col-span-3">
                <div>
                  <p className="text-[0.65rem] text-paper/50">Active Vertical</p>
                  <p className="mt-1 text-xl font-semibold text-paper">{current.median}</p>
                  <Link
                    href="/contact"
                    className="mt-2.5 inline-flex w-full items-center justify-center rounded-lg bg-[#2563eb] py-1.5 text-[0.72rem] font-semibold text-white shadow-[0_0_16px_rgba(37,99,235,0.45)] transition hover:brightness-110"
                  >
                    Start Sprint
                  </Link>
                </div>

                <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-[0.68rem]">
                  <div className="flex items-center justify-between text-paper/70">
                    <span>Briefs</span>
                    <span className="text-lime">1 Page</span>
                  </div>
                  <div className="flex items-center justify-between text-paper/70">
                    <span>Cadence</span>
                    <span className="text-paper/90">Checked</span>
                  </div>
                  <div className="flex items-center justify-between text-paper/70">
                    <span>Retainer</span>
                    <span className="text-paper/90">$0 Lock-in</span>
                  </div>
                </div>
              </div>

              {/* Center Interactive SVG Chart */}
              <div className="glass-card rounded-xl p-3.5 md:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-paper">
                    Channel Pacing Overview
                  </p>
                  <div className="flex items-center gap-1 rounded-lg bg-white/[0.04] p-0.5 text-[0.62rem]">
                    {channelTabs.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setActiveTab(t.id)}
                        className={`rounded-md px-2 py-0.5 transition ${
                          activeTab === t.id
                            ? "bg-white/15 font-semibold text-paper"
                            : "text-paper/50 hover:text-paper"
                        }`}
                      >
                        {t.id}
                      </button>
                    ))}
                  </div>
                </div>

                <svg
                  viewBox="0 0 340 105"
                  className="mt-3 h-28 w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="curveStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#c8f53c" />
                    </linearGradient>
                    <linearGradient id="curveArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="25" x2="340" y2="25" stroke="rgba(255,255,255,0.06)" />
                  <line x1="0" y1="60" x2="340" y2="60" stroke="rgba(255,255,255,0.06)" />
                  <path
                    d={`${current.path} L340 105 L0 105 Z`}
                    fill="url(#curveArea)"
                  />
                  <path
                    d={current.path}
                    fill="none"
                    stroke="url(#curveStroke)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx={current.dotX} cy={current.dotY} r="4.5" fill="#ffffff" />
                  <circle
                    cx={current.dotX}
                    cy={current.dotY}
                    r="11"
                    fill="#38bdf8"
                    fillOpacity="0.24"
                  />
                </svg>

                <div className="mt-1 flex items-center justify-between text-[0.62rem] text-paper/45">
                  <span>{current.label} Cohort</span>
                  <span className="text-lime">{current.cadence}</span>
                </div>
              </div>

              {/* Right Verified Partner Card (Toasty Bros + AI Labs) */}
              <div className="glass-card flex flex-col justify-between overflow-hidden rounded-xl p-3 md:col-span-3">
                <div className="relative h-24 w-full overflow-hidden rounded-lg">
                  <Image
                    src="/creators/toasty-bros.jpg"
                    alt="Toasty Bros sponsor collaboration"
                    fill
                    sizes="200px"
                    className="object-cover object-center"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-transparent to-transparent" />
                </div>
                <div className="mt-2.5 space-y-2">
                  <div>
                    <div className="flex items-center justify-between text-[0.64rem] text-paper/75">
                      <span>Toasty Bros</span>
                      <span className="text-lime">Live</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-white/10">
                      <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-sky-400 to-lime" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-[0.64rem] text-paper/75">
                      <span>AI Labs</span>
                      <span className="text-sky-300">Active</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-white/10">
                      <div className="h-full w-3/4 rounded-full bg-sky-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Docked Realistic iPhone Pro Frame */}
          <div className="mx-auto w-full max-w-[290px] lg:col-span-4">
            <IPhoneBrandView current={current} onSelect={setActiveTab} />
          </div>
        </div>
      )}
    </div>
  );
}

function IPhoneBrandView({
  current,
  onSelect,
}: {
  current: (typeof channelTabs)[number];
  onSelect: (id: (typeof channelTabs)[number]["id"]) => void;
}) {
  return (
    <div className="iphone-bezel">
      <div className="iphone-screen flex flex-col justify-between p-4 text-left">
        <div>
          {/* iOS Top Bar + Dynamic Island */}
          <div className="flex items-center justify-between px-1 text-[0.64rem] font-semibold text-paper/80">
            <span>9:41</span>
            <div className="flex h-5 w-20 items-center justify-end rounded-full bg-black px-2 ring-1 ring-white/10">
              <span className="size-1.5 rounded-full bg-emerald-400/70" />
            </div>
            <span className="text-[0.6rem]">5G</span>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-[0.6rem] uppercase tracking-[0.15em] text-lime">
                HiQfluence iOS
              </p>
              <p className="text-sm font-semibold text-paper">Shortlist Live</p>
            </div>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.62rem] text-paper/80">
              {current.label}
            </span>
          </div>

          {/* Interactive iOS Niche Pills */}
          <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
            {channelTabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelect(t.id)}
                className={`shrink-0 rounded-full px-2.5 py-1 text-[0.62rem] font-medium transition ${
                  current.id === t.id
                    ? "bg-lime text-ink"
                    : "border border-white/10 bg-white/[0.04] text-paper/65"
                }`}
              >
                {t.id}
              </button>
            ))}
          </div>

          {/* iOS Frosted Stack */}
          <div className="mt-3 space-y-2">
            <div className="glass-card rounded-xl p-2.5">
              <div className="flex items-center justify-between text-[0.62rem] text-paper/55">
                <span>Selected Niche Floor</span>
                <span className="text-lime">{current.cadence}</span>
              </div>
              <p className="mt-0.5 text-sm font-semibold text-paper">
                {current.median}
              </p>
            </div>

            <div className="glass-card rounded-xl p-2.5">
              <div className="flex items-center justify-between text-[0.62rem] text-paper/55">
                <span>Toasty Bros & AI Labs</span>
                <span className="text-sky-300">Verified</span>
              </div>
              <p className="mt-0.5 text-xs text-paper/85">
                Sponsor QA & tracking links live
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-2.5">
          <Link
            href="/contact"
            className="w-full rounded-xl bg-gradient-to-b from-[#c8f53c] to-[#b2df22] py-2 text-center text-xs font-bold text-ink transition hover:brightness-95"
          >
            Get 48h Shortlist
          </Link>
          <span className="h-1 w-24 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}

const animTracks = [
  { id: "2D Stickman", speed: "Fast hook", format: "16:9 + 9:16" },
  { id: "3D Cinematic", speed: "Cold open", format: "4K Master" },
  { id: "3D Horror", speed: "Lore hold", format: "Mood Lit" },
  { id: "Motion Graphics", speed: "Sponsor UI", format: "Alpha Ready" },
  { id: "Frame-by-Frame", speed: "Signature cut", format: "Hand Keyed" },
] as const;

export function AnimationStudioShowcase() {
  const [selected, setSelected] = useState<(typeof animTracks)[number]["id"]>("3D Cinematic");
  const track = animTracks.find((a) => a.id === selected) ?? animTracks[1];

  return (
    <div className="relative mx-auto mt-12 w-full max-w-[1040px]">
      <HeroEclipseShader />

      <div className="relative z-10 grid items-end gap-5 lg:grid-cols-12">
        <div className="glass-panel rounded-[1.5rem] p-4 text-left sm:p-5 lg:col-span-8">
          <div className="grid grid-cols-3 gap-3">
            <SpotlightGlassCard className="rounded-xl p-3.5">
              <p className="text-[0.68rem] text-paper/55">Creator Offer</p>
              <p className="mt-1.5 text-xl font-semibold text-lime sm:text-2xl">
                2 Free Cuts
              </p>
            </SpotlightGlassCard>
            <SpotlightGlassCard className="rounded-xl p-3.5">
              <p className="text-[0.68rem] text-paper/55">Style Library</p>
              <p className="mt-1.5 text-xl font-semibold text-paper sm:text-2xl">
                12 Formats
              </p>
            </SpotlightGlassCard>
            <SpotlightGlassCard className="rounded-xl p-3.5">
              <p className="text-[0.68rem] text-paper/55">Deposit Needed</p>
              <p className="mt-1.5 text-xl font-semibold text-paper sm:text-2xl">
                $0 Upfront
              </p>
            </SpotlightGlassCard>
          </div>

          <div className="mt-3.5 grid gap-3 md:grid-cols-12">
            {/* Interactive Style Switcher */}
            <div className="glass-card rounded-xl p-3 md:col-span-4">
              <p className="text-[0.65rem] uppercase tracking-[0.12em] text-paper/50">
                Select Style
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5 md:flex-col">
                {animTracks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelected(item.id)}
                    className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition ${
                      selected === item.id
                        ? "bg-white/15 font-semibold text-lime ring-1 ring-lime/35"
                        : "text-paper/65 hover:bg-white/[0.05] hover:text-paper"
                    }`}
                  >
                    <span>{item.id}</span>
                    <ArrowRight className="hidden size-3 opacity-60 md:inline" />
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Timeline Player + Retention Curve */}
            <div className="glass-card flex flex-col justify-between rounded-xl p-3.5 md:col-span-8">
              <div>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-paper">
                    {track.id} · Timeline Lock
                  </p>
                  <span className="rounded bg-lime/15 px-2 py-0.5 text-[0.62rem] font-semibold text-lime">
                    {track.format}
                  </span>
                </div>

                <div className="relative mt-3 space-y-2 overflow-hidden rounded-lg border border-white/10 bg-[#040611] p-3">
                  <span
                    aria-hidden="true"
                    className="timeline-playhead pointer-events-none absolute -top-1 bottom-0 z-10 w-0.5 bg-lime shadow-[0_0_10px_#c8f53c]"
                  />
                  <div className="grid grid-cols-12 gap-1.5 text-[0.62rem]">
                    <div className="col-span-4 rounded bg-lime px-2 py-1 font-bold text-ink">
                      {track.id}
                    </div>
                    <div className="col-span-5 rounded bg-sky-400/25 px-2 py-1 text-sky-200">
                      Scene Transition
                    </div>
                    <div className="col-span-3 rounded bg-white/10 px-2 py-1 text-paper/80">
                      Payoff
                    </div>
                  </div>
                  <div className="rounded border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[0.62rem] text-paper/65">
                    Voiceover Audio · Locked frame-accurate to beat markers
                  </div>
                </div>
              </div>

              <svg
                viewBox="0 0 340 65"
                className="mt-3 h-16 w-full overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M0 10 C80 34, 190 52, 340 58"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeDasharray="4 4"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 10 C95 14, 175 16, 250 18 C295 20, 320 14, 340 16"
                  fill="none"
                  stroke="#c8f53c"
                  strokeWidth="2.2"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Realistic iPhone 9:16 Studio Preview */}
        <div className="mx-auto w-full max-w-[290px] lg:col-span-4">
          <div className="iphone-bezel">
            <div className="iphone-screen flex flex-col justify-between p-4 text-left">
              <div>
                <div className="flex items-center justify-between px-1 text-[0.64rem] font-semibold text-paper/80">
                  <span>9:41</span>
                  <div className="h-5 w-20 rounded-full bg-black ring-1 ring-white/10" />
                  <span className="text-[0.6rem]">4K</span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-[0.6rem] uppercase tracking-[0.14em] text-lime">
                      Active Preview
                    </p>
                    <p className="text-sm font-semibold text-paper">{track.id}</p>
                  </div>
                  <span className="rounded-full bg-lime/15 px-2 py-0.5 text-[0.62rem] font-semibold text-lime">
                    Free Trial
                  </span>
                </div>

                <div className="glass-card mt-4 rounded-xl p-3">
                  <p className="text-[0.64rem] text-paper/55">Best Placement</p>
                  <p className="mt-0.5 text-xs font-medium text-paper">
                    {track.speed} · Delivered as transparent alpha + MP4
                  </p>
                </div>

                <div className="glass-card mt-2.5 rounded-xl p-3">
                  <p className="text-[0.64rem] text-paper/55">Honest Showcase</p>
                  <p className="mt-0.5 text-xs text-paper/80">
                    Test 2 cuts free on your channel before paying a dollar.
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col items-center gap-2.5">
                <Link
                  href="/contact?role=creator"
                  className="w-full rounded-xl bg-gradient-to-b from-[#c8f53c] to-[#b2df22] py-2 text-center text-xs font-bold text-ink transition hover:brightness-95"
                >
                  Claim 2 Free Cuts
                </Link>
                <span className="h-1 w-24 rounded-full bg-white/30" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GlassFaqAccordion({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="glass-card overflow-hidden rounded-xl transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-medium text-paper"
            >
              <span>{item.q}</span>
              <span
                className={`font-mono text-base text-lime transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            {isOpen ? (
              <div className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-paper/65">
                {item.a}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
