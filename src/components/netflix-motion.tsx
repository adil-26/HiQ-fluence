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
      <div className="mb-4 flex items-center justify-end gap-2">
        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Scroll animation styles left"
            className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-white/80 transition hover:border-[#e3141c] hover:text-[#e3141c]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Scroll animation styles right"
            className="flex size-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-sm text-white/80 transition hover:border-[#e3141c] hover:text-[#e3141c]"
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
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[radial-gradient(circle_at_30%_25%,rgba(227,20,28,0.28),rgba(11,11,11,0.98)_72%)] p-3.5">
              <svg
                viewBox="0 0 240 120"
                className="absolute inset-0 h-full w-full opacity-60 transition-transform duration-700 group-hover:scale-110"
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
                  stroke={i % 2 === 0 ? "#e3141c" : "#ffffff"}
                  strokeWidth="2"
                  className="dash-flow"
                />
                <circle
                  cx={60 + ((i * 23) % 120)}
                  cy={35 + ((i * 19) % 50)}
                  r="18"
                  stroke="rgba(227,20,28,0.45)"
                  strokeWidth="1"
                  fill="rgba(227,20,28,0.1)"
                />
              </svg>

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-black/65 px-2 py-0.5 font-mono text-[0.6rem] font-semibold text-white/85 ring-1 ring-white/15">
                    #{style.index}
                  </span>
                  <span className="rounded-full bg-[#e3141c] px-2 py-0.5 text-[0.6rem] font-semibold text-white">
                    2 Free
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[0.64rem] font-medium text-white/75">
                    AI + After Effects
                  </span>
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#e3141c] text-[0.65rem] font-bold text-white opacity-95 transition-transform duration-300 group-hover:scale-110">
                    ▶
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <h3 className="text-sm font-semibold text-white transition-colors group-hover:text-[#e3141c]">
                  {style.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/65">
                  {style.bestFor}
                </p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2.5 text-[0.66rem] font-medium text-white/55 group-hover:text-[#e3141c]">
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
