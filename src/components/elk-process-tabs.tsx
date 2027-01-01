"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "@/components/icons";

const brandSteps = [
  {
    num: "1",
    title: "Discovery & Audit",
    text: "Starting from your brand deal, we audit 300+ US & UK channels across last 12 uploads & 12-mo sponsors—no engagement bait.",
    stage: "audit",
  },
  {
    num: "2",
    title: "Creator Matching",
    text: "Custom brand-fit shortlist inside 48 hours with sponsor history & direct contacts—quoted per roster ($0 retainer).",
    stage: "match",
  },
  {
    num: "3",
    title: "Booking & Launch",
    text: "50% due at creator booking & kit shipment. Negotiation, contracts, 1-page briefs, and rough-cut QA.",
    stage: "launch",
  },
  {
    num: "4",
    title: "Results & Scale",
    text: "50% due upon live upload & tracked link verification. Reinvest cleanly into top performers.",
    stage: "scale",
  },
] as const;

const creatorSteps = [
  {
    num: "1",
    title: "Channel Onboarding",
    text: "Share your channel or voiceover—whether you want vetted brand sponsorships or free test animations.",
    stage: "audit",
  },
  {
    num: "2",
    title: "Pitches or 2 Free Cuts",
    text: "We pitch relevant US & UK tech/SaaS brands or deliver 2 custom animated cuts ($0 upfront).",
    stage: "match",
  },
  {
    num: "3",
    title: "Deals & Formats",
    text: "Rate negotiation, 1-page briefs, and paperwork handled cleanly across 12 2D/3D animation formats.",
    stage: "launch",
  },
  {
    num: "4",
    title: "Get Paid & Grow",
    text: "Deliver on schedule, get paid 50% booking / 50% live upload, and boost minute-three retention.",
    stage: "scale",
  },
] as const;

function StageIllustration({ stage }: { stage: "audit" | "match" | "launch" | "scale" }) {
  return (
    <div
      aria-hidden="true"
      className="mt-auto overflow-hidden rounded-xl border border-[#0b0b0b]/18 bg-[#f3f1ec]"
    >
      <svg viewBox="0 0 200 110" className="block h-auto w-full">
        {/* Subtle drafting paper grid lines */}
        <path
          d="M40 0v110M80 0v110M120 0v110M160 0v110M0 36h200M0 74h200"
          stroke="#0b0b0b"
          strokeOpacity="0.07"
          strokeWidth="0.75"
        />
        {stage === "audit" ? (
          <>
            <rect x="34" y="18" width="132" height="74" rx="10" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.6" />
            <circle cx="74" cy="48" r="11" fill="none" stroke="#0b0b0b" strokeWidth="1.6" />
            <path d="M56 78 C56 62 92 62 92 78 Z" fill="none" stroke="#0b0b0b" strokeWidth="1.6" />
            <path d="M104 42 H148" stroke="#e3141c" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M104 56 H136" stroke="#0b0b0b" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
            <path d="M104 68 H128" stroke="#e3141c" strokeWidth="1.8" strokeDasharray="3 3" strokeLinecap="round" />
          </>
        ) : stage === "match" ? (
          <>
            <circle cx="52" cy="55" r="17" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.6" />
            <circle cx="52" cy="55" r="6" fill="none" stroke="#e3141c" strokeWidth="1.5" />
            <path d="M72 55 H128" stroke="#e3141c" strokeWidth="2.5" className="dash-flow" />
            <circle cx="100" cy="55" r="5" fill="#e3141c" />
            <rect x="132" y="37" width="36" height="36" rx="8" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.6" />
            <path d="M142 55 l5 5 11-11" fill="none" stroke="#e3141c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : stage === "launch" ? (
          <>
            <rect x="34" y="20" width="132" height="70" rx="10" fill="#ffffff" stroke="#0b0b0b" strokeWidth="1.6" />
            <polygon points="88,38 122,55 88,72" fill="none" stroke="#e3141c" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M50 79 H150" stroke="#0b0b0b" strokeWidth="1.6" strokeLinecap="round" opacity="0.35" />
            <path d="M50 79 H114" stroke="#e3141c" strokeWidth="2.8" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M28 84 L70 58 L108 66 L168 24" fill="none" stroke="#e3141c" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="70" cy="58" r="3.5" fill="#0b0b0b" />
            <circle cx="108" cy="66" r="3.5" fill="#0b0b0b" />
            <circle cx="168" cy="24" r="5.5" fill="#e3141c" />
            <line x1="28" y1="88" x2="172" y2="88" stroke="#0b0b0b" strokeWidth="1.4" opacity="0.45" />
          </>
        )}
      </svg>
    </div>
  );
}

export function ElkProcessTabs() {
  const [tab, setTab] = useState<"brands" | "creators">("brands");
  const cards = tab === "brands" ? brandSteps : creatorSteps;

  return (
    <div>
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
          <span className="h-[1.5px] w-7 bg-[#e3141c]" />
          <span>Our Process</span>
          <span className="h-[1.5px] w-7 bg-[#e3141c]" />
        </p>
        <h2 className="mt-3 font-display text-[clamp(2.3rem,5vw,4rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
          How we work
        </h2>
        <p className="mt-3 font-serif text-[1.06rem] italic text-[#555555]">
          We help US &amp; UK brands and creators launch and scale high-performing partnerships from
          start to finish.
        </p>

        {/* Elk Talent Style Pill Switcher */}
        <div
          role="tablist"
          aria-label="Process perspective"
          className="mt-7 inline-flex rounded-full border border-[#0b0b0b]/20 bg-[#f3f1ec] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === "brands"}
            onClick={() => setTab("brands")}
            className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
              tab === "brands"
                ? "bg-[#e3141c] text-white"
                : "text-[#0b0b0b]/70 hover:text-[#0b0b0b]"
            }`}
          >
            For Brands
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "creators"}
            onClick={() => setTab("creators")}
            className={`rounded-full px-6 py-2.5 text-sm font-semibold transition ${
              tab === "creators"
                ? "bg-[#e3141c] text-white"
                : "text-[#0b0b0b]/70 hover:text-[#0b0b0b]"
            }`}
          >
            For Creators
          </button>
        </div>
      </div>

      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <li
            key={`${tab}-${card.num}`}
            className="relative flex flex-col justify-between rounded-2xl border border-[#0b0b0b]/18 bg-white p-6"
          >
            <div>
              <span className="absolute right-5 top-5 flex size-8 items-center justify-center rounded-full border border-[#e3141c] bg-[#e3141c] text-sm font-bold text-white">
                {card.num}
              </span>
              <h3 className="pr-10 font-display text-[1.4rem] font-normal uppercase leading-[1.06] tracking-[0.02em] text-[#0b0b0b]">
                {card.title}
              </h3>
              <p className="mt-2.5 text-[0.88rem] leading-relaxed text-[#555555]">{card.text}</p>
            </div>
            <div className="mt-5">
              <StageIllustration stage={card.stage} />
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-9 text-center">
        <Link
          href="/#contact"
          className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0b0b0b] bg-[#e3141c] px-9 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#0b0b0b]"
        >
          <span>{tab === "brands" ? "Get Started — 48h Shortlist" : "Claim 2 Free Animations"}</span>
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
