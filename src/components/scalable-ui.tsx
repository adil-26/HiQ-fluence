"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function SoberAmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-10 left-1/2 h-[420px] w-[920px] max-w-[132vw] -translate-x-1/2 select-none opacity-45"
    >
      <div className="absolute left-[8%] top-[22%] h-[280px] w-[300px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(37,99,235,0.28),transparent_72%)] blur-[48px]" />
      <div className="absolute right-[8%] top-[22%] h-[280px] w-[300px] rounded-full bg-[radial-gradient(circle_at_68%_45%,rgba(52,211,153,0.18),rgba(37,99,235,0.16)_50%,transparent_74%)] blur-[48px]" />

      <svg viewBox="0 0 1000 420" className="relative h-full w-full opacity-55" fill="none">
        <defs>
          <linearGradient id="soberBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#060913" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="soberMint" x1="100%" y1="5%" x2="15%" y2="95%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#060913" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="250" cy="235" r="180" stroke="url(#soberBlue)" strokeWidth="1.5" />
        <circle cx="750" cy="240" r="185" stroke="url(#soberMint)" strokeWidth="1.5" />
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
    label: "US/UK Tech cohort (~70.7K avg median across 61 vetted channels)",
  },
  {
    id: "Travel",
    path: "M0 88 C45 58, 95 44, 148 26 C198 10, 245 48, 295 22 C338 14, 365 24, 390 18",
    dotX: 245,
    dotY: 32,
    label: "74K median views · Gear tested on location",
  },
  {
    id: "SaaS",
    path: "M0 86 C58 76, 108 58, 162 44 C210 32, 248 16, 300 22 C340 26, 366 12, 390 16",
    dotX: 248,
    dotY: 22,
    label: "AI Labs cohort · Live screen walkthroughs",
  },
  {
    id: "PC Builds",
    path: "M0 80 C48 62, 96 20, 150 32 C200 44, 242 12, 296 18 C338 22, 365 8, 390 10",
    dotX: 242,
    dotY: 20,
    label: "Toasty Bros cohort · High buyer intent",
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
    <div className="relative mx-auto mt-10 w-full max-w-[960px] md:mt-12">
      <SoberAmbientBackdrop />

      <div className="telemetry-panel relative z-10 rounded-2xl p-4 text-left sm:p-6">
        {/* Top Row — Simple, Sober, Informative Executive Cards */}
        <div className="grid gap-3.5 sm:grid-cols-3">
          <div className="telemetry-card rounded-xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>{mode === "animation" ? "Free Trial Scope" : "Shortlist Speed"}</span>
              <span className="rounded bg-white/[0.07] px-2 py-0.5 text-xs font-medium text-emerald-300">
                {mode === "animation" ? "$0 Deposit" : "Vetted"}
              </span>
            </div>
            <p className="mt-2 font-sans text-2xl font-semibold tracking-tight text-slate-50">
              {mode === "animation" ? "First 2 Cuts Free" : "48 Hours"}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {mode === "animation"
                ? "Send a voiceover or timestamp—test two full cuts inside your next upload."
                : "Last 12 non-Short uploads checked for real median views & 12-month sponsor history."}
            </p>
          </div>

          <div className="telemetry-card rounded-xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>{mode === "animation" ? "After Trial Pricing" : "Payout & Terms"}</span>
              <span className="rounded bg-white/[0.07] px-2 py-0.5 text-xs font-medium text-slate-200">
                Transparent
              </span>
            </div>
            <p className="mt-2 font-sans text-2xl font-semibold tracking-tight text-slate-50">
              {mode === "animation" ? "Per-Cut or Batch" : "50 / 50 Milestone"}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {mode === "animation"
                ? "Clear pricing by style (2D, 3D, Frame-by-Frame). No contracts—pause anytime."
                : "50% at creator booking & kit shipment, 50% upon live upload & tracked link verification."}
            </p>
          </div>

          <div className="telemetry-card rounded-xl p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>{mode === "animation" ? "Creator Deal Payouts" : "Named Proof"}</span>
              <span className="rounded bg-white/[0.07] px-2 py-0.5 text-xs font-medium text-emerald-300">
                Verified
              </span>
            </div>
            <p className="mt-2 truncate font-sans text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
              {mode === "animation" ? "15-Day Clear" : "Toasty Bros · AI Labs"}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {mode === "animation"
                ? "Brand deals ship test gear upfront and settle 50/50—never Net-90 waiting."
                : "US & UK campaigns across PC rigs, AI workflows, consumer tech & travel gear."}
            </p>
          </div>
        </div>

        {/* Bottom 3-Column Informative Breakdown */}
        <div className="mt-3.5 grid gap-3.5 lg:grid-cols-12">
          {/* Left Commercial Scope Box */}
          <div className="telemetry-card flex flex-col justify-between rounded-xl p-4 sm:p-5 lg:col-span-4">
            <div>
              <p className="text-xs font-medium text-slate-300">
                {mode === "animation" ? "Production Pipeline" : "Zero Retainer Entry"}
              </p>
              <p className="mt-1 font-sans text-lg font-semibold text-slate-50">
                {mode === "animation" ? "AI + After Effects Craft" : "3–5 Creator Sprint"}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                {mode === "animation"
                  ? "Balanced for speed without sacrificing frame detail—delivered in 16:9 horizontal or 9:16 Shorts."
                  : "Test 3 to 5 vetted channels under one all-in sprint invoice or creator rate + flat management fee."}
              </p>
            </div>

            <div className="mt-4 border-t border-white/[0.09] pt-3">
              <Link
                href={mode === "animation" ? "/contact?role=creator" : "/contact"}
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#2563eb] py-2 text-xs font-semibold text-white transition hover:bg-[#3b82f6]"
              >
                {mode === "animation" ? "Claim 2 Free Cuts" : "Start a Sprint"}
              </Link>
            </div>
          </div>

          {/* Center Pacing / Logo Motion Box */}
          <div className="telemetry-card flex flex-col justify-between rounded-xl p-4 sm:p-5 lg:col-span-5">
            {mode === "animation" ? (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-emerald-300">
                    Self-Proof Example
                  </span>
                  <span className="text-xs text-slate-300">12 Formats Ready</span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-slate-50">
                  AI-Accelerated Logo Animation for HiQfluence
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Built with AI visual storyboarding and After Effects finishing so
                  weekly upload schedules never bottleneck on animation turnarounds.
                </p>
                <div className="mt-4 space-y-2 border-t border-white/[0.09] pt-3 text-xs text-slate-200">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Formats included</span>
                    <span>2D · 3D · Motion · Frame-by-Frame</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Trial commitment</span>
                    <span className="text-emerald-300">$0 upfront</span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-50">
                    Median View Screening
                  </p>
                  <div className="flex items-center gap-1 rounded-md bg-white/[0.05] p-0.5 text-xs">
                    {pacingRanges.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setRange(item.id)}
                        className={`rounded px-2 py-0.5 transition ${
                          range === item.id
                            ? "bg-white/15 font-medium text-slate-50"
                            : "text-slate-300 hover:text-white"
                        }`}
                      >
                        {item.id}
                      </button>
                    ))}
                  </div>
                </div>

                <svg
                  viewBox="0 0 390 95"
                  className="mt-3 h-24 w-full overflow-visible"
                  aria-hidden="true"
                >
                  <path
                    d={current.path}
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx={current.dotX} cy={current.dotY} r="4" fill="#34d399" />
                </svg>

                <p className="mt-1 border-t border-white/[0.09] pt-2.5 text-xs text-slate-300">
                  {current.label}
                </p>
              </div>
            )}
          </div>

          {/* Right Partner Visual Card */}
          <div className="telemetry-card flex flex-col justify-between rounded-xl p-4 sm:p-5 lg:col-span-3">
            <div className="overflow-hidden rounded-lg border border-white/10">
              <div className="relative h-24 w-full">
                <Image
                  src="/creators/toasty-bros.jpg"
                  alt="Toasty Bros PC hardware sponsor collaboration"
                  fill
                  sizes="240px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center gap-2">
                  <Image
                    src="/creators/toasty-bros-avatar.jpg"
                    alt="Toasty Bros channel icon"
                    width={22}
                    height={22}
                    className="size-5 rounded-full border border-white/50 object-cover"
                  />
                  <span className="truncate text-xs font-medium text-slate-50">
                    Toasty Bros
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-3 space-y-1.5 text-xs">
              <p className="font-semibold text-slate-50">Verified Partners</p>
              <p className="leading-relaxed text-slate-300">
                Proven with <strong className="text-slate-100">Toasty Bros</strong> (PC
                builds) &amp; <strong className="text-slate-100">AI Labs</strong> (SaaS).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function IPhoneLaunchFilmPlayer({
  caption = "Watch the 38-second HiQfluence film",
}: {
  caption?: string;
}) {
  return (
    <div className="mx-auto w-full max-w-[300px]">
      <div className="iphone-bezel">
        <div className="iphone-screen overflow-hidden p-2.5">
          <div className="mb-2 flex items-center justify-between px-2 text-xs font-semibold text-slate-200">
            <span>HiQfluence</span>
            <div className="flex h-4 w-16 items-center justify-end rounded-full bg-black px-1.5 ring-1 ring-white/10">
              <span className="size-1.5 rounded-full bg-emerald-400" />
            </div>
            <span className="text-emerald-300">Film</span>
          </div>

          <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.45rem] bg-black">
            <video
              src="/videos/hiqfluence-launch.mp4"
              controls
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          </div>

          <p className="mt-2.5 text-center text-xs text-slate-300">{caption}</p>
        </div>
      </div>
    </div>
  );
}
