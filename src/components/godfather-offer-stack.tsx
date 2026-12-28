"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check } from "@/components/icons";

const brandStack = [
  {
    item: "Hand-Vetted US & UK Creator Shortlist (48h)",
    value: "50K–500K+ median views verified",
  },
  {
    item: "Two-Line Human Outreach & Rate Negotiation",
    value: "Zero spray-and-pray blasts",
  },
  {
    item: "Sample Unit Shipping & Launch Calendar Control",
    value: "Tracked door-to-upload",
  },
  {
    item: "1-Page Conversational Brief, FTC & UTM QA",
    value: "Zero robotic script reads",
  },
  {
    item: "Honest 7-Day & 30-Day Performance Readout",
    value: "Keep-or-cut Q2 scaling list",
  },
];

const creatorStack = [
  {
    item: "2 Custom Animated Cuts for Your Next Upload",
    value: "$0 upfront — test live on channel",
  },
  {
    item: "Pick From All 12 Formats (2D, 3D, Shorts & Frame)",
    value: "Tailored to your exact pacing",
  },
  {
    item: "Timed Frame-Accurate to Your Voiceover",
    value: "Delivered in 16:9 & 9:16 masters",
  },
  {
    item: "Priority Brand Sponsorship Matching",
    value: "50% signing / 50% live (15 days)",
  },
];

export function GodfatherOfferStack() {
  const [audience, setAudience] = useState<"brand" | "creator">("brand");

  const stack = audience === "brand" ? brandStack : creatorStack;

  return (
    <div className="overflow-hidden rounded-3xl border border-ink/12 bg-ink text-paper shadow-[0_30px_70px_-28px_rgba(10,15,36,0.65)]">
      <div className="border-b border-white/10 p-6 sm:p-8 lg:flex lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-lime">
            The Zero-Risk Offer &amp; Payout Rules
          </p>
          <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-paper">
            Zero retainers.{" "}
            <span className="font-serif font-normal italic text-lime">
              Proof before you pay.
            </span>
          </h2>
        </div>

        {/* Audience Toggle */}
        <div
          role="tablist"
          aria-label="Choose Brand or Creator offer"
          className="mt-5 inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1 lg:mt-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={audience === "brand"}
            onClick={() => setAudience("brand")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              audience === "brand"
                ? "bg-lime text-ink"
                : "text-paper/70 hover:text-paper"
            }`}
          >
            For Brands (48h Sprint)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={audience === "creator"}
            onClick={() => setAudience("creator")}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
              audience === "creator"
                ? "bg-lime text-ink"
                : "text-paper/70 hover:text-paper"
            }`}
          >
            For Creators (2 Cuts Free)
          </button>
        </div>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-paper/50">
            {audience === "brand"
              ? "Everything included in a 3–5 creator starter sprint"
              : "Everything included in your $0 trial animation pack"}
          </p>

          <ul className="mt-4 divide-y divide-white/10">
            {stack.map((row) => (
              <li
                key={row.item}
                className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="flex items-start gap-2.5 text-[0.9rem] font-medium text-paper">
                  <Check className="mt-0.5 size-4 shrink-0 text-lime" />
                  {row.item}
                </span>
                <span className="pl-6 font-mono text-[0.7rem] text-lime/90 sm:pl-0">
                  {row.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-lime/25 bg-white/[0.04] p-6 lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-lime/15 px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-lime">
            {audience === "brand" ? "Ironclad Guarantee" : "$0 Upfront Guarantee"}
          </span>

          {audience === "brand" ? (
            <>
              <p className="mt-4 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.03em] text-paper">
                $0 Monthly Retainer.
              </p>
              <p className="mt-3 text-[0.88rem] leading-relaxed text-paper/72">
                Creator rates are approved before any contract is signed. Clean{" "}
                <strong className="text-paper">50% on locked booking / 50% on live upload</strong>{" "}
                payout milestones—never chasing agencies for 90 days. If we don’t put a vetted
                US &amp; UK creator shortlist in your inbox inside{" "}
                <strong className="text-lime">48 hours</strong>, you owe nothing.
              </p>
            </>
          ) : (
            <>
              <p className="mt-4 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.03em] text-paper">
                First 2 Cuts. $0.
              </p>
              <p className="mt-3 text-[0.88rem] leading-relaxed text-paper/72">
                Send one voiceover clip. We animate two custom cuts and deliver them ready to
                publish. Only quote paid batches if the retention graph jumps on your own upload.
                And when we book sponsors for your channel, payouts clear{" "}
                <strong className="text-lime">50% signing / 50% within 15 days live</strong>.
              </p>
            </>
          )}

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              href={audience === "brand" ? "/#contact" : "/contact?role=creator"}
              className="btn btn-lime w-full"
            >
              <span>
                {audience === "brand"
                  ? "Claim Your 48h Creator Shortlist"
                  : "Claim Your 2 Free Animations"}
              </span>
              <ArrowUpRight className="arrow size-4" />
            </Link>
            <p className="text-center font-mono text-[0.66rem] uppercase tracking-[0.14em] text-paper/45">
              {audience === "brand"
                ? "Limited to 4 new brand sprints per month"
                : "Direct founder review — Adil Imteyaz & Areeb Faridy"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
