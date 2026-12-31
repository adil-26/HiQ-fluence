import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { NetflixStyleRail } from "@/components/netflix-motion";
import { Reveal } from "@/components/reveal";
import { faqs } from "@/lib/content";

const whatWeDoRows = [
  {
    code: "01",
    title: "MATCHING BRANDS & CREATORS",
    sub: "The right US & UK creator for your product—never a marketplace dump. Every channel audited on its last 12 non-Short uploads and 12 months of sponsor proof.",
    icon: "match",
  },
  {
    code: "02",
    title: "OUTREACH, KITS & LOGISTICS",
    sub: "We handle two-line human pitches, rate negotiation, contracts, and door-to-door product sample tracking so your team never chases inboxes.",
    icon: "rep",
  },
  {
    code: "03",
    title: "BRIEFS, UTM QA & REPORTING",
    sub: "1-page natural talking points viewers don’t skip, rough-cut factual review, FTC checks, and honest 7 & 30-day readout on clicks and redemptions.",
    icon: "media",
  },
  {
    code: "04",
    title: "CREATOR ANIMATION STUDIO",
    sub: "Separate division helping YouTubers boost minute-three retention across 12 formats—starting with 2 free custom cuts ($0 upfront).",
    icon: "anim",
  },
] as const;

const trustedEntities = [
  "CYBERGHOST × TOASTY BROS",
  "AI LABS SAAS COHORT",
  "61+ US & UK 50K–100K CHANNELS",
  "PC BUILDS & HARDWARE",
  "DESK SETUPS & ERGONOMICS",
  "APPLE & PRODUCTIVITY",
  "TRAVEL TECH & EDC",
];

const brandProcessCards = [
  {
    num: "1",
    title: "48H AUDIT & BRIEF",
    text: "We verify goals, budget, and screen US & UK channels across their last 12 non-Short uploads.",
    stage: "audit",
  },
  {
    num: "2",
    title: "CURATED SHORTLIST",
    text: "Approve creators & transparent fees upfront. Quoted per roster ($0 monthly retainer + flat sprint fee).",
    stage: "match",
  },
  {
    num: "3",
    title: "BOOKING, KITS & LAUNCH",
    text: "50% due at creator booking & kit shipment. Conversational 1-page briefs and rough-cut QA before publish.",
    stage: "launch",
  },
  {
    num: "4",
    title: "LIVE ROI & SCALE",
    text: "50% upon live upload & tracked link verification. Reinvest into the creators driving real buyers.",
    stage: "scale",
  },
] as const;

const videoProofCards = [
  {
    badge: "CyberGhost × Toasty Bros",
    title: "BestBuy $350 Laptop... But Can It Game?",
    creator: "Toasty Bros (USA · 958K subs · Dec 6, 2026)",
    metric: "139,332 views · 1,791 likes",
    summary:
      "Sponsored by CyberGhost VPN (84% off + 4 months free). Natural on-camera integration inside a high-intent PC buyer test.",
    type: "youtube" as const,
    src: "https://www.youtube-nocookie.com/embed/27ww5XM10pM?rel=0&modestbranding=1",
  },
  {
    badge: "Setup Niche Benchmark",
    title: "Ergonomic Desk & Chair Review Format",
    creator: "ScatterVolt (USA · Setup Niche Benchmark)",
    metric: "50K–100K Cohort (~70.7K avg)",
    summary:
      "Representative integration format across our 61 vetted US & UK desk-setup, charging gear, and home-office channels.",
    type: "youtube" as const,
    src: "https://www.youtube-nocookie.com/embed/7w2e8xTqubk?rel=0&modestbranding=1",
  },
  {
    badge: "In-House Animation Reel",
    title: "HiQfluence AI + After Effects Showreel",
    creator: "HiQfluence Studio Division",
    metric: "12 Formats · First 2 Cuts Free",
    summary:
      "Retention-focused custom animations built for YouTube creators under our separate Creator Animation division below.",
    type: "mp4" as const,
    src: "/videos/hiqfluence-launch.mp4",
  },
];

function ServiceSvgTile({ kind }: { kind: (typeof whatWeDoRows)[number]["icon"] }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
      <rect width="100" height="100" rx="20" fill="#0b0b0b" />
      {kind === "match" ? (
        <>
          <circle cx="24" cy="50" r="11" fill="#ffffff" />
          <circle cx="76" cy="50" r="11" fill="#ffffff" />
          <path d="M38 50 H62" stroke="#e3141c" strokeWidth="4" strokeLinecap="round" className="dash-flow" />
          <circle cx="50" cy="50" r="5" fill="#e3141c" />
        </>
      ) : kind === "rep" ? (
        <>
          <circle cx="50" cy="50" r="30" fill="none" stroke="#e3141c" strokeWidth="2.5" strokeDasharray="6 6" />
          <circle cx="50" cy="39" r="11" fill="#ffffff" />
          <path d="M28 75 C28 56 72 56 72 75 Z" fill="#ffffff" />
        </>
      ) : kind === "media" ? (
        <>
          <rect x="20" y="24" width="60" height="44" rx="8" fill="none" stroke="#ffffff" strokeWidth="3" />
          <path d="M28 56 L42 42 L54 50 L72 32" fill="none" stroke="#e3141c" strokeWidth="4" strokeLinecap="round" />
          <circle cx="72" cy="32" r="4.5" fill="#e3141c" />
        </>
      ) : (
        <>
          <polygon points="40,32 70,50 40,68" fill="#e3141c" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.55" />
        </>
      )}
    </svg>
  );
}

function ProcessStageSvg({ stage }: { stage: (typeof brandProcessCards)[number]["stage"] }) {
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
            <path d="M74 55 H126" stroke="#e3141c" strokeWidth="4" strokeDasharray="6 6" />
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

export default function HomePage() {
  return (
    <>
      {/* 1. HERO — Elk Talent Crisp White (#ffffff), Anton Condensed Display, Scarlet (#e3141c) CTA */}
      <section className="border-b border-[#0b0b0b]/12 bg-white text-[#0b0b0b]">
        <div className="shell pb-16 pt-12 md:pb-22 md:pt-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
                <span className="h-[2px] w-7 bg-[#e3141c]" />
                <span>US &amp; UK Influencer Marketing Agency</span>
              </div>

              <h1 className="mt-5 max-w-[11ch] font-display text-[clamp(3.1rem,7.4vw,6.2rem)] font-normal uppercase leading-[0.94] tracking-[0.01em] text-[#0b0b0b]">
                Partnerships{" "}
                <span className="text-[#e3141c]">that perform.</span>
              </h1>

              <p className="mt-5 max-w-[38rem] text-[1.04rem] leading-relaxed text-[#555555] md:text-[1.15rem]">
                We connect US &amp; UK brands with hand-vetted YouTube creators—audited across each
                channel’s <strong className="font-semibold text-[#0b0b0b]">last 12 non-Short uploads</strong>{" "}
                and <strong className="font-semibold text-[#0b0b0b]">12 months of sponsor proof</strong>.
                Never a marketplace dump. Zero monthly retainers.
              </p>

              {/* Single Primary Brand Pill CTA (Elk Talent style) */}
              <div className="mt-8 flex flex-col items-start">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#e3141c] px-9 py-4 text-[0.96rem] font-semibold tracking-[0.01em] text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0b0b0b]"
                >
                  <span>Claim Your Free 48h Shortlist</span>
                  <ArrowUpRight className="size-4" />
                </Link>
                <p className="mt-3 text-[0.78rem] font-medium text-[#555555]">
                  3–5 creator starter sprint · Quoted per creator roster ($0 monthly retainer + flat sprint fee)
                </p>
                <a
                  href="#animation"
                  className="mt-2.5 text-[0.78rem] font-semibold text-[#0b0b0b] underline decoration-[#e3141c]/60 underline-offset-4 transition hover:text-[#e3141c]"
                >
                  YouTube Creator? Scroll to our separate Creator Animation division ↓
                </a>
              </div>
            </div>

            {/* Right Hero Featured Proof Stage (#0b0b0b Dark Obsidian Frame) */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#0b0b0b]/15 bg-[#0b0b0b] p-3 text-white shadow-[0_28px_60px_-28px_rgba(11,11,11,0.45)]">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-black">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/27ww5XM10pM?rel=0&modestbranding=1"
                    title="CyberGhost VPN x Toasty Bros Integration"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 px-2 py-1">
                  <div>
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#e3141c]">
                      Featured Partner · CyberGhost × Toasty Bros
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-white/90">
                      139,332 views · Verified Dec 6, 2026 sponsor integration
                    </p>
                  </div>
                  <span className="elk-pulse-dot size-2.5 shrink-0 rounded-full bg-[#e3141c]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED MARQUEE STRIP (Elk Talent Mask Edge Fade + Monochromatic Clean Bar) */}
      <section className="border-b border-[#0b0b0b]/12 bg-white py-5">
        <div className="shell">
          <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
            <p className="inline-flex shrink-0 items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
              <span className="h-[2px] w-5 bg-[#e3141c]" />
              <span>Trusted Across US &amp; UK Niches</span>
            </p>
            <div className="elk-mask-x w-full overflow-hidden md:max-w-4xl" aria-hidden="true">
              <div className="marquee items-center py-1">
                {[...trustedEntities, ...trustedEntities].map((item, idx) => (
                  <span
                    key={`${item}-${idx}`}
                    className="whitespace-nowrap px-6 font-display text-[1.05rem] tracking-[0.04em] text-[#0b0b0b]/70 transition hover:text-[#e3141c]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO — Exact .elk-what 4-Row Layout with Dark Icon Tiles & Crimson Animation */}
      <section id="services" className="scroll-mt-20 bg-white py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
              <span className="h-[2px] w-6 bg-[#e3141c]" />
              <span>What We Do</span>
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,3.8rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
              High-touch curation, zero messy logistics.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#0b0b0b]/12 border-y border-[#0b0b0b]/12">
            {whatWeDoRows.map((row) => (
              <div
                key={row.code}
                className="group grid grid-cols-[64px_1fr] items-center gap-5 py-6 sm:grid-cols-[84px_1fr] sm:gap-8 md:py-8"
              >
                <div className="aspect-square w-full overflow-hidden rounded-2xl transition-transform duration-300 group-hover:scale-105">
                  <ServiceSvgTile kind={row.icon} />
                </div>
                <div>
                  <h3 className="font-display text-[clamp(1.45rem,3vw,2.35rem)] font-normal uppercase leading-[1.04] tracking-[0.015em] text-[#0b0b0b] transition-colors group-hover:text-[#e3141c]">
                    {row.title}
                  </h3>
                  <p className="mt-2 max-w-[46rem] text-[0.94rem] leading-relaxed text-[#555555]">
                    {row.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HOW WE WORK — Exact .elk-p Warm Stone (#f3f1ec) 4-Step Cards with Red Numbers & Dark Stages */}
      <section id="how-we-work" className="scroll-mt-20 border-y border-[#0b0b0b]/12 bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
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
              We help US &amp; UK brands launch and scale high-performing YouTube partnerships from
              brief to live ROI—with clear milestone pricing.
            </p>
          </div>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {brandProcessCards.map((card) => (
              <li
                key={card.num}
                className="relative flex flex-col justify-between rounded-2xl border border-[#0b0b0b]/10 bg-white p-6 shadow-[0_14px_34px_-24px_rgba(11,11,11,0.28)]"
              >
                <div>
                  <span className="absolute right-5 top-5 flex size-8 items-center justify-center rounded-full bg-[#e3141c] text-sm font-bold text-white">
                    {card.num}
                  </span>
                  <h3 className="pr-10 font-display text-[1.45rem] font-normal uppercase leading-[1.06] tracking-[0.02em] text-[#0b0b0b]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-[#555555]">{card.text}</p>
                </div>
                <div className="mt-5">
                  <ProcessStageSvg stage={card.stage} />
                </div>
              </li>
            ))}
          </ol>

          {/* Commercial Terms Strip */}
          <div className="mt-8 grid gap-4 rounded-2xl border border-[#0b0b0b]/12 bg-white p-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-4">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#e3141c]">
                Sprint Pricing Model
              </p>
              <p className="mt-1 font-display text-lg uppercase tracking-[0.02em] text-[#0b0b0b]">
                Quoted per creator roster ($0 monthly retainer)
              </p>
            </div>
            <div className="md:col-span-5">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#555555]">
                Unified Payment Milestones
              </p>
              <p className="mt-1 text-[0.88rem] font-medium text-[#0b0b0b]">
                50% at creator booking &amp; kit shipment · 50% upon live video upload &amp; tracked link verification.
              </p>
            </div>
            <div className="md:col-span-3 md:text-right">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#e3141c] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0b0b0b]"
              >
                <span>Start a Sprint</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HIQFLUENCE IN NUMBERS — Exact .elk-s Pure White Band with Giant Anton Counters & Crimson "+" */}
      <section aria-label="HiQfluence in numbers" className="border-b border-[#0b0b0b]/12 bg-white py-16 text-center text-[#0b0b0b] md:py-22">
        <div className="shell">
          <p className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
            <span className="h-[2px] w-7 bg-[#e3141c]" />
            <span>HiQfluence In Numbers</span>
            <span className="h-[2px] w-7 bg-[#e3141c]" />
          </p>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 divide-y divide-[#0b0b0b]/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-6 py-6 sm:py-2">
              <div className="font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-none text-[#0b0b0b]">
                61<span className="text-[#e3141c]">+</span>
              </div>
              <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                US &amp; UK 50K–100K Creators (~70.7K Avg)
              </p>
            </div>

            <div className="px-6 py-6 sm:py-2">
              <div className="font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-none text-[#0b0b0b]">
                139K<span className="text-[#e3141c]">+</span>
              </div>
              <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                CyberGhost × Toasty Bros Views
              </p>
            </div>

            <div className="px-6 py-6 sm:py-2">
              <div className="font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-none text-[#0b0b0b]">
                48<span className="text-[#e3141c]">H</span>
              </div>
              <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                Verified Shortlist Turnaround
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CASE STUDIES & LIVE VIDEO PROOF (#f3f1ec Warm Stone Band) */}
      <section id="proof" className="scroll-mt-20 border-b border-[#0b0b0b]/12 bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
                  <span className="h-[2px] w-6 bg-[#e3141c]" />
                  <span>Verified Case Studies &amp; Video Proof</span>
                </p>
                <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
                  Real uploads. Verified views.
                </h2>
              </div>
              <p className="max-w-[38ch] text-[0.9rem] leading-relaxed text-[#555555]">
                Public YouTube metrics verified live. Private client click-throughs, promo code
                conversions, and revenue totals are shared inside onboarding under NDA.
              </p>
            </div>
          </Reveal>

          {/* 2 Named Case Study Cards */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#0b0b0b]/12 bg-white p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#0b0b0b] px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white">
                  Case Study 01 · CyberGhost × Toasty Bros
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#e3141c]">
                  Toasty Bros · Dec 6, 2026
                </span>
              </div>
              <h3 className="mt-4 font-display text-[1.6rem] uppercase tracking-[0.015em] text-[#0b0b0b]">
                CyberGhost VPN on Toasty Bros
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-[#555555]">
                Integrated CyberGhost VPN (84% off + 4 months free bundle) directly into Toasty
                Bros’ budget laptop test (“BestBuy $350 Laptop... But Can It Game?”) in front of
                active PC shoppers.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-[#f3f1ec] p-4">
                <div>
                  <p className="font-display text-2xl text-[#0b0b0b]">139,332</p>
                  <p className="text-[0.7rem] text-[#555555]">Sponsor video views</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#0b0b0b]">93,747</p>
                  <p className="text-[0.7rem] text-[#555555]">Channel median views</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#e3141c]">Under NDA</p>
                  <p className="text-[0.7rem] text-[#555555]">Client clicks &amp; sales</p>
                </div>
              </div>
            </article>

            <article className="rounded-2xl border border-[#0b0b0b]/12 bg-white p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#0b0b0b] px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white">
                  Case Study 02 · AI Labs (SaaS)
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#e3141c]">
                  US &amp; UK 50K–100K Cohort
                </span>
              </div>
              <h3 className="mt-4 font-display text-[1.6rem] uppercase tracking-[0.015em] text-[#0b0b0b]">
                AI Labs Screen-Led Walkthroughs
              </h3>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-[#555555]">
                Replaced generic ad reads with live on-screen workflow walkthroughs across US &amp;
                UK productivity and developer channels, vetted across each channel’s last 12
                non-Short uploads.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-[#f3f1ec] p-4">
                <div>
                  <p className="font-display text-2xl text-[#0b0b0b]">~70.7K</p>
                  <p className="text-[0.7rem] text-[#555555]">61-channel cohort avg</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#0b0b0b]">Last 12</p>
                  <p className="text-[0.7rem] text-[#555555]">Long-form uploads checked</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#e3141c]">Under NDA</p>
                  <p className="text-[0.7rem] text-[#555555]">Clicks &amp; trial signups</p>
                </div>
              </div>
            </article>
          </div>

          {/* 3 Live Video Cards */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {videoProofCards.map((vid) => (
              <article
                key={vid.title}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#0b0b0b]/12 bg-white"
              >
                <div className="relative aspect-[16/9] w-full bg-[#0b0b0b]">
                  {vid.type === "mp4" ? (
                    <video
                      src={vid.src}
                      controls
                      muted
                      loop
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <iframe
                      src={vid.src}
                      title={vid.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#0b0b0b] px-2.5 py-0.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-white">
                        {vid.badge}
                      </span>
                      <span className="font-mono text-[0.66rem] font-semibold text-[#e3141c]">
                        {vid.metric}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[1.22rem] uppercase tracking-[0.015em] text-[#0b0b0b]">
                      {vid.title}
                    </h3>
                    <p className="mt-1 text-[0.76rem] font-medium text-[#555555]">{vid.creator}</p>
                    <p className="mt-2 text-[0.84rem] leading-relaxed text-[#555555]">
                      {vid.summary}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SEPARATE DIVISION — CREATOR ANIMATION STUDIO (#0b0b0b Dark Contrast Band) */}
      <section id="animation" className="scroll-mt-20 bg-[#0b0b0b] py-16 text-white md:py-22">
        <div className="shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
                <span className="h-[2px] w-6 bg-[#e3141c]" />
                <span>Separate Division · For YouTubers Only</span>
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-white">
                12 animation formats.{" "}
                <span className="text-[#e3141c]">First 2 cuts $0.</span>
              </h2>
            </div>
            <p className="max-w-[36ch] text-[0.92rem] leading-relaxed text-white/75">
              Keeping our creator division separate from brand campaigns: send a voiceover clip, get
              2 custom animated scenes timed to your upload, and decide from your retention graph.
            </p>
          </div>

          <div className="mt-8">
            <NetflixStyleRail />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-5">
            <p className="text-[0.9rem] text-white/85">
              <strong className="text-[#e3141c]">Creator Guarantee:</strong> First 2 cuts completely
              free ($0 upfront). Ongoing packs quoted transparently only if your watch time lifts.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#e3141c] px-7 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b0b0b]"
            >
              <span>Creators: Claim 2 Free Cuts</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION (Elk Talent Pure White Minimal Expandable Rows) */}
      <section className="border-b border-[#0b0b0b]/12 bg-white py-16 text-[#0b0b0b] md:py-20">
        <div className="shell mx-auto max-w-4xl">
          <div className="text-center">
            <p className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
              <span className="h-[2px] w-7 bg-[#e3141c]" />
              <span>Frequently Asked Questions</span>
              <span className="h-[2px] w-7 bg-[#e3141c]" />
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.5vw,3.4rem)] font-normal uppercase tracking-[0.015em] text-[#0b0b0b]">
              Clear answers upfront.
            </h2>
          </div>

          <div className="mt-8 divide-y divide-[#0b0b0b]/12 border-y border-[#0b0b0b]/12">
            {faqs.map((item) => (
              <details key={item.q} className="faq py-5">
                <summary className="flex items-center justify-between gap-4 font-display text-[1.2rem] uppercase tracking-[0.015em] text-[#0b0b0b] hover:text-[#e3141c]">
                  <span>{item.q}</span>
                  <span className="faq-plus flex size-7 shrink-0 items-center justify-center rounded-full border border-[#0b0b0b]/20 text-lg leading-none text-[#e3141c] transition-transform duration-200">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-[#555555]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT INTAKE SECTION (#f3f1ec Warm Stone Canvas) */}
      <section id="contact" className="scroll-mt-20 bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-22">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
                <span className="h-[2px] w-6 bg-[#e3141c]" />
                <span>Let’s Talk</span>
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
                Get your 48h US &amp; UK shortlist.
              </h2>
              <p className="mt-4 max-w-[34ch] text-[0.94rem] leading-relaxed text-[#555555]">
                Tell us what you’re launching—we audit channels personally and reply inside 48
                hours with your curated shortlist and per-roster sprint quote.
              </p>

              <ul className="mt-6 space-y-2.5 text-[0.86rem] text-[#0b0b0b]">
                {[
                  "United States & United Kingdom (US & UK) focus",
                  "Last 12 non-Short uploads & 12-mo sponsors checked",
                  "50% booking & kit shipment / 50% live upload",
                  "Direct founders desk: Adil Imteyaz & Areeb Faridy",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#e3141c]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[0.88rem] text-[#555555]">
                Direct email:{" "}
                <a
                  href="mailto:hello@hiqfluence.com"
                  className="font-semibold text-[#e3141c] underline underline-offset-4 hover:text-[#0b0b0b]"
                >
                  hello@hiqfluence.com
                </a>
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
