import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { Marquee } from "@/components/marquee";
import { NetflixStyleRail } from "@/components/netflix-motion";
import { Reveal } from "@/components/reveal";
import { steps } from "@/lib/content";

const marqueeItems = [
  "48H VETTED CREATOR SHORTLISTS",
  "ZERO MONTHLY RETAINERS",
  "PROVEN WITH TOASTY BROS & AI LABS",
  "50K–500K+ REAL MEDIAN VIEWS",
  "12 ANIMATION FORMATS · FIRST 2 CUTS $0",
  "50% BOOKING / 50% LIVE PAYOUTS",
];

const painTraps = [
  {
    code: "01",
    title: "Subscriber Count Lies",
    pain: "Agencies sort lists by subscriber badges—handing you channels averaging 8,000 real views on recent uploads.",
    fix: "We verify 12-month long-form median views & last-year sponsors before pitching a single creator.",
  },
  {
    code: "02",
    title: "Robot Ad Reads Viewers Skip",
    pain: "Forcing creators to read 400-word corporate paragraphs guarantees viewers skip straight past your product.",
    fix: "We write 1-page natural briefs + boost retention using our in-house animation studio.",
  },
  {
    code: "03",
    title: "$5,000/Mo Retainers & Delays",
    pain: "Traditional agencies charge monthly fees before producing a shortlist—and stall creator payouts for 90 days.",
    fix: "$0 monthly retainer. Shortlist inside 48 hours. Transparent 50% signing / 50% live upload milestones.",
  },
];

const videoProofCards = [
  {
    badge: "HiQfluence Studio · In-House",
    title: "AI + After Effects Retention Showreel",
    creator: "HiQfluence Animation Studio · 12 Formats",
    metric: "First 2 Cuts $0",
    summary:
      "Voiceover-timed motion graphics, 2D Stickman, and 3D sequences built so creators hold viewers past minute three.",
    type: "mp4" as const,
    src: "/videos/hiqfluence-launch.mp4",
  },
  {
    badge: "Verified Partner · Hardware",
    title: "Toasty Bros — Custom PC & GPU Showcase",
    creator: "Toasty Bros (USA · 93.7K Median Views)",
    metric: "High Buyer Intent",
    summary:
      "Real on-camera hardware testing in front of custom PC builders actively shopping for upgrades.",
    type: "youtube" as const,
    src: "https://www.youtube-nocookie.com/embed/qgjqwwL6Spk?rel=0&modestbranding=1",
  },
  {
    badge: "Category Benchmark · Tech",
    title: "Ergonomic Desk & Hardware Review Format",
    creator: "ScatterVolt (USA · Setup Niche Benchmark)",
    metric: "US & UK Roster",
    summary:
      "Natural mid-roll integration inside desk-setup & laptop videos that keep buyer attention start to finish.",
    type: "youtube" as const,
    src: "https://www.youtube-nocookie.com/embed/7w2e8xTqubk?rel=0&modestbranding=1",
  },
];

const brandStack = [
  "48-hour US & UK shortlist vetted on real median long-form views",
  "Two-line human creator outreach + direct rate negotiation",
  "Product test-kit shipping tracking & launch-week control",
  "1-page conversational brief + rough-cut FTC & UTM QA",
  "Honest 7-day & 30-day performance sheet for round-two scaling",
];

const creatorStack = [
  "2 custom animated cuts produced completely free ($0 upfront)",
  "Pick from all 12 formats (2D Stickman, 3D Cinematic, Horror & Shorts)",
  "Frame-accurate delivery in 16:9 & 9:16 timed to your voiceover",
  "Priority access to vetted US/UK brand deals (50% signing / 50% live)",
];

export default function HomePage() {
  return (
    <>
      {/* SECTION 1: HERO — Bold King Kong Direct-Response Promise + In-House Video Reel */}
      <section className="grain spotlight relative overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-[0.14]" />
        <div className="shell relative pb-16 pt-10 md:pb-24 md:pt-14">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-lime/35 bg-lime/12 px-4 py-1.5 font-mono text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-lime">
            <span className="pulse-ring inline-block size-2 rounded-full bg-lime" />
            US &amp; UK Brands + YouTube Creators · Proven with Toasty Bros &amp; AI Labs
          </div>

          <div className="mt-7 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h1 className="max-w-[14ch] font-display text-[clamp(2.65rem,5.9vw,5.15rem)] font-semibold leading-[0.94] tracking-[-0.045em] text-paper">
                More Buyers From YouTube In 48 Hours—{" "}
                <span className="font-serif font-normal italic tracking-[-0.02em] text-lime">
                  Or $0 In Retainers.
                </span>
              </h1>

              <p className="mt-6 max-w-[38rem] text-[1.05rem] leading-relaxed text-paper/82 md:text-[1.16rem]">
                HiQfluence runs two growth engines under one roof: we book{" "}
                <strong className="text-paper">hand-vetted US &amp; UK creators (50K–500K+ median views)</strong>{" "}
                that bring brands real product sales, and we build{" "}
                <strong className="text-lime">custom retention animation (first 2 cuts $0)</strong>{" "}
                so creators hold viewers past minute three.
              </p>

              {/* Signature King Kong Double-Line Action Button */}
              <div className="mt-8 flex flex-wrap items-stretch gap-4">
                <Link
                  href="/#contact"
                  className="group inline-flex flex-col items-start justify-center rounded-2xl bg-lime px-6 py-3.5 text-ink shadow-[0_18px_40px_-14px_rgba(168,230,29,0.55)] transition hover:-translate-y-0.5 hover:bg-[#b8f332]"
                >
                  <span className="flex items-center gap-2 font-display text-[1rem] font-semibold tracking-[-0.02em]">
                    Claim Your Free 48h Creator Shortlist
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                  <span className="mt-0.5 text-[0.7rem] font-medium text-ink/75">
                    Be quick! Only 4 brand sprint slots open this month · $0 retainers
                  </span>
                </Link>

                <Link
                  href="/#animation"
                  className="inline-flex flex-col items-start justify-center rounded-2xl border border-white/25 bg-white/[0.04] px-5 py-3.5 text-paper transition hover:border-lime hover:bg-white/[0.08]"
                >
                  <span className="font-display text-[0.95rem] font-semibold">
                    Creators: Get 2 Free Cuts →
                  </span>
                  <span className="mt-0.5 text-[0.7rem] text-paper/65">
                    12 animation styles · Zero upfront deposit
                  </span>
                </Link>
              </div>

              <div className="mt-8 grid max-w-xl grid-cols-3 gap-4 border-t border-white/12 pt-5">
                <div>
                  <p className="stat-value text-2xl text-lime sm:text-3xl">48h</p>
                  <p className="mt-1 text-[0.74rem] text-paper/65">Shortlist turnaround</p>
                </div>
                <div>
                  <p className="stat-value text-2xl text-paper sm:text-3xl">61+</p>
                  <p className="mt-1 text-[0.74rem] text-paper/65">US/UK 50K–100K creators</p>
                </div>
                <div>
                  <p className="stat-value text-2xl text-paper sm:text-3xl">$0</p>
                  <p className="mt-1 text-[0.74rem] text-paper/65">Retainer or first 2 cuts</p>
                </div>
              </div>
            </div>

            {/* Live Hero Video Frame */}
            <div className="lg:col-span-5">
              <div className="telemetry-panel overflow-hidden rounded-3xl p-3">
                <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <video
                    src="/videos/hiqfluence-launch.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-2 py-1 text-xs text-paper/75">
                  <span>HiQfluence Studio · Motion &amp; Sponsor Reel</span>
                  <a href="#proof" className="font-semibold text-lime hover:underline">
                    See YouTube Proof ↓
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={marqueeItems} tone="lime" />

      {/* SECTION 2: KING KONG SALES LETTER & PROBLEM AGITATION (Crisp White Editorial) */}
      <section className="bg-paper py-16 text-ink md:py-22">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow text-signal">Straight Talk</p>
                <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
                  Dear Brand Builder{" "}
                  <span className="font-serif font-normal italic text-slate">
                    &amp; YouTube Creator,
                  </span>
                </h2>
                <div className="mt-5 space-y-4 text-[1rem] leading-[1.7] text-slate">
                  <p>
                    If you’re tired of paying agencies fat monthly retainers only to wait 3 weeks
                    for a lazy spreadsheet sorted by subscriber count… keep reading.
                  </p>
                  <p>
                    <strong className="text-ink">Subscriber badges don’t buy products.</strong> A
                    800K-sub channel that averages 9,000 real views on new uploads will quietly burn
                    your Q1 budget, while a vetted{" "}
                    <strong className="text-ink">50K–100K US or UK specialist</strong> puts buyers
                    straight onto your checkout page.
                  </p>
                  <p>
                    And for creators: static facecam cuts kill retention before your sponsor read
                    even begins. That’s why HiQfluence builds custom retention animations (your
                    first two cuts <strong className="text-ink">100% free</strong>) alongside
                    booking higher-paying sponsors—so both sides actually win.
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
                          Problem {trap.code}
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
                      <span className="text-signal">HiQfluence Fix:</span> {trap.fix}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: LIVE VIDEO & YOUTUBE PROOF GALLERY (Zero Tabs — All 3 Videos Visible) */}
      <section id="proof" className="scroll-mt-20 border-y border-ink/10 bg-paper-2 py-16 text-ink md:py-22">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-signal">Proof &amp; Live Videos</p>
                <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
                  Watch the work—{" "}
                  <span className="font-serif font-normal italic text-slate">zero fluff.</span>
                </h2>
              </div>
              <p className="max-w-[38ch] text-[0.92rem] leading-relaxed text-slate">
                All three videos play right here on one screen—our in-house studio reel, real{" "}
                <strong className="text-ink">Toasty Bros</strong> partner integrations, and verified
                US/UK tech benchmarks alongside <strong className="text-ink">AI Labs</strong> SaaS campaigns.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {videoProofCards.map((vid, idx) => (
              <Reveal key={vid.title} delay={idx * 70}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/12 bg-paper shadow-[0_18px_45px_-28px_rgba(17,16,24,0.35)]">
                  <div className="relative aspect-[16/9] w-full bg-ink">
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
                        <span className="rounded-full bg-ink px-2.5 py-0.5 font-mono text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-lime">
                          {vid.badge}
                        </span>
                        <span className="font-mono text-[0.66rem] font-semibold text-signal">
                          {vid.metric}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-[1.15rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                        {vid.title}
                      </h3>
                      <p className="mt-1 text-[0.76rem] font-medium text-slate">{vid.creator}</p>
                      <p className="mt-2.5 text-[0.84rem] leading-relaxed text-slate">{vid.summary}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Credentials Bar */}
          <div className="mt-8 grid gap-3 rounded-2xl border border-ink/12 bg-paper p-5 sm:grid-cols-4">
            {[
              { k: "Toasty Bros", v: "PC hardware integrations built for buyers" },
              { k: "AI Labs", v: "Live SaaS workflow demos driving signups" },
              { k: "61+ US/UK Channels", v: "50K–100K median views verified today" },
              { k: "Direct Founders", v: "Adil Imteyaz & Areeb Faridy on every sprint" },
            ].map((cred) => (
              <div key={cred.k} className="border-ink/10 sm:border-r sm:pr-4 last:border-r-0 last:pr-0">
                <p className="font-display text-[0.95rem] font-semibold text-ink">{cred.k}</p>
                <p className="mt-1 text-[0.76rem] leading-snug text-slate">{cred.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: BRAND SYSTEM — How We Execute Campaigns End-to-End */}
      <section id="brands" className="scroll-mt-20 bg-paper py-16 text-ink md:py-22">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-signal">For Brands (US &amp; UK)</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink">
                Brief to live video in{" "}
                <span className="font-serif font-normal italic text-slate">4 clean steps.</span>
              </h2>
              <p className="mt-4 max-w-[36ch] text-[0.95rem] leading-relaxed text-slate">
                Whether you sell charging gear, standing desks, PC components, travel tech, or
                AI SaaS, we start with a lean 3–5 creator test sprint—never bloated quarterly traps.
              </p>
              <div className="mt-6 rounded-2xl border border-ink/12 bg-paper-2 p-5">
                <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.15em] text-ink">
                  Clear Commercial Rules
                </p>
                <p className="mt-2 text-[0.86rem] leading-relaxed text-slate">
                  Every creator rate is signed off upfront. Payouts run{" "}
                  <strong className="text-ink">50% on booking / 50% on live upload</strong> with
                  tracked UTM links and pinned comments verified before release.
                </p>
              </div>
              <Link href="/#contact" className="btn btn-ink mt-6">
                <span>Book a 3–5 Creator Sprint</span>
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

      {/* SECTION 5: CREATOR ANIMATION STUDIO — All 12 Styles & 2 Free Cuts Right On Main Page */}
      <section id="animation" className="grain scroll-mt-20 border-y border-white/10 bg-ink py-16 text-paper md:py-22">
        <div className="shell">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-lime">For YouTube Creators · Retention Studio</p>
              <h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-paper">
                All 12 animation formats—{" "}
                <span className="font-serif font-normal italic text-lime">
                  test your first 2 cuts for $0.
                </span>
              </h2>
            </div>
            <p className="max-w-[36ch] text-[0.92rem] leading-relaxed text-paper/72">
              Static facecam drops watch time. Send a voiceover clip, get 2 custom animated scenes
              timed frame-for-frame to your channel, and keep going only if your retention lifts.
            </p>
          </div>

          <div className="mt-8">
            <NetflixStyleRail />
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {[
              { n: "01", t: "Send 1 voiceover or script cut", b: "Drop a timestamp or audio clip—tell us which format you want to test." },
              { n: "02", t: "Receive 2 custom animations free", b: "Crafted with AI + After Effects in 16:9 or 9:16. Zero deposit or contract." },
              { n: "03", t: "Publish & decide by retention", b: "Watch minute-three hold climb on your own YouTube Studio graph before paying $1." },
            ].map((s) => (
              <div key={s.n} className="telemetry-card rounded-2xl p-5">
                <span className="font-mono text-[0.64rem] font-semibold text-lime">STEP {s.n}</span>
                <h3 className="mt-2 font-display text-[1.08rem] font-semibold text-paper">{s.t}</h3>
                <p className="mt-1.5 text-[0.82rem] leading-relaxed text-paper/68">{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: KING KONG GODFATHER OFFER STACK & DOUBLE GUARANTEE (Side-by-Side, Zero Tabs) */}
      <section id="guarantee" className="scroll-mt-20 bg-paper-2 py-16 text-ink md:py-22">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-signal">Our Godfather Offer &amp; Payout Rules</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
              Zero retainers.{" "}
              <span className="font-serif font-normal italic text-slate">
                All the risk sits on us.
              </span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {/* Brand Offer Card */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-ink bg-paper p-7 shadow-[0_24px_60px_-30px_rgba(17,16,24,0.45)] sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-ink px-3 py-1 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-lime">
                    Offer 01 · For Brands
                  </span>
                  <span className="font-mono text-[0.7rem] font-semibold text-signal">
                    $0 Monthly Retainer
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[1.75rem] font-semibold tracking-[-0.03em] text-ink">
                  48-Hour US &amp; UK Creator Sprint
                </h3>
                <ul className="mt-5 space-y-3 border-t border-ink/10 pt-5">
                  {brandStack.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.88rem] text-ink">
                      <Check className="mt-0.5 size-4 shrink-0 text-signal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 rounded-2xl border border-ink/12 bg-paper-2 p-5">
                <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-ink">
                  Brand Guarantee
                </p>
                <p className="mt-1.5 text-[0.84rem] leading-relaxed text-slate">
                  If we don’t put a hand-vetted US/UK creator shortlist with median views &amp; rates
                  in your inbox inside <strong className="text-ink">48 hours</strong>, you owe $0.
                </p>
                <Link
                  href="/#contact"
                  className="btn btn-lime mt-4 w-full font-semibold"
                >
                  <span>Claim Your 48h Shortlist →</span>
                </Link>
              </div>
            </div>

            {/* Creator Offer Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/15 bg-ink p-7 text-paper shadow-[0_24px_60px_-30px_rgba(17,16,24,0.65)] sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-lime/15 px-3 py-1 font-mono text-[0.64rem] font-semibold uppercase tracking-[0.14em] text-lime">
                    Offer 02 · For Creators
                  </span>
                  <span className="font-mono text-[0.7rem] font-semibold text-lime">
                    First 2 Cuts · $0
                  </span>
                </div>
                <h3 className="mt-4 font-display text-[1.75rem] font-semibold tracking-[-0.03em] text-paper">
                  2 Free Animations + Sponsor Access
                </h3>
                <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                  {creatorStack.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.88rem] text-paper/90">
                      <Check className="mt-0.5 size-4 shrink-0 text-lime" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 rounded-2xl border border-lime/25 bg-white/[0.04] p-5">
                <p className="font-mono text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-lime">
                  Creator Payout &amp; Trial Guarantee
                </p>
                <p className="mt-1.5 text-[0.84rem] leading-relaxed text-paper/72">
                  Test 2 cuts completely free before quoting a paid pack—and sponsor payouts clear{" "}
                  <strong className="text-paper">50% at signing / 50% within 15 days live</strong>.
                </p>
                <Link
                  href="/#contact"
                  className="btn btn-outline mt-4 w-full !border-lime/55 !text-lime hover:!bg-lime hover:!text-ink"
                >
                  <span>Claim Your 2 Free Cuts →</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL DIRECT ACTION & SABRI SUBY P.S. */}
      <section id="contact" className="scroll-mt-20 border-t border-ink/10 bg-paper py-16 text-ink md:py-22">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-signal">Start Today</p>
              <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
                Send your product link—{" "}
                <span className="font-serif font-normal italic text-slate">
                  or your next voiceover.
                </span>
              </h2>
              <p className="mt-4 max-w-[34ch] text-[0.94rem] leading-relaxed text-slate">
                We read every enquiry personally and reply inside 48 hours with either your vetted
                US/UK creator shortlist or two free animated test slots.
              </p>

              <div className="mt-6 rounded-2xl border-l-4 border-signal bg-paper-2 p-5 text-[0.86rem] leading-relaxed text-slate">
                <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-ink">
                  P.S. Read This If You’re Still Hesitating
                </p>
                <p className="mt-2">
                  You don’t have to sign a quarterly retainer. Ask us for a sample shortlist of our
                  active <strong className="text-ink">61+ US &amp; UK 50K–100K creators</strong> (or
                  test 2 free animation cuts on your channel) before spending a single dollar.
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
                  <span className="font-semibold text-ink">Markets:</span> USA · United Kingdom · Europe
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
