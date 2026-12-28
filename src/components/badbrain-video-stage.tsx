"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Play } from "@/components/icons";

type ShowcaseItem = {
  id: string;
  tag: string;
  label: string;
  creator: string;
  title: string;
  metricA: string;
  metricB: string;
  summary: string;
  type: "mp4" | "youtube";
  src: string;
};

const showcaseItems: ShowcaseItem[] = [
  {
    id: "hiqfluence-reel",
    tag: "Studio Reel · In-House",
    label: "HiQfluence Motion Reel",
    creator: "HiQfluence Studio",
    title: "AI + After Effects brand & creator retention reel",
    metricA: "12 Formats",
    metricB: "First 2 Cuts $0",
    summary:
      "Built in-house by our animation team: kinetic brand openers, voiceover-timed cutaways, and retention-focused edits for creators who want viewers watching past minute three.",
    type: "mp4",
    src: "/videos/hiqfluence-launch.mp4",
  },
  {
    id: "toasty-bros-gpu",
    tag: "Verified Brand Partner",
    label: "Toasty Bros · Hardware",
    creator: "Toasty Bros (USA · 958K subs)",
    title: "Custom PC build & hardware sponsorship integration",
    metricA: "93.7K Median Views",
    metricB: "High Buyer Intent",
    summary:
      "Real product integration in front of PC builders actively shopping for upgrades. Natural on-camera testing beats stiff script reads every single time.",
    type: "youtube",
    src: "https://www.youtube-nocookie.com/embed/qgjqwwL6Spk?rel=0&modestbranding=1",
  },
  {
    id: "toasty-bros-laptop",
    tag: "Verified Brand Partner",
    label: "Toasty Bros · Laptop Test",
    creator: "Toasty Bros · Benchmark Format",
    title: "Real-world gaming benchmark format viewers watch to the end",
    metricA: "Full Mid-Roll Hold",
    metricB: "Zero Fluke Spike",
    summary:
      "Hands-on creator reviews where viewers actually trust the recommendation before clicking through to buy.",
    type: "youtube",
    src: "https://www.youtube-nocookie.com/embed/491KyMcBLyY?rel=0&modestbranding=1",
  },
  {
    id: "setup-benchmark",
    tag: "Category Benchmark · Tech",
    label: "Desk & Chair Integration",
    creator: "ScatterVolt (USA · Setup Niche)",
    title: "Ergonomic desk & hardware walkthrough benchmark",
    metricA: "50K–250K Band",
    metricB: "US & UK Roster",
    summary:
      "Representative benchmark from the exact US & UK desk-setup and ergonomic hardware niche we book for consumer tech and SaaS brands.",
    type: "youtube",
    src: "https://www.youtube-nocookie.com/embed/7w2e8xTqubk?rel=0&modestbranding=1",
  },
];

export function BadBrainVideoStage({ compact = false }: { compact?: boolean }) {
  const [activeId, setActiveId] = useState<string>(showcaseItems[0].id);
  const [muted, setMuted] = useState(true);
  const active = showcaseItems.find((item) => item.id === activeId) ?? showcaseItems[0];

  return (
    <div className="telemetry-panel relative overflow-hidden rounded-2xl p-3 sm:p-5">
      {/* Subtle kinetic ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(200,245,60,0.16),transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.14),transparent_70%)] blur-2xl"
      />

      {/* Top Selector Rail */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex flex-wrap gap-1.5">
          {showcaseItems.map((item) => {
            const isSelected = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.72rem] font-medium transition-all duration-200 ${
                  isSelected
                    ? "bg-lime text-ink shadow-[0_0_20px_rgba(200,245,60,0.28)]"
                    : "border border-white/12 bg-white/[0.04] text-paper/75 hover:border-white/30 hover:text-paper"
                }`}
              >
                <Play className="size-2.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <span className="hidden items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-lime sm:inline-flex">
          <span className="pulse-ring inline-block size-2 rounded-full bg-lime" />
          Live Video Proof
        </span>
      </div>

      {/* Main Player + Proof Sidebar */}
      <div className={`relative z-10 mt-4 grid gap-4 ${compact ? "lg:grid-cols-12 lg:items-stretch" : "lg:grid-cols-12 lg:items-center"}`}>
        <div className="lg:col-span-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/12 bg-black shadow-2xl">
            {active.type === "mp4" ? (
              <>
                <video
                  key={active.src}
                  src={active.src}
                  autoPlay
                  loop
                  muted={muted}
                  playsInline
                  controls
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setMuted((prev) => !prev)}
                  className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/70 px-3 py-1 text-[0.68rem] font-medium text-paper backdrop-blur-md transition hover:border-lime hover:text-lime"
                >
                  {muted ? "Unmute Audio" : "Mute Audio"}
                </button>
              </>
            ) : (
              <iframe
                key={active.src}
                src={active.src}
                title={active.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            )}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 lg:col-span-4">
          <div>
            <span className="inline-flex rounded-full border border-lime/35 bg-lime/10 px-2.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-lime">
              {active.tag}
            </span>
            <h3 className="mt-3 font-display text-[1.2rem] font-semibold leading-snug tracking-[-0.02em] text-paper">
              {active.title}
            </h3>
            <p className="mt-1.5 text-[0.74rem] font-medium text-paper/55">{active.creator}</p>
            <p className="mt-3 text-[0.84rem] leading-relaxed text-paper/75">{active.summary}</p>
          </div>

          <div className="mt-5 space-y-3 border-t border-white/10 pt-4">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-white/10 bg-black/30 p-2.5">
                <p className="text-[0.58rem] uppercase tracking-[0.14em] text-paper/45">Signal</p>
                <p className="mt-0.5 text-[0.78rem] font-semibold text-lime">{active.metricA}</p>
              </div>
              <div className="rounded-lg border border-white/10 bg-black/30 p-2.5">
                <p className="text-[0.58rem] uppercase tracking-[0.14em] text-paper/45">Standard</p>
                <p className="mt-0.5 text-[0.78rem] font-semibold text-paper">{active.metricB}</p>
              </div>
            </div>

            <Link
              href={active.type === "mp4" ? "/creator-animation" : "/#contact"}
              className="btn btn-lime w-full !min-h-[2.6rem] !text-[0.82rem]"
            >
              <span>{active.type === "mp4" ? "Claim 2 Free Animations" : "Book Similar Creators"}</span>
              <ArrowUpRight className="arrow size-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
