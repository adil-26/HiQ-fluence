import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { BadBrainVideoStage } from "@/components/badbrain-video-stage";
import { ContactForm } from "@/components/contact-form";
import { GodfatherOfferStack } from "@/components/godfather-offer-stack";
import { Marquee } from "@/components/marquee";
import { NetflixStyleRail } from "@/components/netflix-motion";
import { Reveal } from "@/components/reveal";
import { steps } from "@/lib/content";

const marqueeItems = [
  "48H VETTED CREATOR SHORTLISTS",
  "ZERO MONTHLY RETAINERS",
  "TOASTY BROS & AI LABS PROVEN",
  "50K–500K+ REAL MEDIAN VIEWS",
  "12 ANIMATION FORMATS · FIRST 2 FREE",
  "US & UK DIRECT-RESPONSE REACH",
];

const painCards = [
  {
    index: "TRAP 01",
    title: "Vanity Subscriber Spreadsheets",
    pain: "Most agencies hand you a list sorted by subscriber badge—so you pay top dollar for channels averaging 8,000 real views.",
    fix: "HiQfluence vets every channel on 12-month long-form median views before a single cent moves.",
  },
  {
    index: "TRAP 02",
    title: "Stiff Ad Reads Viewers Skip",
    pain: "Handing creators a 400-word corporate script guarantees viewers double-tap 60 seconds right past your brand.",
    fix: "We send 1-page conversational briefs + run our own animation studio so integrations hold watch time.",
  },
  {
    index: "TRAP 03",
    title: "$5K/Mo Retainers & 3-Week Delays",
    pain: "Traditional agencies charge monthly fees before producing a shortlist—and stall creator payouts for 90 days.",
    fix: "Zero retainers. First US/UK shortlist inside 48 hours. Clean 50% booking / 50% live payout schedule.",
  },
];

const pillars = [
  {
    code: "01 / VET",
    title: "48h Creator Discovery",
    tag: "For Brands",
    body: "Hand-checked US & UK YouTubers (`50K–500K+` median views), past 12-month sponsor proof links, and verified inbox contacts.",
    href: "/#contact",
    cta: "Get shortlist",
  },
  {
    code: "02 / BOOK",
    title: "Human Outreach & Shipping",
    tag: "For Brands",
    body: "Two-line personalized pitches creators reply to, rate negotiation, test-kit shipping tracking, and locked go-live dates.",
    href: "/#contact",
    cta: "Start sprint",
  },
  {
    code: "03 / STUDIO",
    title: "Creator Animation (2 Free)",
    tag: "For Creators",
    body: "12 AI + After Effects formats timed to your voiceover so viewers stay past minute three. Test your first 2 cuts for $0.",
    href: "/creator-animation",
    cta: "Claim 2 free cuts",
  },
  {
    code: "04 / SCALE",
    title: "QA & Plain-English ROI",
    tag: "Both Sides",
    body: "Rough-cut fact checks, FTC compliance, pinned UTM links, plus honest 7 & 30-day numbers so you only rebook winners.",
    href: "/#offer",
    cta: "See guarantee",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Sabri Suby Steps 1-3: Call Out + Bold Promise Headline + BadBrain Kinetic Hero Video */}
      <section className="grain spotlight relative overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-[0.16]" />
        <div className="shell relative grid gap-10 pb-16 pt-12 md:grid-cols-12 md:items-center md:gap-8 md:pb-20 md:pt-16">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-lime/30 bg-lime/10 px-3.5 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-lime">
              <span className="pulse-ring inline-block size-2 rounded-full bg-lime" />
              For US &amp; UK Brands + YouTube Creators · Proven with Toasty Bros &amp; AI Labs
            </div>

            <h1 className="mt-6 max-w-[14ch] font-display text-[clamp(2.55rem,5.9vw,4.95rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-paper">
              Stop burning ad budget on{" "}
              <span className="font-serif font-normal italic tracking-[-0.02em] text-lime">
                fake subscriber counts.
              </span>
            </h1>

            <p className="mt-6 max-w-[38rem] text-[1rem] leading-relaxed text-paper/78 md:text-[1.12rem]">
              HiQfluence puts real buyers in front of your product in{" "}
              <strong className="text-paper">48 hours</strong>—by booking US &amp; UK YouTubers
              vetted on actual recent views (<strong className="text-lime">zero monthly retainers</strong>),
              AND boosting creator watch time with custom animation (
              <strong className="text-paper">first 2 cuts $0</strong>).
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link href="/#contact" className="btn btn-lime">
                <span>Get My 48h Creator Shortlist</span>
                <ArrowUpRight className="arrow size-4" />
              </Link>
              <Link href="/creator-animation" className="btn btn-outline">
                <span>Creators: Claim 2 Free Cuts</span>
                <ArrowUpRight className="arrow size-4" />
              </Link>
            </div>

            <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper/55">
              Start with a 3–5 creator test sprint · Full creator fee clarity · Direct founders desk
            </p>

            <div className="mt-7 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-5">
              <div>
                <p className="stat-value text-2xl text-lime sm:text-3xl">48h</p>
                <p className="mt-1 text-[0.72rem] text-paper/60">Vetted US/UK shortlist</p>
              </div>
              <div>
                <p className="stat-value text-2xl text-paper sm:text-3xl">$0</p>
                <p className="mt-1 text-[0.72rem] text-paper/60">Monthly retainer or trial cuts</p>
              </div>
              <div>
                <p className="stat-value text-2xl text-paper sm:text-3xl">50K+</p>
                <p className="mt-1 text-[0.72rem] text-paper/60">Median-view floor verified</p>
              </div>
            </div>
          </div>

          {/* Right Hero: Animated Studio Video Card (No Stock Photos) */}
          <div className="md:col-span-5">
            <div className="telemetry-panel relative overflow-hidden rounded-3xl p-3">
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/10 bg-black">
                <video
                  src="/videos/hiqfluence-launch.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/25"
                />
                <div className="absolute left-3 right-3 top-3 flex items-center justify-between">
                  <span className="rounded-full bg-black/70 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-lime backdrop-blur-md">
                    ● HiQfluence Showreel
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[0.62rem] font-medium text-paper/85 backdrop-blur-md">
                    12 Styles · 2 Free
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-paper">
                      Toasty Bros · AI Labs · Tech &amp; Travel
                    </p>
                    <p className="mt-0.5 text-[0.7rem] text-paper/65">
                      Two-sided creator agency + animation studio
                    </p>
                  </div>
                  <Link
                    href="/#proof-videos"
                    className="shrink-0 rounded-full bg-lime px-3 py-1.5 text-[0.7rem] font-semibold text-ink transition hover:bg-[#d7ff57]"
                  >
                    Watch Proof ↓
                  </Link>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="telemetry-card rounded-xl p-3">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-lime">
                    Side 01 · Brands
                  </p>
                  <p className="mt-1 text-xs font-semibold text-paper">US &amp; UK Sponsorships</p>
                  <p className="mt-0.5 text-[0.7rem] text-paper/60">
                    Hand-vetted, brief to 30-day ROI
                  </p>
                </div>
                <div className="telemetry-card rounded-xl p-3">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
                    Side 02 · Creators
                  </p>
                  <p className="mt-1 text-xs font-semibold text-paper">Retention Animation</p>
                  <p className="mt-0.5 text-[0.7rem] text-paper/60">
                    First 2 cuts free on your next video
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={marqueeItems} tone="lime" />

      {/* 2. Sabri Suby Steps 4-6: Agitate the Problem & Show Why We Win */}
      <section className="py-16 md:py-20">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-signal">Why Most Campaigns Fail</p>
            <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-[18ch] font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
                Let’s be blunt: you shouldn’t pay{" "}
                <span className="font-serif font-normal italic text-slate">for guesswork.</span>
              </h2>
              <p className="max-w-[36ch] text-[0.94rem] leading-relaxed text-slate">
                We built HiQfluence after watching brands burn $10K+ sprints on stale view averages
                and robotic mid-rolls. Here is how we fix all three traps.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {painCards.map((card, i) => (
              <Reveal key={card.index} delay={i * 70}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-ink/12 bg-paper-2/55 p-6 transition duration-300 hover:-translate-y-1 hover:border-ink/30">
                  <div>
                    <span className="font-mono text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-signal">
                      {card.index}
                    </span>
                    <h3 className="mt-3 font-display text-[1.28rem] font-semibold tracking-[-0.02em] text-ink">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-[0.88rem] leading-relaxed text-slate">{card.pain}</p>
                  </div>

                  <div className="mt-6 rounded-xl border border-ink/10 bg-paper p-3.5">
                    <p className="font-mono text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink/55">
                      Our Standard
                    </p>
                    <p className="mt-1 text-[0.84rem] font-medium leading-snug text-ink">
                      {card.fix}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BadBrain-Inspired Interactive Live Video & YouTube Proof Stage (Steps 7-9) */}
      <section
        id="proof-videos"
        className="grain scroll-mt-20 border-y border-white/10 bg-ink py-16 text-paper md:py-22"
      >
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-lime">Live Video Proof &amp; Studio Reel</p>
                <h2 className="mt-4 max-w-[18ch] font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-paper">
                  Watch the work—not{" "}
                  <span className="font-serif font-normal italic text-lime">agency fluff.</span>
                </h2>
              </div>
              <p className="max-w-[38ch] text-[0.92rem] leading-relaxed text-paper/70">
                Switch between our in-house AI + After Effects motion reel, verified partner builds
                with <strong className="text-paper">Toasty Bros</strong>, and live YouTube desk
                setup benchmarks across the exact channels we book.
              </p>
            </div>
          </Reveal>

          <div className="mt-9">
            <BadBrainVideoStage />
          </div>

          {/* 4-Column BadBrain-Style Service Architecture */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.code} delay={i * 60}>
                <Link
                  href={pillar.href}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.035] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-lime/55 hover:bg-white/[0.06]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.62rem] tracking-[0.14em] text-lime">
                        {pillar.code}
                      </span>
                      <span className="rounded-full border border-white/15 px-2 py-0.5 text-[0.58rem] uppercase tracking-[0.1em] text-paper/65">
                        {pillar.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-paper group-hover:text-lime">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-paper/68">
                      {pillar.body}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-[0.76rem] font-semibold text-lime">
                    <span>{pillar.cta}</span>
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Animation Rail (First 2 Cuts Free) + 4-Step Execution */}
      <section className="overflow-hidden border-b border-white/10 bg-[#070b1a] py-14 text-paper md:py-16">
        <div className="shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-lime">
                For Creators · Retention Studio
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.7rem,3.6vw,2.7rem)] font-semibold tracking-[-0.03em] text-paper">
                Twelve animated formats built to hold minute three—{" "}
                <span className="font-serif font-normal italic text-lime">
                  first 2 cuts $0.
                </span>
              </h2>
            </div>
            <Link href="/creator-animation" className="btn btn-outline shrink-0 !min-h-[2.6rem] !text-[0.82rem]">
              <span>Explore Creator Studio</span>
              <ArrowUpRight className="arrow size-3.5" />
            </Link>
          </div>

          <div className="mt-6">
            <NetflixStyleRail />
          </div>
        </div>
      </section>

      {/* 5. Four-Step Execution Cadence */}
      <section id="how-it-works" className="scroll-mt-20 border-b border-ink/10 bg-paper-2/45 py-16 md:py-20">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="eyebrow text-slate">Execution System</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.2rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-ink">
                Brief to live upload{" "}
                <span className="font-serif font-normal italic text-slate">without chaos.</span>
              </h2>
              <p className="mt-4 max-w-[30ch] text-[0.92rem] leading-relaxed text-slate">
                Led directly by Adil Imteyaz and Areeb Faridy—your campaign is never passed down
                to junior account interns.
              </p>
              <ul className="mt-6 space-y-2.5">
                {[
                  "Toasty Bros & AI Labs verified track record",
                  "61+ vetted US/UK tech creators (50K–100K) ready now",
                  "1-page conversational briefs + rough-cut QA",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-[0.84rem] text-ink/85">
                    <Check className="mt-0.5 size-4 shrink-0 text-signal" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <ol className="grid gap-4 sm:grid-cols-2 md:col-span-7 md:col-start-6">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.index} delay={i * 60}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-paper p-5">
                  <div>
                    <span className="font-mono text-[0.66rem] tracking-[0.14em] text-signal">
                      {step.index}
                    </span>
                    <h3 className="mt-2 font-display text-[1.18rem] font-semibold tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[0.84rem] leading-relaxed text-slate">{step.short}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-ink/10 pt-3">
                    {step.outputs.map((out) => (
                      <span
                        key={out}
                        className="rounded-full bg-paper-2 px-2.5 py-0.5 text-[0.66rem] font-medium text-ink/75"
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

      {/* 6. Sabri Suby Steps 10-15: Godfather Offer Stack, Payouts & Risk Reversal */}
      <section id="offer" className="scroll-mt-20 py-16 md:py-20">
        <div className="shell">
          <GodfatherOfferStack />
        </div>
      </section>

      {/* 7. Sabri Suby Step 16 + P.S.: Direct Conversion Intake */}
      <section id="contact" className="scroll-mt-20 border-t border-ink/10 bg-paper-2/55 py-16 md:py-20">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow text-signal">Take Action Today</p>
              <h2 className="mt-4 font-display text-[clamp(2rem,4.2vw,3.3rem)] font-semibold leading-[1.03] tracking-[-0.035em] text-ink">
                Need buyers this month—{" "}
                <span className="font-serif font-normal italic text-slate">
                  or 2 free animations?
                </span>
              </h2>
              <p className="mt-4 max-w-[34ch] text-[0.94rem] leading-relaxed text-slate">
                Drop your product link or channel handle. We’ll reply personally within 48 hours
                with either a custom US/UK creator shortlist or two animated trial slots.
              </p>

              <div className="mt-7 rounded-2xl border border-ink/12 bg-paper p-5 text-[0.84rem] leading-relaxed text-slate">
                <p className="font-mono text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-ink">
                  P.S. Zero-Risk Promise
                </p>
                <p className="mt-2">
                  Still on the fence? Ask for our sample 48-hour shortlist of vetted{" "}
                  <strong className="text-ink">50K–100K US &amp; UK creators</strong> matched to your
                  product before you commit a single dollar.
                </p>
              </div>

              <div className="mt-6 space-y-2 text-[0.84rem] text-slate">
                <p>
                  <span className="font-medium text-ink">Direct Desk:</span>{" "}
                  <a
                    className="underline decoration-ink/25 underline-offset-2 hover:text-ink"
                    href="mailto:hello@hiqfluence.com"
                  >
                    hello@hiqfluence.com
                  </a>
                </p>
                <p>
                  <span className="font-medium text-ink">Founders:</span> Adil Imteyaz &amp; Areeb Faridy
                </p>
                <p>
                  <span className="font-medium text-ink">Markets:</span> United States · United Kingdom · Europe
                </p>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={80}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
