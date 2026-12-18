import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { ArrowRight, Check } from "@/components/icons";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import {
  articles,
  clientProofStats,
  faqs,
  industries,
  services,
  steps,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "HiQfluence — Influencer Marketing for US & UK Brands",
  description:
    "HiQfluence connects US & UK brands with vetted YouTube creators across tech, PC rigs, travel gear, and SaaS — proven with AI Labs and Toasty Bros.",
};

const brandSignals = [
  "AI Labs",
  "Toasty Bros",
  "US & UK Brands",
  "Consumer Tech",
  "PC Hardware",
  "Travel & Overlanding",
  "SaaS & AI Tools",
  "Median-View Vetted",
];

const brandDeliverables = services.filter((s) => s.slug !== "creator-animation");

const brandStack = [
  "48-hour vetted shortlist sorted by median views",
  "12-month sponsor history + verified inbox routes",
  "Direct outreach, rate negotiation & sample logistics",
  "One-page briefs, rough-cut QA & 7/30-day reporting",
];

const comparisonRows = [
  {
    feature: "How channels are vetted",
    typical: "Sorted by vanity subscriber counts",
    hiqfluence: "Last 12–15 non-Short median views",
  },
  {
    feature: "Outreach style",
    typical: "Automated mass email blasts",
    hiqfluence: "Two-line human pitches per channel",
  },
  {
    feature: "Time to shortlist",
    typical: "2–3 weeks of spreadsheet admin",
    hiqfluence: "48 hours in your inbox",
  },
  {
    feature: "Campaign risk",
    typical: "Locked into bloated agency retainers",
    hiqfluence: "Start with a 3–5 creator sprint test",
  },
];

export default function HomePage() {
  const featuredArticles = articles.slice(0, 3);

  return (
    <div className="overflow-x-clip">
      {/* Service Switcher Strip */}
      <section className="border-b border-white/10 bg-ink-2 pt-20 text-paper md:pt-24">
        <div className="shell flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 font-semibold text-ink">
              <span className="size-1.5 rounded-full bg-ink" />
              01 / Influencer Marketing (For Brands)
            </span>
            <Link
              href="/creator-animation"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-paper/75 transition hover:border-lime/50 hover:text-lime"
            >
              02 / Creator Animation (First 2 Free)
              <ArrowRight className="size-3" />
            </Link>
          </div>
          <p className="text-[0.72rem] text-paper/55">
            Running a YouTube channel?{" "}
            <Link
              href="/creator-animation"
              className="font-medium text-lime underline-offset-4 hover:underline"
            >
              Switch to Creator Animation Studio →
            </Link>
          </p>
        </div>
      </section>

      {/* Hero — Influencer Marketing (For Brands) */}
      <section className="relative overflow-hidden bg-ink pb-20 pt-10 text-paper md:pb-24 md:pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-[420px] w-[420px] rounded-full bg-lime/[0.08] blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[340px] w-[340px] rounded-full bg-lime/[0.05] blur-[100px]"
        />

        <div className="shell relative z-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/35 bg-lime/10 px-3.5 py-1 text-[0.72rem] font-medium tracking-[0.06em] text-lime">
                <span className="size-1.5 rounded-full bg-lime" />
                INFLUENCER MARKETING · US & UK CREATOR CAMPAIGNS
              </span>

              <h1 className="display mt-6 max-w-[16ch] text-[clamp(2.25rem,5.2vw,4.35rem)] leading-[0.98] text-paper">
                Put your product on channels{" "}
                <span className="serif-accent text-lime">buyers actually watch.</span>
              </h1>

              <p className="mt-5 max-w-[54ch] text-[1rem] leading-relaxed text-paper/75 sm:text-[1.06rem]">
                Subscriber counts lie. HiQfluence audits real 12-month median views, checks
                past sponsors, pitches creators in plain human language, and manages the
                entire integration — proven on campaigns with{" "}
                <strong className="font-semibold text-paper">AI Labs</strong>,{" "}
                <strong className="font-semibold text-paper">Toasty Bros</strong>, and
                multi-genre US & UK partners.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <ButtonLink href="/contact" variant="lime" arrow>
                  Get a 48h Creator Shortlist
                </ButtonLink>
                <ButtonLink href="/creator-animation" variant="outline">
                  Looking for Creator Animation?
                </ButtonLink>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-white/10 pt-7 sm:grid-cols-4">
                {clientProofStats.map((stat) => (
                  <div key={stat.label} className="min-w-0">
                    <p className="text-[0.68rem] uppercase tracking-[0.12em] text-paper/50">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-serif text-[1.15rem] text-lime sm:text-[1.25rem]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Proof Panel — Verified Partners Only (Toasty Bros & AI Labs) */}
          <div className="lg:col-span-5">
            <Reveal delay={100}>
              <div className="card-lift rounded-2xl border border-white/15 bg-ink-2 p-4 shadow-2xl sm:p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-lime">
                      Verified Campaign Work
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-paper">
                      Toasty Bros & AI Labs
                    </p>
                  </div>
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[0.68rem] font-medium text-paper/80">
                    US & UK Reach
                  </span>
                </div>

                {/* Real Channel Visual Card (only verified creator photo retained) */}
                <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-ink">
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src="/creators/toasty-bros.jpg"
                      alt="Toasty Bros PC hardware sponsor campaign collaboration"
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover object-center transition-transform duration-700 hover:scale-105"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3">
                      <Image
                        src="/creators/toasty-bros-avatar.jpg"
                        alt="Toasty Bros avatar"
                        width={40}
                        height={40}
                        className="size-10 rounded-full border border-lime/60 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-paper">
                          Toasty Bros
                        </p>
                        <p className="truncate text-[0.72rem] text-paper/75">
                          PC Hardware & Custom Builds · High-intent buyers
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid gap-3 border-t border-white/10 p-4 sm:grid-cols-2">
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                      <p className="text-[0.64rem] uppercase tracking-[0.12em] text-lime">
                        AI Labs Partner
                      </p>
                      <p className="mt-1 text-xs font-medium text-paper">
                        AI & Software Product Workflows
                      </p>
                      <p className="mt-1 text-[0.72rem] leading-snug text-paper/65">
                        Screen-recorded creator walkthroughs turning views into signups.
                      </p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-3">
                      <p className="text-[0.64rem] uppercase tracking-[0.12em] text-lime">
                        Multi-Genre Bench
                      </p>
                      <p className="mt-1 text-xs font-medium text-paper">
                        50K–500K+ Vetted Channels
                      </p>
                      <p className="mt-1 text-[0.72rem] leading-snug text-paper/65">
                        Tech, charging gear, travel & SaaS across US and UK markets.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 text-ink">
                  <div className="min-w-0">
                    <p className="text-xs font-bold">Need your first test batch?</p>
                    <p className="truncate text-[0.72rem] text-slate">
                      Get 5 hand-vetted channels + real rates in 48 hours.
                    </p>
                  </div>
                  <Link
                    href="/contact"
                    className="shrink-0 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-lime transition hover:bg-ink-2"
                  >
                    Request List
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Smooth Proof & Category Marquee */}
      <Marquee items={brandSignals} />

      {/* What Brands Actually Get */}
      <section id="what-we-do" className="scroll-mt-24 bg-paper py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-slate">01 / Influencer Marketing Execution</p>
                <h2 className="display mt-4 max-w-[18ch] text-[clamp(2rem,4.4vw,3.3rem)] text-ink">
                  End-to-end creator campaigns,{" "}
                  <span className="serif-accent text-ink-3">minus agency bloat.</span>
                </h2>
              </div>
              <p className="max-w-[40ch] text-sm leading-relaxed text-slate">
                We only pitch channels with proven recent view consistency — from anchor
                tech channels like Toasty Bros to nimble 50K–100K specialists.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {brandDeliverables.map((service, i) => (
              <Reveal key={service.slug} delay={i * 70}>
                <article className="card-lift flex h-full flex-col justify-between rounded-2xl border border-ink/12 bg-white p-6 md:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-ink/50">
                        {service.index}
                      </span>
                      <span className="rounded-full bg-lime/35 px-3 py-1 text-[0.7rem] font-semibold text-ink">
                        {service.signal}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold tracking-tight text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate">
                      {service.description}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-ink/10 pt-4">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[0.84rem] text-ink/85"
                        >
                          <Check className="mt-0.5 size-3.5 shrink-0 text-ink" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 border-l-2 border-lime pl-3.5 font-serif text-base italic text-ink/85">
                    {service.why}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-Genre US & UK Reach */}
      <section className="border-y border-ink/10 bg-paper-2 py-16 md:py-22">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-slate">Verticals We Know Cold</p>
            <h2 className="display mt-4 max-w-[18ch] text-[clamp(1.9rem,4vw,3rem)] text-ink">
              Built across US & UK{" "}
              <span className="serif-accent text-ink-3">buyer niches.</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 65}>
                <div className="card-lift flex h-full flex-col justify-between rounded-2xl border border-ink/12 bg-white p-5">
                  <div>
                    <span className="font-mono text-xs text-slate/70">{item.index}</span>
                    <h3 className="mt-3 text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">{item.body}</p>
                  </div>
                  <p className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-ink-3">
                    {item.note}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How We Compare — Hormozi Brand Value Stack */}
      <section
        id="how-we-compare"
        className="scroll-mt-24 bg-ink py-16 text-paper md:py-24"
      >
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-lime">Why Brands Switch</p>
              <h2 className="display mt-4 max-w-[15ch] text-[clamp(2rem,4vw,3.1rem)] text-paper">
                Zero vanity retainers.{" "}
                <span className="serif-accent text-lime">Clear outcomes.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-paper/75">
                Every sponsor dollar goes toward channels whose last 12 months prove
                buyers watch through the integration and click.
              </p>

              <ul className="mt-7 space-y-3">
                {brandStack.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-paper/90">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lime text-ink">
                      <Check className="size-3" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <ButtonLink href="/contact" variant="lime" arrow>
                  Book Your 3–5 Creator Sprint
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={90}>
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-ink-2">
                <div className="grid grid-cols-12 border-b border-white/10 bg-white/[0.04] px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-paper/60 sm:px-6">
                  <div className="col-span-4">Criteria</div>
                  <div className="col-span-4">Typical Agency</div>
                  <div className="col-span-4 text-lime">HiQfluence</div>
                </div>
                <div className="divide-y divide-white/10">
                  {comparisonRows.map((row) => (
                    <div
                      key={row.feature}
                      className="grid grid-cols-12 gap-3 px-4 py-4 text-xs sm:px-6 sm:text-sm"
                    >
                      <div className="col-span-12 font-semibold text-paper sm:col-span-4">
                        {row.feature}
                      </div>
                      <div className="col-span-6 text-paper/55 sm:col-span-4">
                        {row.typical}
                      </div>
                      <div className="col-span-6 font-medium text-lime sm:col-span-4">
                        {row.hiqfluence}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4-Step Brand Workflow */}
      <section className="bg-paper py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-slate">How a Campaign Runs</p>
            <h2 className="display mt-4 max-w-[17ch] text-[clamp(2rem,4vw,3.1rem)] text-ink">
              Four practical steps from{" "}
              <span className="serif-accent text-ink-3">brief to buyers.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <Reveal key={step.index} delay={i * 70}>
                <div className="card-lift flex h-full flex-col justify-between rounded-2xl border border-ink/12 bg-white p-6">
                  <div>
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-ink font-mono text-xs font-semibold text-lime">
                      {step.index}
                    </span>
                    <h3 className="mt-4 text-lg font-bold text-ink">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate">
                      {step.short}
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-ink/10 pt-4">
                    {step.outputs.map((out) => (
                      <span
                        key={out}
                        className="rounded-full bg-paper-2 px-2.5 py-1 text-[0.68rem] font-medium text-ink/75"
                      >
                        {out}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Route to Service 02: Creator Animation */}
      <section className="bg-paper-2 py-12 md:py-16">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-ink/15 bg-ink p-7 text-paper md:flex-row md:items-center md:p-10">
              <div className="max-w-[54ch]">
                <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-ink">
                  Service 02 · For YouTubers & Channels
                </span>
                <h2 className="display mt-4 text-[clamp(1.7rem,3.4vw,2.5rem)] text-paper">
                  Want custom 2D or 3D animations for your own channel?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-paper/75">
                  We built a separate studio page strictly for creators — covering 12
                  animation styles from 2D Stickman to 3D Horror, with your first 2
                  animations free.
                </p>
              </div>
              <div className="shrink-0">
                <ButtonLink href="/creator-animation" variant="lime" arrow>
                  Open Creator Animation Page
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Brand FAQs */}
      <section className="bg-paper py-16 md:py-24">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="eyebrow text-slate">Questions</p>
              <h2 className="display mt-4 text-[clamp(1.9rem,3.6vw,2.8rem)] text-ink">
                Straight answers before{" "}
                <span className="serif-accent text-ink-3">you book.</span>
              </h2>
            </Reveal>
          </div>
          <div className="space-y-4 lg:col-span-8">
            {faqs.map((faq, idx) => (
              <Reveal key={faq.q} delay={idx * 45}>
                <details className="group rounded-2xl border border-ink/12 bg-white p-5 open:border-ink/30">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink">
                    <span>{faq.q}</span>
                    <span className="shrink-0 font-mono text-sm text-ink-3 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{faq.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Field Notes */}
      <section className="border-t border-ink/10 bg-paper-2 py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow text-slate">Field Notes</p>
                <h2 className="display mt-4 text-[clamp(1.9rem,3.8vw,2.9rem)] text-ink">
                  Notes from live{" "}
                  <span className="serif-accent text-ink-3">brand campaigns.</span>
                </h2>
              </div>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-ink-3"
              >
                Read all notes <ArrowRight className="size-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredArticles.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 70}>
                <Link
                  href={`/insights/${article.slug}`}
                  className="card-lift flex h-full flex-col justify-between rounded-2xl border border-ink/12 bg-white p-6"
                >
                  <div>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-3">
                      {article.category} · {article.readTime}
                    </p>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-ink">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                    Read article <ArrowRight className="size-3.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Need vetted channels <span className="serif-accent text-lime">this week?</span>
          </>
        }
        text="Tell us your product, target budget, and launch month — we send back a hand-checked creator shortlist inside 48 hours."
      />
    </div>
  );
}
