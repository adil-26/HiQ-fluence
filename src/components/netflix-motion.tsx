"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/icons";
import { animationStyles } from "@/lib/content";

export function NetflixIntroOverlay({
  replaySignal = 0,
}: {
  replaySignal?: number;
}) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const show = setTimeout(() => setVisible(true), 0);
    const hide = setTimeout(() => setVisible(false), 1500);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [replaySignal]);

  if (!visible) return null;

  return (
    <div
      key={replaySignal}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#040706]"
    >
      {/* Spectrum light ribbons sweeping smoothly across stage */}
      <div className="netflix-streak absolute inset-y-0 left-0 w-1/2 bg-[linear-gradient(90deg,transparent,rgba(110,231,183,0.22),rgba(56,189,248,0.26),transparent)] blur-2xl" />

      {/* Center Netflix-style Folded H Emblem + Wordmark Zoom */}
      <div className="netflix-stage-wrap relative flex flex-col items-center">
        <div className="relative h-24 w-20">
          {/* Left vertical emerald pillar */}
          <span className="netflix-bar-left absolute bottom-0 left-1 top-0 w-4 rounded-sm bg-gradient-to-t from-[#059669] via-[#6ee7b7] to-[#c8f53c] shadow-[0_0_28px_rgba(110,231,183,0.6)]" />
          {/* Diagonal cobalt-emerald connecting ribbon */}
          <span className="netflix-bar-diag absolute left-5 top-[42%] h-3.5 w-10 rounded-sm bg-gradient-to-r from-[#38bdf8] to-[#6ee7b7] shadow-[0_0_22px_rgba(56,189,248,0.55)]" />
          {/* Right vertical pillar */}
          <span className="netflix-bar-right absolute bottom-0 right-1 top-0 w-4 rounded-sm bg-gradient-to-b from-[#38bdf8] via-[#6ee7b7] to-[#059669] shadow-[0_0_28px_rgba(56,189,248,0.5)]" />
        </div>
        <p className="mt-5 font-display text-sm font-semibold uppercase text-paper/90">
          HiQfluence
        </p>
      </div>
    </div>
  );
}

export function ReplayIntroPill({ onReplay }: { onReplay: () => void }) {
  return (
    <button
      type="button"
      onClick={onReplay}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-[0.65rem] text-paper/75 transition hover:border-emerald-400/45 hover:text-[#6ee7b7]"
    >
      <span className="text-[#6ee7b7]">▶</span>
      REPLAY INTRO
    </button>
  );
}

export function HeroStageWithNetflixIntro() {
  const [replayCount, setReplayCount] = useState(0);

  return (
    <>
      <NetflixIntroOverlay replaySignal={replayCount} />
      <div className="mb-3 flex items-center justify-center gap-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-[#6ee7b7]">
          <span className="size-1.5 rounded-full bg-[#6ee7b7]" />
          US & UK Brands · Toasty Bros & AI Labs
        </div>
        <ReplayIntroPill onReplay={() => setReplayCount((c) => c + 1)} />
      </div>
    </>
  );
}

export function NetflixStyleRail() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
            ● NETFLIX-STYLE PRODUCTION RAIL · 12 FORMATS
          </p>
          <p className="mt-1 text-xs text-paper/60">
            Hover or swipe any card to preview style fit — first 2 animations free.
          </p>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll animation styles left"
            className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-paper/80 transition hover:border-emerald-400/50 hover:text-[#6ee7b7]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll animation styles right"
            className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-paper/80 transition hover:border-emerald-400/50 hover:text-[#6ee7b7]"
          >
            →
          </button>
        </div>
      </div>

      {/* Horizontal Smooth Scroll Carousel with Netflix Hover Scale + Sibling Softening */}
      <div
        ref={railRef}
        className="netflix-rail group/rail flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2"
      >
        {animationStyles.map((style, i) => (
          <Link
            key={style.name}
            href="/contact?role=creator"
            className="netflix-card group relative flex w-[265px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-white/10 bg-[#090e0c] sm:w-[290px]"
          >
            {/* 16:9 Animated Visual Preview Frame */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[radial-gradient(circle_at_30%_25%,rgba(16,185,129,0.22),rgba(8,14,12,0.95)_70%)] p-3.5">
              {/* Animated background vector ribbon */}
              <svg
                viewBox="0 0 240 120"
                className="absolute inset-0 h-full w-full opacity-55 transition-transform duration-700 group-hover:scale-110"
                aria-hidden="true"
              >
                <path
                  d={
                    i % 3 === 0
                      ? "M-10 95 C45 30, 125 110, 250 25"
                      : i % 3 === 1
                        ? "M-10 40 C65 95, 165 15, 250 80"
                        : "M-10 70 C75 20, 155 100, 250 45"
                  }
                  fill="none"
                  stroke={i % 2 === 0 ? "#6ee7b7" : "#38bdf8"}
                  strokeWidth="2"
                  className="dash-flow"
                />
                <circle
                  cx={60 + ((i * 23) % 120)}
                  cy={35 + ((i * 19) % 50)}
                  r="18"
                  stroke="rgba(110,231,183,0.3)"
                  strokeWidth="1"
                  fill="rgba(110,231,183,0.06)"
                />
              </svg>

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded bg-black/55 px-2 py-0.5 font-mono text-[0.6rem] font-semibold text-[#6ee7b7] ring-1 ring-white/10">
                    #{style.index}
                  </span>
                  <span className="rounded bg-[#6ee7b7]/20 px-2 py-0.5 font-mono text-[0.58rem] font-semibold text-[#6ee7b7]">
                    2 FREE
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.62rem] text-paper/70">
                    AI + AFTER EFFECTS
                  </span>
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#6ee7b7] text-[0.65rem] font-bold text-[#050a08] opacity-85 transition-transform duration-300 group-hover:scale-110 group-hover:opacity-100">
                    ▶
                  </span>
                </div>
              </div>
            </div>

            {/* Metadata Drawer */}
            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-semibold text-paper transition-colors group-hover:text-[#6ee7b7]">
                  {style.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-paper/60">
                  {style.bestFor}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-2.5 font-mono text-[0.62rem] text-paper/45 group-hover:text-[#6ee7b7]">
                <span>TRY FREE CUT</span>
                <ArrowRight className="size-3" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
