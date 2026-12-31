"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "@/components/icons";

const brandSteps = [
  {
    num: "1",
    title: "Discovery & Audit",
    text: "We align on goals, target ROI, and audit US & UK channels across their last 12 non-Short uploads.",
    stage: "audit",
  },
  {
    num: "2",
    title: "Creator Matching",
    text: "Curated shortlist inside 48 hours—never a marketplace dump. Quoted per roster ($0 monthly retainer).",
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
    <div aria-hidden="true" className="mt-auto overflow-hidden rounded-xl bg-[#0b0b0b]">
      <svg viewBox="0 0 200 110" className="block h-auto w-full">
        {stage === "audit" ? (
          <>
            <rect x="34" y="18" width="132" height="74" rx="10" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.35" />
            <circle cx="74" cy="48" r="11" fill="#ffffff" />
            <path d="M56 78 C56 62 92 62 92 78 Z" fill="#ffffff" />
            <rect x="104" y="38" width="46" height="8" rx="4" fill="#e3141c" />
            <rect x="104" y="54" width="34" height="6" rx="3" fill="#ffffff" opacity="0.65" />
          </>
        ) : stage === "match" ? (
          <>
            <circle cx="54" cy="55" r="16" fill="#ffffff" />
            <path d="M74 55 H126" stroke="#e3141c" strokeWidth="4" className="dash-flow" />
            <circle cx="100" cy="55" r="6" fill="#e3141c" />
            <rect x="132" y="37" width="36" height="36" rx="8" fill="#ffffff" />
          </>
        ) : stage === "launch" ? (
          <>
            <rect x="36" y="22" width="128" height="66" rx="10" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.35" />
            <polygon points="88,40 120,55 88,70" fill="#e3141c" />
            <rect x="52" y="76" width="96" height="4" rx="2" fill="#e3141c" opacity="0.7" />
          </>
        ) : (
          <>
            <path d="M30 82 L72 60 L108 68 L166 28" fill="none" stroke="#e3141c" strokeWidth="4" strokeLinecap="round" />
            <circle cx="166" cy="28" r="6" fill="#ffffff" />
            <line x1="30" y1="88" x2="170" y2="88" stroke="#ffffff" strokeWidth="1.5" opacity="0.35" />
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
          <span className="h-[2px] w-7 bg-[#e3141c]" />
          <span>Our Process</span>
          <span className="h-[2px] w-7 bg-[#e3141c]" />
        </p>
        <h2 className="mt-3 font-display text-[clamp(2.3rem,5vw,4rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
          How we work
        </h2>
        <p className="mt-3 text-[0.98rem] leading-relaxed text-[#555555]">
          We help US &amp; UK brands and creators launch and scale high-performing partnerships from
          start to finish.
        </p>

        {/* Elk Talent Style Pill Switcher */}
        <div
          role="tablist"
          aria-label="Process perspective"
          className="mt-7 inline-flex rounded-full border border-[#0b0b0b]/15 bg-white p-1"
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
            className="relative flex flex-col justify-between rounded-2xl border border-[#0b0b0b]/10 bg-white p-6 shadow-[0_14px_34px_-24px_rgba(11,11,11,0.22)]"
          >
            <div>
              <span className="absolute right-5 top-5 flex size-8 items-center justify-center rounded-full bg-[#e3141c] text-sm font-bold text-white">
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
          className="inline-flex items-center gap-2 rounded-full bg-[#e3141c] px-9 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#0b0b0b]"
        >
          <span>{tab === "brands" ? "Get Started — 48h Shortlist" : "Claim 2 Free Animations"}</span>
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
