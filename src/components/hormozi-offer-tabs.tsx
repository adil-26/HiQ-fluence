"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { Check } from "@/components/icons";

const brandComparison = [
  {
    item: "Who gets picked",
    oldWay: "Creators pulled off subscriber count",
    hiqWay: "Hand-checked on median views across last 12–15 long-form videos",
  },
  {
    item: "Turnaround speed",
    oldWay: "3–4 weeks just to see a list",
    hiqWay: "Vetted shortlist + rate benchmarks shipped in 48 hours",
  },
  {
    item: "Proof before paying",
    oldWay: "Guessing from polished media kits",
    hiqWay: "Last 12 months of verified sponsor ads & comment sentiment checked",
  },
  {
    item: "Outreach & scripts",
    oldWay: "Robotic ad reads viewers skip",
    hiqWay: "Two-line human pitches + 1-page briefs in the creator's real voice",
  },
  {
    item: "Genre & scale range",
    oldWay: "Same 10 recycled mega-channels",
    hiqWay: "US & UK brands across PC tech (Toasty Bros), AI Labs, travel & 50K–250K channels",
  },
];

const brandValueStack = [
  "48-hour custom shortlist vetted on median views (zero dead channels)",
  "Last 12 months of competitor & category sponsor proof verified",
  "Direct outreach, rate negotiation & shipping coordination handled",
  "One-page briefs, FTC disclosure & rough-cut accuracy checks",
  "Clear post-launch numbers on views, clicks, codes & what to scale next",
];

const creatorValueStack = [
  "First 2 custom animations produced completely free — zero upfront catch",
  "Pick any of 12 styles: 2D Stickman/Cartoon/Explainer or 3D Cinematic/Horror/Doc",
  "Built specifically for intro hooks, explanation pacing & mid-roll retention",
  "Matched directly with paying hardware, travel & software brand sponsors",
  "You keep both trial animations cleanly even if we never work together again",
];

export function HormoziOfferTabs() {
  const [track, setTrack] = useState<"brand" | "creator">("brand");

  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink">
            Value Stack &amp; Side-by-Side Proof
          </span>
          <h2 className="display mt-5 text-[clamp(2rem,4.6vw,3.4rem)] text-ink">
            One agency built for{" "}
            <span className="serif-accent text-ink/75">both sides</span> of the
            video.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate">
            Toggle below to see the exact deliverables, turnaround speed, and
            risk-free guarantee depending on whether you run a brand or a
            YouTube channel.
          </p>

          {/* Toggle Switcher (Mobile-friendly flex wrap) */}
          <div className="mt-7 inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-2xl border border-ink/15 bg-white p-1.5 shadow-sm sm:rounded-full">
            <button
              type="button"
              onClick={() => setTrack("brand")}
              className={`rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 ${
                track === "brand"
                  ? "bg-ink text-paper"
                  : "text-slate hover:text-ink"
              }`}
            >
              For Brands (Book Creators)
            </button>
            <button
              type="button"
              onClick={() => setTrack("creator")}
              className={`rounded-full px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 ${
                track === "creator"
                  ? "bg-lime text-ink"
                  : "text-slate hover:text-ink"
              }`}
            >
              For Creators (2 Free Animations)
            </button>
          </div>
        </div>

        {track === "brand" ? (
          <div key="brand" className="tab-panel-in mt-12 grid gap-6 lg:grid-cols-12">
            {/* Value Stack Card (Blue + Green) */}
            <div className="flex flex-col justify-between rounded-3xl bg-ink p-8 text-paper shadow-lg lg:col-span-5">
              <div>
                <span className="inline-block rounded-full bg-lime px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-ink">
                  Brand Campaign Stack
                </span>
                <h3 className="display mt-4 text-3xl text-paper">
                  Everything handled from brief to live upload.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">
                  Built from real US &amp; UK campaigns across AI Labs, Toasty
                  Bros, PC hardware, desk setups, charging tech, and travel.
                </p>

                <ul className="mt-6 space-y-3.5 border-t border-white/15 pt-6">
                  {brandValueStack.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-sm leading-snug text-paper/85"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                        <Check className="size-3" />
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <ButtonLink href="/contact" variant="lime" className="w-full justify-center">
                  Get My 48h Creator Shortlist
                </ButtonLink>
                <p className="mt-2.5 text-center text-[0.72rem] text-paper/50">
                  No 6-month lock-ins · Straight median-view pricing
                </p>
              </div>
            </div>

            {/* Hormozi Comparison Table (Crisp White Card) */}
            <div className="rounded-3xl border border-ink/15 bg-white p-6 shadow-sm md:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink/10 pb-4">
                <h3 className="display text-xl text-ink">
                  Why most sponsor campaigns stall vs. how we run them
                </h3>
                <span className="rounded-full bg-paper-2 px-3 py-1 text-[0.68rem] font-medium text-ink">
                  48h Turnaround
                </span>
              </div>

              <div className="mt-4 divide-y divide-ink/10">
                {brandComparison.map((row) => (
                  <div
                    key={row.item}
                    className="grid gap-3 py-4 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="text-xs font-semibold uppercase tracking-[0.08em] text-ink sm:col-span-3">
                      {row.item}
                    </div>
                    <div className="rounded-xl bg-paper px-3 py-2 text-xs text-slate line-through decoration-slate/50 sm:col-span-4">
                      {row.oldWay}
                    </div>
                    <div className="flex items-start gap-2 rounded-xl border border-ink/10 bg-lime/25 px-3 py-2 text-xs font-medium text-ink sm:col-span-5">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-ink" />
                      <span>{row.hiqWay}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div key="creator" className="tab-panel-in mt-12 grid gap-6 lg:grid-cols-12">
            {/* Creator Value Stack (Blue + Green) */}
            <div className="flex flex-col justify-between rounded-3xl bg-ink p-8 text-paper shadow-lg lg:col-span-6">
              <div>
                <span className="inline-block rounded-full bg-lime px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-ink">
                  Creator Growth + Trial
                </span>
                <h3 className="display mt-4 text-3xl text-paper">
                  Better watch time + paid brand deals. First 2 animations free.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/65">
                  Send two rough voiceover moments or Shorts concepts. We animate
                  both in your chosen style free so you see real YouTube Studio
                  retention before paying a dollar.
                </p>

                <ul className="mt-6 space-y-3.5 border-t border-white/15 pt-6">
                  {creatorValueStack.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-sm leading-snug text-paper/85"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                        <Check className="size-3" />
                      </span>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/15 pt-6">
                <ButtonLink href="/contact" variant="lime" className="w-full justify-center">
                  Claim My 2 Free Animations
                </ButtonLink>
              </div>
            </div>

            {/* Risk Reversal Guarantee Box (Green + Crisp White) */}
            <div className="flex flex-col justify-between rounded-3xl border border-ink/15 bg-white p-8 shadow-sm lg:col-span-6">
              <div>
                <span className="inline-block rounded-full bg-ink px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-paper">
                  Zero-Risk Creator Guarantee
                </span>
                <h3 className="display mt-4 text-3xl text-ink">
                  Don&apos;t pay an editor until your own viewers prove it works.
                </h3>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate">
                  <p>
                    1. <strong className="text-ink">Pick any 2 styles</strong>{" "}
                    from our 12 animation formats below — from fast 2D Stickman
                    cutaways to 3D Cinematic cold opens.
                  </p>
                  <p>
                    2. <strong className="text-ink">Drop two timestamps</strong>{" "}
                    or Shorts hooks where retention normally dips on your channel.
                  </p>
                  <p>
                    3. <strong className="text-ink">Test live on YouTube.</strong>{" "}
                    Keep both finished animations completely free — whether you
                    book paid packs afterward or not.
                  </p>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-ink/15 bg-lime p-5 text-ink">
                <p className="text-xs font-bold uppercase tracking-[0.1em]">
                  Bonus: Brand Deal Priority
                </p>
                <p className="mt-1.5 text-sm leading-snug text-ink/85">
                  Creators in our roster also get matched directly with paying
                  PC tech, travel, and SaaS sponsors without cold chasing.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
