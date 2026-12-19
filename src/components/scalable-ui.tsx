"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

function SoftHaloBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-12 left-1/2 h-[440px] w-[960px] max-w-[136vw] -translate-x-1/2 select-none opacity-65"
    >
      <div className="absolute left-[6%] top-[20%] h-[300px] w-[320px] rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(37,99,235,0.38),transparent_72%)] blur-[44px]" />
      <div className="absolute right-[6%] top-[20%] h-[310px] w-[330px] rounded-full bg-[radial-gradient(circle_at_68%_45%,rgba(52,211,153,0.24),rgba(59,130,246,0.22)_48%,transparent_74%)] blur-[46px]" />

      <svg viewBox="0 0 1000 440" className="relative h-full w-full opacity-80" fill="none">
        <defs>
          <linearGradient id="haloBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#2563eb" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#060913" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="haloMint" x1="100%" y1="5%" x2="15%" y2="95%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#3b82f6" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#060913" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="245" cy="245" r="185" stroke="url(#haloBlue)" strokeWidth="2" opacity="0.68" />
        <circle cx="755" cy="250" r="190" stroke="url(#haloMint)" strokeWidth="2" opacity="0.72" />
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
    label: "AI Labs cohort",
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
    <div className="relative mx-auto mt-10 w-full max-w-[940px] md:mt-12">
      <SoftHaloBackdrop />

      <div className="telemetry-panel relative z-10 rounded-[1.5rem] p-4 text-left sm:p-5">
        {/* Top Row — 3 Eye-Comfort High-Contrast Cards */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="telemetry-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>{mode === "animation" ? "Your Free Trial" : "Shortlist Speed"}</span>
              <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                {mode === "animation" ? "$0 Upfront" : "Zero 3-wk wait"}
              </span>
            </div>
            <p className="mt-2 font-sans text-2xl font-semibold tracking-tight text-slate-50">
              {mode === "animation" ? "First 2 Cuts Free" : "48 Hours"}
            </p>
          </div>

          <div className="telemetry-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>{mode === "animation" ? "Styles Available" : "Channel Quality"}</span>
              <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                {mode === "animation" ? "2D + 3D" : "Last 12 uploads"}
              </span>
            </div>
            <p className="mt-2 font-sans text-2xl font-semibold tracking-tight text-slate-50">
              {mode === "animation" ? "12 Formats" : "50K–500K+ Views"}
            </p>
          </div>

          <div className="telemetry-card rounded-2xl p-4">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>{mode === "animation" ? "Production Engine" : "Named Proof"}</span>
              <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                Verified
              </span>
            </div>
            <p className="mt-2 truncate font-sans text-xl font-semibold tracking-tight text-slate-50 sm:text-[1.35rem]">
              {mode === "animation" ? "AI + After Effects" : "Toasty Bros · AI Labs"}
            </p>
          </div>
        </div>

        {/* Bottom 3-Column Agency Bento */}
        <div className="mt-3 grid gap-3 lg:grid-cols-12">
          {/* Left Done-for-You Execution Card */}
          <div className="telemetry-card flex flex-col justify-between rounded-2xl p-4 lg:col-span-3">
            <div>
              <p className="text-xs text-slate-300">
                {mode === "animation" ? "Channel Retention Goal" : "Done-for-you execution"}
              </p>
              <p className="mt-1 font-sans text-xl font-semibold tracking-tight text-slate-50">
                {mode === "animation" ? "Min 03:00+ Hold" : "US & UK Markets"}
              </p>
              <Link
                href={mode === "animation" ? "/contact?role=creator" : "/contact"}
                className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-[#2563eb] py-2 text-xs font-semibold text-white shadow-[0_0_16px_rgba(37,99,235,0.4)] transition hover:bg-[#3b82f6]"
              >
                {mode === "animation" ? "Claim 2 Free" : "Start a Sprint"}
              </Link>
            </div>

            <div className="mt-4 space-y-2 border-t border-white/[0.1] pt-3 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span>{mode === "animation" ? "Masters" : "Briefs"}</span>
                <span className="font-medium text-slate-50">
                  {mode === "animation" ? "16:9 & 9:16" : "1-Page Human"}
                </span>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span>Lock-in</span>
                <span className="font-medium text-emerald-300">Zero Retainers</span>
              </div>
            </div>
          </div>

          {/* Center Curve / Motion Spec Card */}
          <div className="telemetry-card flex flex-col justify-between rounded-2xl p-4 lg:col-span-6">
            {mode === "animation" ? (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
                    Featured Self-Proof
                  </span>
                  <span className="text-xs text-slate-300">AI + After Effects</span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-slate-50">
                  AI-Accelerated Logo Animation for HiQfluence
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Built with AI storyboarding and After Effects finishing to balance studio
                  speed with frame-level craft—so your upload deadlines never slip.
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-200">
                  <span className="telemetry-subcard rounded-lg px-2.5 py-1">
                    Logo Reveals
                  </span>
                  <span className="telemetry-subcard rounded-lg px-2.5 py-1">
                    Retention Cutaways
                  </span>
                  <span className="telemetry-subcard rounded-lg px-2.5 py-1 text-emerald-300">
                    First 2 Cuts Free
                  </span>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-slate-50">
                    Recent View Consistency (Median)
                  </p>
                  <div className="flex items-center gap-1 rounded-lg bg-white/[0.05] p-0.5 text-xs">
                    {pacingRanges.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setRange(item.id)}
                        className={`rounded-md px-2 py-0.5 transition ${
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
                  viewBox="0 0 390 100"
                  className="mt-3 h-28 w-full overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="ceoStroke" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                    <linearGradient id="ceoFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={`${current.path} L390 100 L0 100 Z`} fill="url(#ceoFill)" />
                  <path
                    d={current.path}
                    fill="none"
                    stroke="url(#ceoStroke)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx={current.dotX} cy={current.dotY} r="4.5" fill="#ffffff" />
                  <circle cx={current.dotX} cy={current.dotY} r="10" fill="#3b82f6" fillOpacity="0.22" />
                </svg>

                <div className="mt-1 flex items-center justify-between text-xs text-slate-300">
                  <span>{current.id} Cohort</span>
                  <span className="font-medium text-emerald-300">{current.label}</span>
                </div>
              </div>
            )}
          </div>

          {/* Right Proof Panel — Toasty Bros + AI Labs */}
          <div className="telemetry-card flex flex-col justify-between rounded-2xl p-4 lg:col-span-3">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-200">
                  <span>Toasty Bros</span>
                  <span className="font-medium text-emerald-300">PC Builds</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/[0.08]">
                  <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#34d399]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between text-xs text-slate-200">
                  <span>AI Labs</span>
                  <span className="font-medium text-emerald-300">AI & SaaS</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-white/[0.08]">
                  <div className="h-full w-3/4 rounded-full bg-[#3b82f6]" />
                </div>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-white/15">
              <div className="relative h-24 w-full">
                <Image
                  src="/creators/toasty-bros.jpg"
                  alt="Toasty Bros PC hardware sponsor collaboration"
                  fill
                  sizes="240px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/30 to-transparent" />
                <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center gap-2">
                  <Image
                    src="/creators/toasty-bros-avatar.jpg"
                    alt="Toasty Bros channel icon"
                    width={24}
                    height={24}
                    className="size-6 rounded-full border border-emerald-400/70 object-cover"
                  />
                  <p className="truncate text-xs font-medium text-slate-50">
                    Toasty Bros · AI Labs
                  </p>
                </div>
              </div>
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
          {/* Dynamic Island Top Chrome */}
          <div className="mb-2 flex items-center justify-between px-2 text-xs font-semibold text-slate-200">
            <span>HiQfluence</span>
            <div className="flex h-4 w-16 items-center justify-end rounded-full bg-black px-1.5 ring-1 ring-white/10">
              <span className="size-1.5 rounded-full bg-emerald-400" />
            </div>
            <span className="text-emerald-300">Film</span>
          </div>

          {/* Embedded Real HiQfluence Launch Video */}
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
