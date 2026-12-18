import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { CreatorCollage } from "@/components/creator-collage";
import { Marquee } from "@/components/marquee";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ArticleCard } from "@/components/article-card";
import { ArrowUpRight, Check } from "@/components/icons";
import {
  animationStyles,
  articles,
  clientProofStats,
  faqs,
  industries,
  platforms,
  principles,
  services,
  steps,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* 1. HORMOZI ABOVE-THE-FOLD HERO: CALLOUT -> DREAM OUTCOME -> PROOF -> CTA */}
      <section className="grain relative overflow-hidden bg-ink text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-1/3 size-[34rem] rounded-full border border-white/5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 size-[22rem] rounded-full border border-white/5"
        />

        <div className="shell relative grid gap-14 pb-20 pt-14 md:grid-cols-12 md:gap-10 md:pb-24 md:pt-20 lg:items-center">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow text-lime">
                For consumer brands &amp; YouTube creators
                <span className="ml-3 hidden rounded-full border border-white/15 px-2.5 py-1 text-[0.58rem] tracking-[0.14em] text-paper/60 sm:inline">
                  Worked with Toasty Bros &amp; multi-genre channels
                </span>
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="display mt-6 text-[clamp(2.85rem,7.2vw,5.6rem)] leading-[0.98] text-paper">
                Put your brand in YouTube videos{" "}
                <span className="serif-accent relative inline-block text-lime">
                  buyers finish.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 240 18"
                    className="absolute -bottom-2 left-0 h-3 w-full text-lime/60"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M3 13C51 5 129 3 236 9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-[40rem] text-[1.04rem] leading-relaxed text-paper/70 md:text-[1.14rem]">
                For brands, we vet active YouTube creators by real median
                long-form views and run campaigns from first pitch to final
                report in 48-hour sprints. For creators, we book real sponsors —
                and build retention with 12 animation styles{" "}
                <strong className="font-medium text-paper">
                  (your first 2 animations free)
                </strong>
                .
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="/contact" variant="lime">
                  Get your 48h creator shortlist
                </ButtonLink>
                <ButtonLink href="/#animation-studio" variant="outline">
                  Creators: 2 free animations
                </ButtonLink>
              </div>
              <p className="mt-3 text-[0.75rem] text-paper/45">
                No vague retainer lock-ins · Straight pricing on median views · First 2 creator animations free
              </p>
            </Reveal>

            <Reveal delay={320}>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[0.78rem] text-paper/65">
                {[
                  "Toasty Bros & multi-brand campaigns",
                  "PC Tech, Travel, Desk Gear & SaaS",
                  "12 in-house animation styles",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="size-3.5 text-lime" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={200}>
              <CreatorCollage />
            </Reveal>
          </div>
        </div>

        {/* Stacked Proof Bar (Hormozi Perceived Likelihood) */}
        <div className="border-t border-white/10 bg-white/[0.02]">
          <div className="shell grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {clientProofStats.map((stat) => (
              <div key={stat.label} className="border-l border-white/15 pl-4">
                <p className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-paper/45">
                  {stat.label}
                </p>
                <p className="display mt-1 text-xl text-lime">{stat.value}</p>
                <p className="mt-1.5 text-[0.78rem] leading-relaxed text-paper/60">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "Worked with Toasty Bros",
          "Priced on median long-form views",
          "Brands + Creators under one roof",
          "2D Stickman · 3D Cinematic · Frame-by-Frame",
          "First 2 creator animations free",
          "48-hour vetted shortlists",
        ]}
      />

      {/* 2. TWO-SIDED PROOF: FOR BRANDS & FOR CREATORS */}
      <section className="py-20 md:py-24">
        <div className="shell">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <SectionHeading
                  index="01"
                  label="Who we work with"
                  title={
                    <>
                      Built for brands buying sales{" "}
                      <span className="serif-accent text-slate">
                        and creators building retention.
                      </span>
                    </>
                  }
                />
              </Reveal>
            </div>

            <div className="md:col-span-7">
              <Reveal delay={80}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="rounded-2xl border border-ink/15 bg-paper p-6">
                    <p className="eyebrow text-slate">Side A · For Brands</p>
                    <h3 className="display mt-3 text-2xl text-ink">
                      Shortlists picked by buyers, not follower vanity
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate">
                      We&apos;ve run campaigns across multiple brands and genres —
                      from PC builders like <strong className="text-ink">Toasty Bros</strong>{" "}
                      to desk-setup reviewers, travel filmmakers, and software channels.
                      Every creator is checked on last 12 months of uploads and real median views.
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-1.5">
                      {platforms.map((platform) => (
                        <li
                          key={platform}
                          className="rounded-full border border-ink/12 bg-paper-2/50 px-3 py-1 text-[0.72rem] text-ink/80"
                        >
                          {platform}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-ink/15 bg-paper-2/65 p-6">
                    <p className="eyebrow text-ink">Side B · For Influencers</p>
                    <h3 className="display mt-3 text-2xl text-ink">
                      Steady sponsor deals + custom video animation
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate">
                      We don&apos;t treat creators like ad inventory. Alongside matching your
                      channel with hardware, gear, and software sponsors, our team produces{" "}
                      <strong className="text-ink">12 styles of 2D, 3D &amp; Frame-by-Frame animation</strong>{" "}
                      to lift watch time — with your{" "}
                      <strong className="text-ink">first 2 animations free</strong>.
                    </p>
                    <Link
                      href="/#animation-studio"
                      className="link-mark mt-6 inline-flex text-xs font-semibold text-ink"
                    >
                      See all 12 animation styles <ArrowUpRight className="size-3.5" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MULTI-GENRE VERTICALS */}
      <section className="grain relative overflow-hidden bg-ink-2 py-20 text-paper md:py-24">
        <div className="shell">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Reveal>
                <SectionHeading
                  index="02"
                  label="Multi-brand & multi-genre"
                  tone="dark"
                  title={
                    <>
                      Different niches. One standard:{" "}
                      <span className="serif-accent text-lime">audience trust.</span>
                    </>
                  }
                />
              </Reveal>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <Reveal delay={80}>
                <p className="text-[0.95rem] leading-relaxed text-paper/60">
                  From Toasty Bros PC builds to off-grid vans and creator storytellers —
                  if people research before they buy, your message belongs inside the video.
                </p>
              </Reveal>
            </div>
          </div>

          <ul className="mt-12 border-t border-white/10">
            {industries.map((industry, i) => (
              <Reveal as="li" key={industry.index} delay={i * 60}>
                <div className="group grid grid-cols-12 items-start gap-4 border-b border-white/10 py-7 transition-colors duration-300 hover:bg-white/[0.025] md:gap-8 md:py-8">
                  <span className="col-span-2 font-mono text-[0.7rem] tracking-[0.14em] text-paper/30 md:col-span-1">
                    {industry.index}
                  </span>
                  <h3 className="col-span-10 font-display text-[1.45rem] font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-lime md:col-span-4 md:text-[1.75rem]">
                    {industry.title}
                  </h3>
                  <p className="col-span-10 col-start-3 max-w-[44ch] text-[0.95rem] leading-relaxed text-paper/65 md:col-span-5 md:col-start-6">
                    {industry.body}
                  </p>
                  <span className="col-span-10 col-start-3 mt-1 font-serif text-[0.9rem] italic text-lime/70 md:col-span-2 md:col-start-11 md:mt-0 md:text-right">
                    {industry.note}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. CREATOR ANIMATION STUDIO + FIRST 2 ANIMATIONS FREE (HORMOZI GRAND SLAM OFFER) */}
      <section id="animation-studio" className="scroll-mt-24 bg-paper-2 py-20 md:py-28">
        <div className="shell">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Reveal>
                <SectionHeading
                  index="03"
                  label="Creator Animation Studio"
                  title={
                    <>
                      12 animation styles for creators.{" "}
                      <span className="serif-accent text-ink">
                        Your first 2 animations are free.
                      </span>
                    </>
                  }
                />
              </Reveal>
            </div>
            <div className="md:col-span-5">
              <Reveal delay={80}>
                <div className="rounded-2xl border border-ink/20 bg-lime p-6 text-ink">
                  <p className="eyebrow text-ink/70">Zero-Risk Creator Offer</p>
                  <p className="display mt-2 text-2xl">
                    Test retention on your own channel before paying $1
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/80">
                    Send us two script moments or Shorts ideas. Pick any style below —
                    we deliver your first 2 animations free so your audience proves it works.
                  </p>
                  <ButtonLink href="/contact?role=creator" variant="ink" className="mt-4">
                    Claim your 2 free animations
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {animationStyles.map((style, i) => (
              <Reveal key={style.name} delay={(i % 4) * 50}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-ink/15 bg-paper p-5 transition-colors hover:border-ink">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[0.68rem] text-slate/60">
                        {style.index}
                      </span>
                      <span className="rounded-full bg-paper-2 px-2.5 py-0.5 text-[0.65rem] font-medium text-ink">
                        2 Free Trial
                      </span>
                    </div>
                    <h3 className="display mt-3 text-lg text-ink">{style.name}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate">
                      {style.bestFor}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SERVICES LIST */}
      <section id="services" className="py-20 md:py-28">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <div className="md:sticky md:top-28">
                <SectionHeading
                  index="04"
                  label="What we run"
                  title="Five services. Zero handoffs."
                  intro="Bring us in for brand vetting, full sponsor management, or creator animation — one small team does the actual work."
                />
                <Link
                  href="/services"
                  className="link-mark mt-8 inline-flex text-[0.85rem] font-medium text-ink"
                >
                  See full deliverables
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <ul className="border-t border-ink/15">
              {services.map((service, i) => (
                <Reveal as="li" key={service.slug} delay={i * 60}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="group grid grid-cols-12 gap-3 border-b border-ink/15 py-6 transition-colors duration-300 hover:bg-ink/[0.025] md:gap-4 md:py-7"
                  >
                    <span className="col-span-2 pt-1 font-mono text-[0.68rem] tracking-[0.14em] text-slate/60 md:col-span-1">
                      {service.index}
                    </span>
                    <div className="col-span-10 md:col-span-9">
                      <h3 className="font-display text-[1.25rem] font-semibold tracking-[-0.03em] text-ink transition-colors group-hover:text-ink-2 md:text-[1.45rem]">
                        {service.title}
                      </h3>
                      <p className="mt-2 max-w-[46ch] text-[0.9rem] leading-relaxed text-slate">
                        {service.short}
                      </p>
                    </div>
                    <span className="col-span-12 flex items-center justify-end md:col-span-2 md:items-start md:justify-end">
                      <span className="flex size-8 items-center justify-center rounded-full border border-ink/15 text-ink transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
                        <ArrowUpRight className="size-3.5" />
                      </span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. PROCESS + HORMOZI COMPARISON / FOUNDER NOTE */}
      <section id="approach" className="bg-paper-2 py-20 md:py-28">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <div className="md:sticky md:top-28">
                <SectionHeading
                  index="05"
                  label="How we operate"
                  title="Four steps. Real math."
                />
                <p className="mt-6 max-w-[30ch] font-serif text-[1.15rem] italic leading-snug text-ink/75">
                  Anyone can export a list of YouTube channels. Checking median
                  views and past sponsors is what protects your budget.
                </p>
                <Link
                  href="/approach"
                  className="link-mark mt-8 inline-flex text-[0.85rem] font-medium text-ink"
                >
                  Read the full approach
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          <ol className="md:col-span-7 md:col-start-6">
            {steps.map((step, i) => (
              <Reveal as="li" key={step.index} delay={i * 70}>
                <div className="relative border-l border-ink/20 pb-10 pl-7 last:pb-0 md:pl-9">
                  <span className="absolute -left-[5px] top-1 size-2.5 rounded-full border border-ink/40 bg-paper-2" />
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[0.68rem] tracking-[0.14em] text-slate/60">
                      {step.index}
                    </span>
                    <h3 className="font-display text-[1.5rem] font-semibold tracking-[-0.03em] text-ink md:text-[1.8rem]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-[44ch] text-[0.98rem] leading-relaxed text-slate">
                    {step.short}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Founder Guarantee Note */}
      <section className="py-20 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="grain relative overflow-hidden rounded-2xl bg-ink p-8 text-paper md:p-14">
              <p className="eyebrow text-lime">How we actually work</p>
              <blockquote className="mt-6 max-w-[52rem] font-serif text-[clamp(1.5rem,3.4vw,2.6rem)] italic leading-[1.18] text-paper">
                “No bloated 30-slide decks. No quoting averages pumped up by one
                lucky Short. We send brands buyers who finish the video — and
                give creators two free animations so the proof sits on their own
                channel.”
              </blockquote>
              <p className="mt-7 text-[0.8rem] uppercase tracking-[0.14em] text-paper/45">
                — Adil &amp; the HiQfluence team
              </p>

              <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
                {principles.slice(0, 3).map((principle) => (
                  <div key={principle.title}>
                    <h3 className="flex items-center gap-2 text-[0.85rem] font-medium text-paper">
                      <Check className="size-3.5 text-lime" />
                      {principle.title}
                    </h3>
                    <p className="mt-2 max-w-[34ch] text-[0.82rem] leading-relaxed text-paper/55">
                      {principle.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quick Objection-Killer FAQs (Hormozi Friction Removal) */}
      <section className="border-t border-ink/10 py-16 md:py-24">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <SectionHeading
                index="06"
                label="Straight answers"
                title="Questions brands and creators ask first"
              />
            </Reveal>
          </div>
          <div className="grid gap-4 md:col-span-8 md:grid-cols-2">
            {faqs.slice(0, 4).map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-ink/12 bg-paper p-6"
              >
                <h3 className="font-display text-base font-semibold text-ink">
                  {item.q}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insights (Humanized Field Notes) */}
      <section className="pb-20 md:pb-28">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 border-b border-ink/15 pb-8 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                index="07"
                label="Field notes"
                title={
                  <>
                    Notes from real{" "}
                    <span className="serif-accent text-slate">creator deals.</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={80}>
              <ButtonLink href="/insights" variant="ghost" className="shrink-0">
                Read all notes
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {articles.slice(0, 3).map((article, i) => (
              <Reveal key={article.slug} delay={i * 80} className="h-full">
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL HORMOZI CONVERSION BAND */}
      <section className="grain relative overflow-hidden bg-lime py-20 text-ink md:py-28">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 hidden w-1/3 border-l border-ink/10 bg-[repeating-linear-gradient(135deg,transparent,transparent_12px,rgba(10,15,36,0.05)_12px,rgba(10,15,36,0.05)_13px)] md:block"
        />
        <div className="shell relative grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Reveal>
              <p className="eyebrow text-ink/60">One clear next step</p>
              <h2 className="display mt-5 max-w-[17ch] text-[clamp(2.3rem,5.6vw,4.5rem)]">
                Brands get a 48h shortlist. Creators get 2 free animations.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-4">
            <Reveal delay={80}>
              <p className="max-w-[34ch] text-[0.98rem] leading-relaxed text-ink/75">
                Tell us if you&apos;re launching a product or growing a channel — no deck,
                no spam funnel, straight reply in under 48 hours.
              </p>
              <ButtonLink href="/contact" variant="ink" className="mt-6">
                Start here
              </ButtonLink>
              <p className="mt-3 text-[0.72rem] text-ink/55">
                Worked with Toasty Bros · Multiple brands &amp; genres
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
