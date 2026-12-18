"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowRight } from "@/components/icons";
import { animationStyles } from "@/lib/content";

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
          <p className="text-xs font-medium text-indigo-300">
            12 Production Formats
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
            className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-paper/80 transition hover:border-indigo-400/50 hover:text-paper"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll animation styles right"
            className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-paper/80 transition hover:border-indigo-400/50 hover:text-paper"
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
            className="netflix-card group relative flex w-[265px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b12] sm:w-[290px]"
          >
            {/* 16:9 Animated Visual Preview Frame */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[radial-gradient(circle_at_30%_25%,rgba(79,70,229,0.28),rgba(8,8,14,0.96)_72%)] p-3.5">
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
                  stroke="rgba(129,140,248,0.35)"
                  strokeWidth="1"
                  fill="rgba(79,70,229,0.08)"
                />
              </svg>

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-black/55 px-2 py-0.5 font-mono text-[0.6rem] font-semibold text-paper/80 ring-1 ring-white/10">
                    #{style.index}
                  </span>
                  <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 text-[0.6rem] font-semibold text-emerald-300">
                    2 Free
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[0.64rem] font-medium text-paper/70">
                    AI + After Effects
                  </span>
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#4f46e5] text-[0.65rem] font-bold text-white opacity-90 transition-transform duration-300 group-hover:scale-110">
                    ▶
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-semibold text-paper transition-colors group-hover:text-indigo-300">
                  {style.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-paper/60">
                  {style.bestFor}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-2.5 text-[0.66rem] font-medium text-paper/45 group-hover:text-emerald-300">
                <span>Try free cut</span>
                <ArrowRight className="size-3" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
