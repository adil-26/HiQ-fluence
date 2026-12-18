"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "@/components/icons";

function ScalableOrbitalHalo() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-14 left-1/2 h-[480px] w-[980px] max-w-[138vw] -translate-x-1/2 select-none"
    >
      {/* Left violet-indigo crescent bloom */}
      <div className="absolute left-[4%] top-[18%] h-[330px] w-[350px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(129,140,248,0.45),rgba(79,70,229,0.28)_44%,transparent_72%)] blur-[40px]" />
      {/* Right electric cyan-blue crescent bloom */}
      <div className="absolute right-[5%] top-[18%] h-[340px] w-[360px] rounded-full bg-[radial-gradient(circle_at_68%_45%,rgba(56,189,248,0.48),rgba(79,70,229,0.26)_48%,transparent_74%)] blur-[42px]" />

      {/* Optical glass torus rims behind the dashboard card */}
      <svg viewBox="0 0 1000 480" className="relative h-full w-full opacity-95" fill="none">
        <defs>
          <linearGradient id="haloL" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.88" />
            <stop offset="50%" stopColor="#4f46e5" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#050508" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="haloR" x1="100%" y1="5%" x2="15%" y2="95%">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.65" />
            <stop offset="52%" stopColor="#38bdf8" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#050508" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="240" cy="270" r="195" stroke="url(#haloL)" strokeWidth="2.4" opacity="0.78" />
        <circle cx="240" cy="270" r="165" stroke="url(#haloL)" strokeWidth="42" opacity="0.14" />
        <circle cx="760" cy="275" r="200" stroke="url(#haloR)" strokeWidth="2.5" opacity="0.85" />
        <circle cx="760" cy="275" r="170" stroke="url(#haloR)" strokeWidth="42" opacity="0.15" />
      </svg>
    </div>
  );
}

const pacingRanges = [
  {
    id: "Tech",
    path: "M0 84 C52 72, 92 24, 145 38 C198 52, 238 18, 290 26 C332 32, 362 12, 390 16",
    dotX: 198,
    dotY: 36,
    label: "68K median views",
  },
  {
    id: "Travel",
    path: "M0 88 C45 58, 95 44, 148 26 C198 10, 245 48, 295 22 C338 14, 365 24, 390 18",
    dotX: 245,
    dotY: 32,
    label: "74K median views",
  },
  {
    id: "SaaS",
    path: "M0 86 C58 76, 108 58, 162 44 C210 32, 248 16, 300 22 C340 26, 366 12, 390 16",
    dotX: 248,
    dotY: 22,
    label: "54K median views",
  },
  {
    id: "PC Builds",
    path: "M0 80 C48 62, 96 20, 150 32 C200 44, 242 12, 296 18 C338 22, 365 8, 390 10",
    dotX: 242,
    dotY: 20,
    label: "Toasty Bros cohort",
  },
] as const;

export function ScalableHeroDashboard({
  mode = "brand",
}: {
  mode?: "brand" | "animation";
}) {
  const [range, setRange] = useState<(typeof pacingRanges)[number]["id"]>("Tech");
  const current = pacingRanges.find((r) => r.id === range) ?? pacingRanges[0];

  return (
    <div className="relative mx-auto mt-12 w-full max-w-[920px] md:mt-14">
      <ScalableOrbitalHalo />

      <div className="telemetry-panel relative z-10 rounded-[1.5rem] p-4 text-left sm:p-5">
        {/* Top Row — Exact 3-Card Metric Structure matching Screenshot 1 */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="telemetry-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-[0.7rem] text-paper/50">
              <span>{mode === "animation" ? "Trial Offer" : "Shortlist Delivery"}</span>
              <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[0.62rem] font-semibold text-emerald-300">
                {mode === "animation" ? "$0 Risk" : "+Fast SLA"}
              </span>
            </div>
            <p className="mt-2 font-sans text-[1.7rem] font-semibold tracking-tight text-paper">
              {mode === "animation" ? "First 2 Free" : "48 Hours"}
            </p>
          </div>

          <div className="telemetry-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-[0.7rem] text-paper/50">
              <span>{mode === "animation" ? "Production Library" : "Median View Floor"}</span>
              <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[0.62rem] font-semibold text-emerald-300">
                {mode === "animation" ? "2D + 3D" : "12-Mo Audit"}
              </span>
            </div>
            <p className="mt-2 font-sans text-[1.7rem] font-semibold tracking-tight text-paper">
              {mode === "animation" ? "12 Styles" : "50K–500K+"}
            </p>
          </div>

          <div className="telemetry-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-[0.7rem] text-paper/50">
              <span>{mode === "animation" ? "Logo Motion Spec" : "Verified Campaigns"}</span>
              <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[0.62rem] font-semibold text-emerald-300">
                Live Proof
              </span>
            </div>
            <p className="mt-2 truncate font-sans text-[1.35rem] font-semibold tracking-tight text-paper sm:text-[1.45rem]">
              {mode === "animation" ? "AI + After Effects" : "Toasty Bros · AI Labs"}
            </p>
          </div>
        </div>

        {/* Bottom 3-Column Bento matching Screenshot 1 */}
        <div className="mt-3 grid gap-3 lg:grid-cols-12">
          {/* Left Action Metric Box */}
          <div className="telemetry-card flex flex-col justify-between rounded-2xl p-4 lg:col-span-3">
            <div>
              <p className="text-[0.68rem] text-paper/50">
                {mode === "animation" ? "Channel Retention Goal" : "Active Markets"}
              </p>
              <p className="mt-1 font-sans text-2xl font-semibold tracking-tight text-paper">
                {mode === "animation" ? "Min 03:00+" : "US & UK"}
              </p>
              <Link
                href={mode === "animation" ? "/contact?role=creator" : "/contact"}
                className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-b from-[#6366f1] to-[#4f46e5] py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(79,70,229,0.45)] transition hover:brightness-110"
              >
                {mode === "animation" ? "Claim 2 Free" : "Get Shortlist"}
              </Link>
            </div>

            <div className="mt-5 space-y-2.5 border-t border-white/[0.08] pt-3.5 text-[0.7rem]">
              <div className="flex items-center justify-between text-paper/65">
                <span>Format</span>
                <span className="font-medium text-paper">
                  {mode === "animation" ? "16:9 & 9:16" : "1-Page Brief"}
                </span>
              </div>
              <div className="flex items-center justify-between text-paper/65">
                <span>Upfront Risk</span>
                <span className="font-medium text-emerald-300">$0 Deposit</span>
              </div>
            </div>
          </div>

          {/* Center Smooth SVG Wave Overview */}
          <div className="telemetry-card rounded-2xl p-4 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-paper">
                {mode === "animation"
                  ? "Retention Lift (AI + After Effects)"
                  : "Creator View Overview"}
              </p>
              <div className="flex items-center gap-1 rounded-lg bg-white/[0.04] p-0.5 text-[0.65rem]">
                {pacingRanges.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRange(item.id)}
                    className={`rounded-md px-2 py-0.5 transition ${
                      range === item.id
                        ? "bg-white/15 font-medium text-paper"
                        : "text-paper/45 hover:text-paper"
                    }`}
                  >
                    {item.id}
                  </button>
                ))}
              </div>
            </div>

            <svg
              viewBox="0 0 390 105"
              className="mt-4 h-32 w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="scalableStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#6ee7b7" />
                </linearGradient>
                <linearGradient id="scalableFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${current.path} L390 105 L0 105 Z`} fill="url(#scalableFill)" />
              <path
                d={current.path}
                fill="none"
                stroke="url(#scalableStroke)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <circle cx={current.dotX} cy={current.dotY} r="4.5" fill="#ffffff" />
              <circle cx={current.dotX} cy={current.dotY} r="11" fill="#38bdf8" fillOpacity="0.24" />
            </svg>

            <div className="mt-1 flex items-center justify-between text-[0.65rem] text-paper/40">
              <span>{current.id} Cohort</span>
              <span className="text-emerald-300">{current.label}</span>
            </div>
          </div>

          {/* Right Vertical Stack (Category Bars + Toasty Bros Visual) */}
          <div className="telemetry-card flex flex-col justify-between rounded-2xl p-4 lg:col-span-3">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[0.68rem] text-paper/75">
                  <span>Toasty Bros · Builds</span>
                  <span className="text-emerald-300">Live</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/[0.07]">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[0.68rem] text-paper/75">
                  <span>AI Labs · Workflows</span>
                  <span className="text-cyan-300">Active</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/[0.07]">
                  <div className="h-full w-3/4 rounded-full bg-indigo-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-[0.68rem] text-paper/75">
                  <span>Travel & Desk Gear</span>
                  <span className="text-paper/55">Vetted</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/[0.07]">
                  <div className="h-full w-2/3 rounded-full bg-white/25" />
                </div>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
              <div className="relative h-20 w-full">
                <Image
                  src="/creators/toasty-bros.jpg"
                  alt="Toasty Bros PC hardware sponsor collaboration"
                  fill
                  sizes="240px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-transparent to-transparent" />
                <p className="absolute bottom-1.5 left-2.5 text-[0.62rem] font-semibold text-paper">
                  Verified Work: Toasty Bros
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScalableSectionTwoBento() {
  return (
    <div className="mt-12 grid gap-5 md:grid-cols-2">
      {/* Left Card — "Simple Analytics" style matching bottom-left of Screenshot 2 */}
      <div className="telemetry-card rounded-2xl p-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-paper">Simple Channel Analytics</h3>
          <p className="mx-auto mt-1.5 max-w-[34ch] text-xs leading-relaxed text-paper/55">
            Audit 12-month median long-form views and repeat sponsor proof instead of subscriber vanity.
          </p>
        </div>
        <div className="telemetry-subcard mt-6 rounded-xl p-4">
          <div className="flex items-center justify-between text-[0.68rem] text-paper/50">
            <span>Audited View Floor</span>
            <span className="text-emerald-300">50K–500K+</span>
          </div>
          <svg viewBox="0 0 340 85" className="mt-3 h-20 w-full" aria-hidden="true">
            <path
              d="M0 68 C55 24, 115 74, 170 40 C225 8, 280 56, 340 22"
              fill="none"
              stroke="#6ee7b7"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="170" cy="40" r="4" fill="#ffffff" />
          </svg>
        </div>
      </div>

      {/* Right Card — Deliverables & AI Logo Animation Stack matching bottom-middle of Screenshot 2 */}
      <div className="telemetry-card rounded-2xl p-6">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-paper">AI-Accelerated Logo & Shortlist Files</h3>
          <p className="mx-auto mt-1.5 max-w-[36ch] text-xs leading-relaxed text-paper/55">
            Created for HiQfluence using AI and After Effects—balancing speed, creator quality, and 48h campaign briefs.
          </p>
        </div>
        <div className="mt-6 space-y-2.5">
          <Link
            href="/creator-animation"
            className="telemetry-subcard flex items-center justify-between rounded-xl px-4 py-3 transition hover:border-indigo-400/50"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-lg bg-[#4f46e5] text-xs font-bold text-white">
                ▶
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold text-paper">
                  AI-Accelerated Logo Animation for HiQfluence
                </p>
                <p className="text-[0.68rem] text-paper/50">
                  AI + After Effects · First 2 Creator Cuts Free
                </p>
              </div>
            </div>
            <ArrowRight className="size-3.5 text-paper/50" />
          </Link>

          <Link
            href="/contact"
            className="telemetry-subcard flex items-center justify-between rounded-xl px-4 py-3 transition hover:border-indigo-400/50"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-lg bg-emerald-400/20 text-xs font-bold text-emerald-300">
                ↓
              </span>
              <div className="text-left">
                <p className="text-xs font-semibold text-paper">
                  48h US & UK Vetted Creator Shortlist.pdf
                </p>
                <p className="text-[0.68rem] text-paper/50">
                  Toasty Bros · AI Labs benchmarks + real rates
                </p>
              </div>
            </div>
            <ArrowRight className="size-3.5 text-paper/50" />
          </Link>
        </div>
      </div>
    </div>
  );
}
