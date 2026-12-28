import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { Marquee } from "@/components/marquee";
import { NetflixStyleRail } from "@/components/netflix-motion";
import { Reveal } from "@/components/reveal";
import { faqs, steps } from "@/lib/content";

const marqueeItems = [
  "US & UK BRANDS ONLY",
  "48H VETTED CREATOR SHORTLIST",
  "QUOTED PER CREATOR ROSTER · $0 RETAINER",
  "CYBERGHOST × TOASTY BROS (139.3K VIEWS) & AI LABS",
  "LAST 12 UPLOADS CHECKED",
  "50% BOOKING & KIT SHIPPING / 50% LIVE UPLOAD",
];

const painTraps = [
  {
    code: "01",
    title: "Subscriber Badges That Hide Dead Views",
    pain: "Most agencies sort lists by subscriber count—handing you an 800K-sub channel averaging 9,000 real views on recent videos.",
    fix: "We verify median views across each channel’s last 12 non-Short uploads plus 12 months of past sponsor links.",
  },
  {
    code: "02",
    title: "Stiff Ad Reads Viewers Skip At 0:05",
    pain: "Handing a creator 400 words of corporate copy turns your sponsorship into a monotone read audiences double-tap past.",
    fix: "We write 1-page conversational briefs that sound like the host talking to a friend.",
  },
  {
    code: "03",
    title: "$5,000/Mo Retainers Before Results",
    pain: "Big agencies lock brands into monthly management fees for 3 weeks before sending an unvetted spreadsheet.",
    fix: "Quoted per creator roster with $0 monthly retainer. First vetted US & UK shortlist arrives inside 48 hours.",
  },
];

const brandChecklist = [
  "48-hour US & UK shortlist verified on each channel’s last 12 non-Short uploads",
  "12 months of past sponsor proof links included before you spend $1",
  "Two-line human outreach, rate negotiation & test-kit shipping tracked door-to-door",
  "1-page natural brief, rough-cut factual check, FTC compliance & UTM QA",
  "Honest 7-day & 30-day readout showing clicks, redemptions & round-two winners",
];

const videoProofCards = [
  {
    badge: "CyberGhost × Toasty Bros",
    title: "BestBuy $350 Laptop... But Can It Game? (CyberGhost VPN Sponsor)",
    creator: "Toasty Bros (USA · 958K subs · Dec 6, 2026)",
    metric: "139,332 views · 1,791 likes",
    summary:
      "Sponsored by CyberGhost VPN (84% OFF + 4 months free). Natural on-camera tech integration inside a high-intent hardware test.",
    type: "youtube" as const,
    src: "https://www.youtube-nocookie.com/embed/27ww5XM10pM?rel=0&modestbranding=1",
  },
  {
    badge: "Category Benchmark · Setup",
    title: "Ergonomic Desk & Hardware Review Format (ScatterVolt)",
    creator: "ScatterVolt (USA · Setup Niche Benchmark)",
    metric: "50K–100K Target Cohort (~70.7K avg)",
    summary:
      "Representative long-form integration format used across our 61 vetted US & UK tech, desk-setup, and productivity creators.",
    type: "youtube" as const,
    src: "https://www.youtube-nocookie.com/embed/7w2e8xTqubk?rel=0&modestbranding=1",
  },
  {
    badge: "HiQfluence Studio · In-House",
    title: "AI + After Effects Studio Showreel",
    creator: "HiQfluence Creative Production",
    metric: "12 Animation Formats · First 2 Free",
    summary:
      "Produced in-house for YouTube creators seeking higher minute-three retention—kept cleanly separate for our creator arm below.",
    type: "mp4" as const,
    src: "/videos/hiqfluence-launch.mp4",
  },
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 0: KING KONG HERO — Dedicated 100% To US & UK Brand Buyer Acquisition */}
      <section className="grain spotlight kingkong-stripes relative overflow-hidden bg-[#111018] text-white">
        <div className="shell relative pb-16 pt-10 text-center md:pb-22 md:pt-14">
          <div className="mx-auto inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em]">
            <span className="rounded-full bg-[#ff5a1f] px-2.5 py-0.5 text-[0.64rem] font-bold tracking-[0.14em] text-white">
              US &amp; UK Brands
            </span>
            <span className="text-white/90">Direct-Response YouTube Agency</span>
            <span className="hidden text-white/35 sm:inline">•</span>
            <span className="text-[#a8e61d]">Updated Dec 28, 2026</span>
          </div>

          <h1 className="mx-auto mt-6 max-w-[18ch] font-display text-[clamp(2.45rem,5.7vw,4.95rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white">
            Get Qualified YouTube Buyers In 48 Hours—{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-[#a8e61d]">
              With $0 Monthly Retainers.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-[44rem] text-[1.04rem] leading-relaxed text-white/85 md:text-[1.16rem]">
            Most influencer agencies hide dead channels behind subscriber totals. We audit every US
            &amp; UK creator across their <strong className="text-white">last 12 long-form uploads</strong>,
            manage outreach, test-kit shipping, briefs, and UTM links—and quote strictly per roster.
          </p>

          {/* Single Dominant Brand Action CTA (Zero Competing Buttons) */}
          <div className="mt-8 flex flex-col items-center justify-center">
            <Link
              href="/#contact"
              className="group inline-flex flex-col items-center justify-center rounded-2xl bg-[#a8e61d] px-8 py-4 text-[#111018] shadow-[0_20px_50px_-14px_rgba(168,230,29,0.62)] transition hover:-translate-y-0.5 hover:bg-[#b8f332]"
            >
              <span className="flex items-center gap-2 font-display text-[1.08rem] font-bold tracking-[-0.02em]">
                Claim Your Free 48h US &amp; UK Creator Shortlist
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="mt-0.5 text-[0.72rem] font-semibold text-[#111018]/80">
                3–5 creator starter sprint · Quoted per creator roster ($0 monthly retainer + flat sprint fee)
              </span>
            </Link>

            <a
              href="#animation"
              className="mt-4 text-[0.78rem] text-white/60 underline decoration-white/25 underline-offset-4 transition hover:text-[#a8e61d]"
            >
              Are you a YouTube creator looking for channel animation? Jump to Creator Studio below ↓
            </a>
          </div>

          {/* Centered Brand Proof Summary Theater */}
          <div className="mx-auto mt-10 max-w-5xl rounded-3xl border border-white/15 bg-[#191824] p-3 text-left shadow-[0_36px_90px_-24px_rgba(0,0,0,0.85)] sm:p-4">
            <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/12 bg-black">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/27ww5XM10pM?rel=0&modestbranding=1"
                    title="CyberGhost VPN x Toasty Bros Integration"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              </div>

              <div className="flex flex-col justify-between space-y-4 px-2 py-1 lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-[#a8e61d]">
                    <span className="pulse-ring inline-block size-2 rounded-full bg-[#a8e61d]" />
                    Verified US &amp; UK Reach
                  </span>
                  <h2 className="mt-2 font-display text-[1.35rem] font-semibold leading-snug text-white">
                    Proven alongside CyberGhost × Toasty Bros (139.3K views) &amp; AI Labs.
                  </h2>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-white/70">
                    Right now we maintain 61 vetted US &amp; UK 50K–100K channels averaging{" "}
                    <strong className="text-white">~70.7K median views</strong> across their last
                    12 long-form uploads.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2.5 border-y border-white/12 py-3.5">
                  <div>
                    <p className="stat-value text-xl text-[#a8e61d] sm:text-2xl">48h</p>
                    <p className="mt-0.5 text-[0.68rem] text-white/70">Shortlist ready</p>
                  </div>
                  <div>
                    <p className="stat-value text-xl text-white sm:text-2xl">~70.7K</p>
                    <p className="mt-0.5 text-[0.68rem] text-white/70">US/UK cohort avg</p>
                  </div>
                  <div>
                    <p className="stat-value text-xl text-white sm:text-2xl">50/50</p>
                    <p className="mt-0.5 text-[0.68rem] text-white/70">Booking / live split</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 text-[0.72rem] text-white/80">
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1">
                    ✓ Last 12 Non-Short Uploads Audited
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1">
                    ✓ US &amp; UK Only
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={marqueeItems} tone="lime" />

      {/* SECTION 1: KING KONG CANDID SALES LETTER (Crisp White Editorial Column) */}
      <section className="bg-paper py-16 text-ink md:py-22">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow text-signal">Why Most Agencies Fail</p>
                <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
                  Dear Brand Builder,{" "}
                  <span className="font-serif font-normal italic text-slate">
                    read this before signing a retainer.
                  </span>
                </h2>
                <div className="mt-5 space-y-4 text-[1rem] leading-[1.72] text-slate">
                  <p>
                    We get it. Buying YouTube sponsorships feels risky when agencies hand you a
                    giant spreadsheet sorted by subscriber count and ask for a $5,000 monthly retainer
                    before a single video goes live.
                  </p>
                  <p>
                    <strong className="text-ink">Vanity subscriber counts lie.</strong> An 800K-sub
                    channel pulling 9,000 real views on new uploads will quietly drain your launch
                    budget, while a consistent{" "}
                    <strong className="text-ink">50K–100K US or UK specialist</strong> (averaging{" "}
                    <strong className="text-ink">~70.7K median views</strong> across our 61 vetted
                    channels) drives buyers straight to your store.
                  </p>
                  <p>
                    Every creator we pitch is verified across their{" "}
                    <strong className="text-ink">last 12 long-form (non-Short) uploads</strong> and{" "}
                    <strong className="text-ink">12 months of past sponsor links</strong> before we
                    send you the shortlist.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="space-y-4 lg:col-span-6">
              {painTraps.map((trap, idx) => (
                <Reveal key={trap.code} delay={idx * 60}>
                  <div className="rounded-2xl border border-ink/12 bg-paper-2 p-5 transition hover:border-ink/30">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <span className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-signal">
                          Trap {trap.code}
                        </span>
                        <h3 className="mt-1 font-display text-[1.18rem] font-semibold tracking-[-0.02em] text-ink">
                          {trap.title}
                        </h3>
                      </div>
                      <span className="rounded-full border border-ink/15 bg-paper px-2.5 py-1 font-mono text-[0.62rem] font-semibold text-ink">
                        Fixed
                      </span>
                    </div>
                    <p className="mt-2 text-[0.86rem] leading-relaxed text-slate">{trap.pain}</p>
                    <p className="mt-3 border-t border-ink/10 pt-2.5 text-[0.86rem] font-medium text-ink">
                      <span className="text-signal">HiQfluence Standard:</span> {trap.fix}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: KING KONG "OUR OFFERING" — Two Clear Capabilities Side by Side */}
      <section className="grain kingkong-stripes border-y border-white/10 bg-[#111018] py-16 text-white md:py-20">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#a8e61d]">
              Our Offering
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.4vw,3.3rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
              Two specialized divisions.{" "}
              <span className="font-serif font-normal italic text-[#a8e61d]">Zero guesswork.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#a8e61d]/40 bg-[#191824] p-7 sm:p-8">
              <span className="rounded-full bg-[#a8e61d] px-3 py-1 font-mono text-[0.64rem] font-bold uppercase tracking-[0.14em] text-[#111018]">
                Core Focus · For US &amp; UK Brands
              </span>
              <h3 className="mt-4 font-display text-[1.65rem] font-semibold text-white">
                Done-For-You Creator Sponsorship Sprints
              </h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-white/75">
                Start with a 3–5 creator test sprint across US &amp; UK tech, hardware, desk setup,
                travel, or SaaS channels. Quoted transparently per creator roster with{" "}
                <strong className="text-white">$0 monthly retainer + flat sprint fee</strong>.
              </p>
              <Link href="/#brands" className="btn btn-lime mt-6">
                <span>See Brand Process &amp; Terms</span>
                <ArrowUpRight className="arrow size-4" />
              </Link>
            </div>

            <div className="rounded-3xl border border-white/15 bg-white/[0.03] p-7 sm:p-8">
              <span className="rounded-full border border-white/25 px-3 py-1 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-white/80">
                Separate Division · For YouTubers
              </span>
              <h3 className="mt-4 font-display text-[1.65rem] font-semibold text-white">
                Creator Retention Animation Studio
              </h3>
              <p className="mt-3 text-[0.92rem] leading-relaxed text-white/75">
                Custom 2D, 3D, Motion Graphics, and Frame-by-Frame scenes timed to your voiceover so
                viewers hold past minute three. YouTubers test their{" "}
                <strong className="text-[#a8e61d]">first 2 cuts completely free ($0)</strong>.
              </p>
              <a
                href="#animation"
                className="btn btn-outline mt-6 !border-white/30 !text-white hover:!border-[#a8e61d] hover:!text-[#a8e61d]"
              >
                <span>Go To Creator Animation Section</span>
                <ArrowUpRight className="arrow size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: CASE STUDIES & LIVE YOUTUBE VIDEO PROOF */}
      <section id="proof" className="scroll-mt-20 bg-paper-2 py-16 text-ink md:py-22">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-signal">Case Studies &amp; Video Proof</p>
                <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
                  Verified channel results—{" "}
                  <span className="font-serif font-normal italic text-slate">zero inflated vanity.</span>
                </h2>
              </div>
              <p className="max-w-[38ch] text-[0.9rem] leading-relaxed text-slate">
                We showcase real verified public YouTube view counts below. Full private client click,
                coupon, and revenue figures are shared directly inside onboarding under NDA.
              </p>
            </div>
          </Reveal>

          {/* Dedicated Short Case Studies: Toasty Bros & AI Labs */}
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-ink/15 bg-paper p-7 shadow-[0_18px_45px_-30px_rgba(17,16,24,0.35)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-ink px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-lime">
                  Case Study 01 · CyberGhost × Toasty Bros
                </span>
                <span className="font-mono text-[0.7rem] font-semibold text-signal">
                  Toasty Bros (USA · Dec 6, 2026)
                </span>
              </div>
              <h3 className="mt-4 font-display text-[1.45rem] font-semibold tracking-[-0.02em] text-ink">
                CyberGhost VPN on Toasty Bros — Privacy &amp; PC Build Integration
              </h3>
              <p className="mt-2.5 text-[0.88rem] leading-relaxed text-slate">
                Featured CyberGhost VPN (84% off + 4 months free bundle) directly inside Toasty
                Bros’ viral budget laptop test (“BestBuy $350 Laptop... But Can It Game?”), putting
                the offer in front of active online PC shoppers.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-paper-2 p-4">
                <div>
                  <p className="font-display text-lg font-bold text-ink">139,332</p>
                  <p className="text-[0.68rem] text-slate">Sponsor video views</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-ink">93,747</p>
                  <p className="text-[0.68rem] text-slate">Channel median views</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-signal">Under NDA</p>
                  <p className="text-[0.68rem] text-slate">Client clicks &amp; sales</p>
                </div>
              </div>
            </article>

            <article className="rounded-3xl border border-ink/15 bg-paper p-7 shadow-[0_18px_45px_-30px_rgba(17,16,24,0.35)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-ink px-3 py-1 font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-lime">
                  Case Study 02 · SaaS &amp; AI Tools
                </span>
                <span className="font-mono text-[0.7rem] font-semibold text-signal">
                  AI Labs · US &amp; UK Sprint Cohort
                </span>
              </div>
              <h3 className="mt-4 font-display text-[1.45rem] font-semibold tracking-[-0.02em] text-ink">
                AI Labs — Screen-Led Workflow Integrations
              </h3>
              <p className="mt-2.5 text-[0.88rem] leading-relaxed text-slate">
                For software and AI tools, generic shoutouts get skipped. We paired AI Labs with
                creator walkthroughs showing real tasks on screen, matching our benchmarked US &amp; UK
                50K–100K creator cohort.
              </p>
              <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-paper-2 p-4">
                <div>
                  <p className="font-display text-lg font-bold text-ink">~70.7K</p>
                  <p className="text-[0.68rem] text-slate">61-channel cohort avg</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-ink">Last 12</p>
                  <p className="text-[0.68rem] text-slate">Long-form uploads vetted</p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-signal">Under NDA</p>
                  <p className="text-[0.68rem] text-slate">Clicks &amp; trial signups</p>
                </div>
              </div>
            </article>
          </div>

          {/* 3 Live Video Embeds */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {videoProofCards.map((vid, idx) => (
              <Reveal key={vid.title} delay={idx * 70}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/12 bg-paper shadow-[0_18px_45px_-28px_rgba(17,16,24,0.35)]">
                  <div className="relative aspect-[16/9] w-full bg-[#111018]">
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
                        <span className="rounded-full bg-[#111018] px-2.5 py-0.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-[#a8e61d]">
                          {vid.badge}
                        </span>
                        <span className="font-mono text-[0.66rem] font-semibold text-signal">
                          {vid.metric}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-[1.1rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                        {vid.title}
                      </h3>
                      <p className="mt-1 text-[0.76rem] font-medium text-slate">{vid.creator}</p>
                      <p className="mt-2 text-[0.83rem] leading-relaxed text-slate">{vid.summary}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: BRAND SYSTEM — 4-Step Execution, Starting Scope & Payment Rules */}
      <section id="brands" className="scroll-mt-20 bg-paper py-16 text-ink md:py-22">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-signal">Built For US &amp; UK Scale</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink">
                How every 3–5 creator{" "}
                <span className="font-serif font-normal italic text-slate">sprint runs.</span>
              </h2>
              <p className="mt-4 max-w-[36ch] text-[0.95rem] leading-relaxed text-slate">
                We run your entire sprint in the United States and United Kingdom—from initial
                vetting through sample shipping and live link reporting.
              </p>

              {/* Unified Pricing & Payment Box */}
              <div className="mt-6 space-y-3 rounded-2xl border-2 border-ink bg-paper-2 p-5">
                <div>
                  <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.15em] text-signal">
                    Sprint Pricing Model
                  </p>
                  <p className="mt-1 font-display text-[1.05rem] font-semibold text-ink">
                    Quoted per creator roster ($0 monthly retainer + flat sprint fee)
                  </p>
                  <p className="mt-1 text-[0.82rem] text-slate">
                    You approve exact creator fees upfront before locking a single slot.
                  </p>
                </div>
                <div className="border-t border-ink/12 pt-3">
                  <p className="font-mono text-[0.62rem] font-bold uppercase tracking-[0.15em] text-ink">
                    Payment Milestones (Unified)
                  </p>
                  <p className="mt-1 text-[0.85rem] font-medium text-ink">
                    50% at creator booking &amp; kit shipment · 50% upon live video upload &amp;
                    tracked link check.
                  </p>
                </div>
              </div>

              <Link href="/#contact" className="btn btn-ink mt-6">
                <span>Request Your 48h Shortlist &amp; Quote</span>
                <ArrowUpRight className="arrow size-4" />
              </Link>
            </Reveal>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.index} delay={i * 60}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-ink/12 bg-paper-2 p-5">
                  <div>
                    <span className="font-mono text-[0.68rem] font-semibold tracking-[0.14em] text-signal">
                      STEP {step.index}
                    </span>
                    <h3 className="mt-2 font-display text-[1.18rem] font-semibold tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.85rem] leading-relaxed text-slate">{step.short}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-ink/10 pt-3">
                    {step.outputs.map((out) => (
                      <span
                        key={out}
                        className="rounded-full border border-ink/12 bg-paper px-2.5 py-0.5 text-[0.66rem] font-medium text-ink"
                      >
                        {out}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* SECTION 5: KING KONG SHIELD GUARANTEE (Dedicated Brand Guarantee Band) */}
      <section id="guarantee" className="scroll-mt-20 border-y border-ink/10 bg-paper-2 py-16 text-ink md:py-22">
        <div className="shell">
          <div className="mx-auto max-w-4xl rounded-3xl border-2 border-ink bg-paper p-7 shadow-[0_28px_70px_-30px_rgba(17,16,24,0.45)] sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-[#111018] px-3.5 py-1 font-mono text-[0.66rem] font-bold uppercase tracking-[0.16em] text-[#a8e61d]">
                The HiQfluence 48-Hour Guarantee
              </span>
              <span className="font-mono text-[0.72rem] font-semibold text-signal">
                Zero Monthly Retainers
              </span>
            </div>

            <h2 className="mt-5 font-display text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink">
              Get your hand-vetted US &amp; UK creator shortlist inside 48 hours—{" "}
              <span className="font-serif font-normal italic text-slate">or owe $0.</span>
            </h2>

            <ul className="mt-6 grid gap-3 border-t border-ink/10 pt-6 sm:grid-cols-2">
              {brandChecklist.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.88rem] text-ink">
                  <Check className="mt-0.5 size-4 shrink-0 text-signal" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-6">
              <p className="max-w-md text-[0.84rem] text-slate">
                We cover both sides honestly: transparent creator fee quotes before signing, and{" "}
                <strong className="text-ink">50% at booking &amp; kit shipment / 50% on live upload</strong>.
              </p>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#a8e61d] px-6 py-3.5 font-display text-[0.98rem] font-bold text-[#111018] shadow-[0_14px_34px_-12px_rgba(168,230,29,0.7)] transition hover:bg-[#b8f332]"
              >
                <span>Claim Your Free 48h Shortlist</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SEPARATE CREATOR DIVISION — For YouTube Creators Only (Animation Studio) */}
      <section
        id="animation"
        className="grain kingkong-stripes scroll-mt-20 border-b border-white/10 bg-[#111018] py-16 text-white md:py-22"
      >
        <div className="shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-[#a8e61d]">Separate Division · For YouTubers Only</p>
              <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-white">
                All 12 animation formats—{" "}
                <span className="font-serif font-normal italic text-[#a8e61d]">
                  test your first 2 cuts for $0.
                </span>
              </h2>
            </div>
            <p className="max-w-[36ch] text-[0.92rem] leading-relaxed text-white/72">
              Keeping our creator service cleanly separate from brand bookings: send one voiceover,
              receive 2 custom animated cuts timed to your upload, and decide from your own YouTube
              Studio retention graph.
            </p>
          </div>

          <div className="mt-8">
            <NetflixStyleRail />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/15 bg-white/[0.04] p-5">
            <p className="text-[0.88rem] text-white/85">
              <strong className="text-[#a8e61d]">Creator Guarantee:</strong> First 2 animated cuts
              are $0 upfront. Ongoing per-cut or batch packs quoted only if retention climbs.
            </p>
            <Link href="/#contact" className="btn btn-lime !min-h-[2.6rem] !text-[0.84rem]">
              <span>Creators: Request 2 Free Cuts</span>
              <ArrowUpRight className="arrow size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 7: KING KONG FAQ ("You've Got Questions, We've Got Answers") */}
      <section className="bg-paper-2 py-16 text-ink md:py-20">
        <div className="shell mx-auto max-w-4xl">
          <div className="text-center">
            <p className="eyebrow text-signal">You’ve Got Questions, We’ve Got Answers</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-semibold tracking-[-0.035em] text-ink">
              Straight answers before we talk.
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="faq rounded-2xl border border-ink/12 bg-paper p-5 open:border-ink/35"
              >
                <summary className="flex items-center justify-between gap-4 font-display text-[1.04rem] font-semibold text-ink">
                  <span>{item.q}</span>
                  <span className="faq-plus flex size-7 shrink-0 items-center justify-center rounded-full border border-ink/15 text-lg leading-none transition-transform duration-200">
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-ink/10 pt-3 text-[0.9rem] leading-relaxed text-slate">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL DIRECT ACTION & SABRI SUBY P.S. */}
      <section id="contact" className="scroll-mt-20 border-t border-ink/10 bg-paper py-16 text-ink md:py-22">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-signal">Start Today</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
                Send your product link—{" "}
                <span className="font-serif font-normal italic text-slate">
                  get your shortlist in 48h.
                </span>
              </h2>
              <p className="mt-4 max-w-[34ch] text-[0.94rem] leading-relaxed text-slate">
                Led directly by Adil Imteyaz &amp; Areeb Faridy. We reply inside 48 hours with your
                vetted US &amp; UK creator shortlist and roster quote.
              </p>

              <div className="mt-6 rounded-2xl border-l-4 border-signal bg-paper-2 p-5 text-[0.86rem] leading-relaxed text-slate">
                <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-ink">
                  P.S. Still On The Fence?
                </p>
                <p className="mt-2">
                  Remember: there is <strong className="text-ink">$0 monthly retainer</strong>. Ask
                  for a sample shortlist from our active{" "}
                  <strong className="text-ink">61+ vetted US &amp; UK channels</strong> before you
                  commit a cent.
                </p>
              </div>

              <div className="mt-6 space-y-2 text-[0.85rem] text-slate">
                <p>
                  <span className="font-semibold text-ink">Direct Desk:</span>{" "}
                  <a
                    className="underline decoration-ink/25 underline-offset-2 hover:text-ink"
                    href="mailto:hello@hiqfluence.com"
                  >
                    hello@hiqfluence.com
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-ink">Founders:</span> Adil Imteyaz &amp; Areeb Faridy
                </p>
                <p>
                  <span className="font-semibold text-ink">Markets:</span> United States &amp; United Kingdom (US &amp; UK)
                </p>
              </div>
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
