import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { ArrowRight, Check } from "@/components/icons";
import { Reveal } from "@/components/reveal";

export const metadata: Metadata = {
  title: "HiQfluence — Influencer Marketing for US & UK Brands",
  description:
    "HiQfluence connects US & UK brands with median-view vetted YouTube creators across tech, travel, and SaaS — proven with Toasty Bros and AI Labs.",
};

const brandPillars = [
  {
    index: "01",
    title: "Median-View Vetting",
    body: "Last 12–15 non-Short uploads audited plus 12-month sponsor proof. Never subscriber vanity.",
    tag: "48h Shortlist",
  },
  {
    index: "02",
    title: "Direct Human Outreach",
    body: "Two-line creator pitches, sample gear shipping, one-page briefs, and rough-cut QA.",
    tag: "US & UK Creators",
  },
  {
    index: "03",
    title: "Sprint-First Scaling",
    body: "Start with a 3–5 channel test sprint and plain 7/30-day numbers. Zero bloated retainers.",
    tag: "3–5 Creator Test",
  },
];

export default function HomePage() {
  return (
    <div className="obsidian-canvas overflow-x-clip text-paper">
      {/* SECTION 1 — Centered Hero + Luminous Frosted Glass Dashboard & iPhone Pro UI */}
      <section className="relative pb-20 pt-12 md:pb-28 md:pt-16">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="glass-pill inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[0.72rem] font-medium text-paper/85">
              <span className="size-1.5 rounded-full bg-lime shadow-[0_0_8px_#c8f53c]" />
              Proven with Toasty Bros & AI Labs · US & UK Brands
            </div>

            <h1 className="display mx-auto mt-6 max-w-[17ch] text-[clamp(2.35rem,5.4vw,4.5rem)] leading-[0.98] tracking-[-0.03em] text-paper">
              Sponsor creators who{" "}
              <span className="serif-accent font-normal text-lime">move real buyers.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-[46ch] text-[0.96rem] leading-relaxed text-paper/65 sm:text-[1.04rem]">
              We vet YouTube channels by 12-month median views and deliver vetted
              shortlists, briefs, and campaign tracking inside 48 hours.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/contact" variant="lime" arrow>
                Get a 48h Shortlist
              </ButtonLink>
              <Link
                href="/creator-animation"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-paper/85 transition hover:border-lime/40 hover:text-lime"
              >
                <span>Creator Animation (2 Free)</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            {/* Minimal Brand Proof Strip */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[0.74rem] font-semibold uppercase tracking-[0.16em] text-paper/45">
              <span>Toasty Bros</span>
              <span className="text-paper/20">•</span>
              <span>AI Labs</span>
              <span className="text-paper/20">•</span>
              <span>Consumer Tech</span>
              <span className="text-paper/20">•</span>
              <span>Travel Gear</span>
              <span className="text-paper/20">•</span>
              <span>SaaS Tools</span>
            </div>
          </Reveal>

          {/* Frosted Glass UI Window + Realistic iPhone Pro Frame */}
          <div className="relative mx-auto mt-12 w-full max-w-5xl md:mt-16">
            {/* Orbital Light Ring Behind Glass Window */}
            <div
              aria-hidden="true"
              className="aurora-ring pointer-events-none absolute -inset-x-6 -top-8 bottom-8 rounded-full opacity-55"
            />

            <div className="relative grid items-end gap-6 lg:grid-cols-12">
              {/* Desktop Frosted Glass Campaign Deck */}
              <Reveal delay={80} className="lg:col-span-8">
                <div className="glass-panel rounded-[1.75rem] p-4 text-left sm:p-6">
                  {/* Top Window Bar */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="size-2.5 rounded-full bg-white/20" />
                      <span className="size-2.5 rounded-full bg-white/20" />
                      <span className="size-2.5 rounded-full bg-lime/80" />
                      <span className="ml-2 text-xs font-medium text-paper/70">
                        hiqfluence.com / brand-campaign-desk
                      </span>
                    </div>
                    <span className="rounded-full border border-lime/35 bg-lime/15 px-2.5 py-0.5 text-[0.68rem] font-semibold text-lime">
                      ● Live Vetting
                    </span>
                  </div>

                  {/* Top 3 KPI Glass Cards */}
                  <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3.5">
                    <div className="glass-card rounded-2xl p-3 sm:p-4">
                      <p className="text-[0.66rem] uppercase tracking-[0.1em] text-paper/50">
                        Shortlist SLA
                      </p>
                      <p className="mt-1.5 font-sans text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                        48 Hours
                      </p>
                    </div>
                    <div className="glass-card rounded-2xl p-3 sm:p-4">
                      <p className="text-[0.66rem] uppercase tracking-[0.1em] text-paper/50">
                        Channel Floor
                      </p>
                      <p className="mt-1.5 font-sans text-xl font-semibold tracking-tight text-lime sm:text-2xl">
                        50K–500K+
                      </p>
                    </div>
                    <div className="glass-card rounded-2xl p-3 sm:p-4">
                      <p className="text-[0.66rem] uppercase tracking-[0.1em] text-paper/50">
                        Active Markets
                      </p>
                      <p className="mt-1.5 font-sans text-xl font-semibold tracking-tight text-paper sm:text-2xl">
                        US & UK
                      </p>
                    </div>
                  </div>

                  {/* Bottom Row: Campaign Pacing Curve + Verified Toasty Bros Photo Card */}
                  <div className="mt-3.5 grid gap-3.5 sm:grid-cols-12">
                    <div className="glass-card rounded-2xl p-4 sm:col-span-7">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-semibold text-paper">
                          Median View Consistency
                        </p>
                        <span className="text-[0.68rem] text-lime">
                          Last 12 Uploads
                        </span>
                      </div>
                      <svg
                        viewBox="0 0 320 110"
                        className="mt-3 h-28 w-full overflow-visible"
                        aria-hidden="true"
                      >
                        <defs>
                          <linearGradient id="brandWave" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#38bdf8" />
                            <stop offset="100%" stopColor="#c8f53c" />
                          </linearGradient>
                          <linearGradient id="brandFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
                            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0 84 C42 78, 68 38, 112 48 C156 58, 184 26, 232 34 C272 40, 294 14, 320 18 L320 110 L0 110 Z"
                          fill="url(#brandFill)"
                        />
                        <path
                          d="M0 84 C42 78, 68 38, 112 48 C156 58, 184 26, 232 34 C272 40, 294 14, 320 18"
                          fill="none"
                          stroke="url(#brandWave)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <circle cx="232" cy="34" r="4.5" fill="#c8f53c" />
                        <circle
                          cx="232"
                          cy="34"
                          r="10"
                          fill="#c8f53c"
                          fillOpacity="0.2"
                        />
                      </svg>
                      <div className="mt-1 flex justify-between text-[0.65rem] text-paper/40">
                        <span>M1</span>
                        <span>M4</span>
                        <span>M8</span>
                        <span>M12</span>
                      </div>
                    </div>

                    <div className="glass-card relative overflow-hidden rounded-2xl sm:col-span-5">
                      <div className="relative h-36 w-full sm:h-full sm:min-h-[168px]">
                        <Image
                          src="/creators/toasty-bros.jpg"
                          alt="Toasty Bros PC hardware sponsor collaboration"
                          fill
                          sizes="(min-width: 1024px) 22vw, 90vw"
                          className="object-cover object-center"
                          priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050814] via-[#050814]/35 to-transparent" />
                        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2.5">
                          <Image
                            src="/creators/toasty-bros-avatar.jpg"
                            alt="Toasty Bros avatar"
                            width={34}
                            height={34}
                            className="size-8 rounded-full border border-lime/70 object-cover"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-paper">
                              Toasty Bros
                            </p>
                            <p className="truncate text-[0.66rem] text-lime">
                              Verified PC Campaign + AI Labs
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Realistic iPhone Pro Frosted Glass UI View */}
              <Reveal delay={140} className="mx-auto w-full max-w-[290px] lg:col-span-4">
                <div className="iphone-bezel">
                  <div className="iphone-screen flex flex-col justify-between p-4 text-left">
                    {/* iOS Top Bar + Dynamic Island */}
                    <div>
                      <div className="flex items-center justify-between px-1 text-[0.66rem] font-semibold text-paper/80">
                        <span>9:41</span>
                        <div className="h-5 w-20 rounded-full bg-black/95 ring-1 ring-white/10" />
                        <span>5G</span>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div>
                          <p className="text-[0.62rem] uppercase tracking-[0.14em] text-lime">
                            Brand Brief Live
                          </p>
                          <p className="text-sm font-semibold text-paper">
                            Campaign Control
                          </p>
                        </div>
                        <span className="size-2 rounded-full bg-lime shadow-[0_0_8px_#c8f53c]" />
                      </div>

                      {/* iOS Glass Notification Stack */}
                      <div className="mt-4 space-y-2.5">
                        <div className="glass-card rounded-2xl p-3">
                          <div className="flex items-center justify-between text-[0.65rem] text-paper/55">
                            <span>AI Labs · SaaS</span>
                            <span className="text-lime">Approved</span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-paper">
                            1-Page Brief & UTM Links Locked
                          </p>
                        </div>

                        <div className="glass-card rounded-2xl p-3">
                          <div className="flex items-center justify-between text-[0.65rem] text-paper/55">
                            <span>Toasty Bros · Tech</span>
                            <span className="text-lime">Live</span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-paper">
                            Mid-Roll Verified · Tracking Active
                          </p>
                        </div>

                        <div className="glass-card rounded-2xl p-3">
                          <div className="flex items-center justify-between text-[0.65rem] text-paper/55">
                            <span>New US & UK Batch</span>
                            <span className="text-sky-300">48h SLA</span>
                          </div>
                          <p className="mt-1 text-xs font-medium text-paper">
                            5 Median-Vetted Creators Ready
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom iPhone Home Pill */}
                    <div className="mt-5 flex flex-col items-center gap-3">
                      <Link
                        href="/contact"
                        className="w-full rounded-xl bg-lime py-2 text-center text-xs font-bold text-ink transition hover:brightness-95"
                      >
                        Request Your Shortlist
                      </Link>
                      <span className="h-1 w-24 rounded-full bg-white/30" />
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — Three-Card Frosted Bento (Concise Agency Execution) */}
      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-lime">01 / Influencer Marketing</p>
              <h2 className="display mt-3 text-[clamp(1.9rem,4vw,3rem)] text-paper">
                Built for ROI,{" "}
                <span className="serif-accent font-normal text-paper/75">
                  not vanity metrics.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {brandPillars.map((item, i) => (
              <Reveal key={item.index} delay={i * 70}>
                <div className="glass-card card-lift flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-paper/45">
                        {item.index}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-0.5 text-[0.68rem] font-medium text-lime">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-paper">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-paper/65">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Final Glass Split: Brand Sprint CTA + Creator Animation Route */}
      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="glass-panel grid items-center gap-8 rounded-[1.75rem] p-7 md:grid-cols-12 md:p-11">
              <div className="md:col-span-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-lime">
                  Ready Within 48 Hours
                </span>
                <h2 className="display mt-4 max-w-[16ch] text-[clamp(1.85rem,3.6vw,2.85rem)] text-paper">
                  Start with a focused{" "}
                  <span className="serif-accent font-normal text-lime">
                    3–5 creator test.
                  </span>
                </h2>
                <ul className="mt-5 grid gap-2 text-sm text-paper/75 sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-lime" />
                    Vetted US & UK channels
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-lime" />
                    Past sponsor proof checked
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-lime" />
                    One-page creator briefs
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-lime" />
                    Zero agency retainers
                  </li>
                </ul>
                <div className="mt-7">
                  <ButtonLink href="/contact" variant="lime" arrow>
                    Get Your Vetted Shortlist
                  </ButtonLink>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="glass-card rounded-2xl p-6">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-lime">
                    Second Service · For Creators
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-paper">
                    Creator Animation Studio
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-paper/65">
                    12 2D, 3D & Frame-by-Frame styles built for YouTube retention—your
                    first 2 animations are free.
                  </p>
                  <Link
                    href="/creator-animation"
                    className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold text-paper transition hover:border-lime/50 hover:text-lime"
                  >
                    Open Creator Animation Page
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
