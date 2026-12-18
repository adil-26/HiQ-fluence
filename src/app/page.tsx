import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { HormoziOfferTabs } from "@/components/hormozi-offer-tabs";
import { Reveal } from "@/components/reveal";
import { ArticleCard } from "@/components/article-card";
import { ArrowUpRight, Check } from "@/components/icons";
import {
  animationStyles,
  articles,
  clientProofStats,
  faqs,
  industries,
  steps,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* 1. HORMOZI 2026 CONVERSION HERO (DEEP BLUE + GREEN + WHITE) */}
      <section className="grain relative overflow-hidden bg-ink text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-lime/[0.06] blur-3xl"
        />

        <div className="shell relative pb-16 pt-12 md:pb-20 md:pt-16">
          {/* Centered Callout + Dream Outcome Headline + Subheadline */}
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <span className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/15 bg-ink-2 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-lime">
                For Brands Booking YouTube Buyers · And Creators Growing Channels
              </span>
            </Reveal>

            <Reveal delay={60}>
              <h1 className="display mt-6 text-[clamp(2.5rem,6.5vw,5.1rem)] leading-[0.98] text-paper">
                Sponsor YouTube videos{" "}
                <span className="serif-accent text-lime">buyers actually finish</span>{" "}
                — in 48 hours, not 4 weeks.
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mx-auto mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-paper/75 md:text-[1.15rem]">
                We vet active channels on real median views and run full campaigns
                across PC tech, travel &amp; consumer gear (including{" "}
                <strong className="font-semibold text-paper">Toasty Bros</strong>).
                For creators, we book paying brands and produce{" "}
                <strong className="font-semibold text-lime">
                  12 animation styles — first 2 free
                </strong>
                .
              </p>
            </Reveal>

            {/* Primary Dual CTAs + Risk Reversal Micro-Copy */}
            <Reveal delay={180}>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <ButtonLink href="/contact" variant="lime">
                  Get My 48h Creator Shortlist
                </ButtonLink>
                <ButtonLink href="/#animation-studio" variant="outline">
                  Creators: Claim 2 Free Animations
                </ButtonLink>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-paper/60">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-lime" /> Median long-form views verified
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-lime" /> Worked with Toasty Bros &amp; multi-brand rosters
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-lime" /> First 2 creator animations $0
                </span>
              </div>
            </Reveal>
          </div>

          {/* Interactive Value / Proof Triad Right Inside Above-the-Fold */}
          <Reveal delay={220}>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {/* Card 1: Real Proof */}
              <div className="rounded-2xl border border-white/15 bg-ink-2 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-lime">
                    01 · Proven Partner Reach
                  </span>
                  <span className="rounded bg-lime/15 px-2 py-0.5 text-[0.62rem] font-medium text-lime">
                    Multi-Genre
                  </span>
                </div>
                <p className="display mt-3 text-xl text-paper">
                  Toasty Bros &amp; Multi-Brand Campaigns
                </p>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">
                  Real creator execution across PC hardware, charging tech,
                  ergonomic setups, vanlife &amp; travel vlogs — never generic filler.
                </p>
              </div>

              {/* Card 2: Speed & Vetting */}
              <div className="rounded-2xl border border-white/15 bg-white p-6 text-ink shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink">
                    02 · How Fast We Ship
                  </span>
                  <span className="rounded bg-ink px-2 py-0.5 text-[0.62rem] font-semibold text-lime">
                    48 Hours
                  </span>
                </div>
                <p className="display mt-3 text-xl text-ink">
                  Real Views Over Sub Vanity
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Every channel checked on last 12–15 uploads, upload cadence, and
                  past 12 months of paid sponsor proofs before quoting a rate.
                </p>
              </div>

              {/* Card 3: Creator Animation Trial */}
              <div className="rounded-2xl border border-lime/40 bg-lime p-6 text-ink shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink/75">
                    03 · For Influencers
                  </span>
                  <span className="rounded bg-ink px-2 py-0.5 text-[0.62rem] font-semibold text-paper">
                    2 Free Trial
                  </span>
                </div>
                <p className="display mt-3 text-xl text-ink">
                  12 Animation Styles · First 2 Free
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  2D Stickman, Cartoon, 3D Cinematic, Horror, Doc, Motion
                  Graphics &amp; Frame-by-Frame — test retention free on your channel.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. CRISP WHITE PROOF & CREDIBILITY STRIP */}
      <section className="border-b border-ink/10 bg-white py-10 text-ink">
        <div className="shell grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {clientProofStats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-ink/10 bg-paper/50 p-5">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-slate">
                {stat.label}
              </p>
              <p className="display mt-1.5 text-2xl text-ink">{stat.value}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. INTERACTIVE HORMOZI VALUE STACK & COMPARISON (BRANDS VS CREATORS) */}
      <HormoziOfferTabs />

      {/* 4. 12-STYLE CREATOR ANIMATION STUDIO + 2 FREE GUARANTEE (BLUE + GREEN + WHITE) */}
      <section id="animation-studio" className="grain scroll-mt-20 bg-ink-2 py-20 text-paper md:py-24">
        <div className="shell">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-lime px-3.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink">
              In-House Creator Animation Studio
            </span>
            <h2 className="display mt-5 text-[clamp(2rem,4.6vw,3.5rem)] text-paper">
              12 animation styles for creators.{" "}
              <span className="serif-accent text-lime">
                Your first 2 animations are free.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-paper/70 md:text-base">
              Pick any style below. Send two scenes or Shorts hooks — we animate both
              at zero cost so your YouTube Studio retention curve speaks before
              money ever changes hands.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {animationStyles.map((style) => (
              <div
                key={style.name}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white p-5 text-ink transition-transform hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-slate">
                      {style.index}
                    </span>
                    <span className="rounded-full bg-lime px-2.5 py-0.5 text-[0.65rem] font-bold text-ink">
                      First 2 Free
                    </span>
                  </div>
                  <h3 className="display mt-3 text-lg text-ink">{style.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate">
                    {style.bestFor}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
            <ButtonLink href="/contact" variant="lime">
              Claim My 2 Free Animations
            </ButtonLink>
            <p className="text-xs text-paper/55">
              Zero credit card · Delivered fast · Keep both animated clips either way
            </p>
          </div>
        </div>
      </section>

      {/* 5. MULTI-GENRE REACH + 4-STEP EXECUTION (WHITE + DEEP BLUE) */}
      <section className="bg-white py-20 text-ink md:py-24">
        <div className="shell">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow text-slate">Multi-Brand &amp; Multi-Genre Execution</span>
            <h2 className="display mt-4 text-[clamp(2rem,4.4vw,3.2rem)] text-ink">
              Where we run campaigns &amp; how deals close cleanly.
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <div
                key={industry.index}
                className="flex flex-col justify-between rounded-2xl border border-ink/15 bg-paper/60 p-6"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-slate">
                    {industry.index} · {industry.note}
                  </span>
                  <h3 className="display mt-3 text-xl text-ink">
                    {industry.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    {industry.body}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 4-Step Compact Horizontal Strip */}
          <div className="mt-14 rounded-3xl bg-ink p-8 text-paper md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
              <div>
                <p className="eyebrow text-lime">4-Step Process</p>
                <h3 className="display mt-2 text-2xl text-paper">
                  Fast execution without bloated slide decks
                </h3>
              </div>
              <Link
                href="/approach"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-paper hover:bg-white/10"
              >
                Full Process Breakdown <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.index} className="space-y-2">
                  <span className="inline-block rounded bg-lime px-2 py-0.5 font-mono text-[0.68rem] font-bold text-ink">
                    STEP {step.index}
                  </span>
                  <h4 className="display text-lg text-paper">{step.title}</h4>
                  <p className="text-xs leading-relaxed text-paper/65">
                    {step.short}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. OBJECTION-KILLER FAQ + FIELD NOTES */}
      <section className="border-t border-ink/10 bg-paper py-16 md:py-24">
        <div className="shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-slate">Questions Answered Honestly</p>
            <h2 className="display mt-4 text-[clamp(1.9rem,4vw,3rem)] text-ink">
              Straight answers before you reach out
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {faqs.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-ink/12 bg-white p-6 shadow-xs"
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

          {/* Humanized Field Notes */}
          <div className="mt-16 border-t border-ink/15 pt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow text-slate">Field Notes</p>
                <h2 className="display mt-3 text-3xl text-ink">
                  Notes from real creator campaigns
                </h2>
              </div>
              <ButtonLink href="/insights" variant="ghost">
                Read all field notes
              </ButtonLink>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {articles.slice(0, 3).map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL HIGH-CONTRAST GREEN CONVERSION BAND */}
      <section className="grain relative overflow-hidden bg-lime py-20 text-ink">
        <div className="shell relative mx-auto max-w-4xl text-center">
          <p className="eyebrow text-ink/70">Zero Risk · 48h Response</p>
          <h2 className="display mt-4 text-[clamp(2.2rem,5.4vw,4.3rem)] text-ink">
            Brands get a vetted creator shortlist. Creators get 2 free animations.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink/80">
            Tell us whether you&apos;re launching a product or scaling a channel.
            Worked with Toasty Bros and multi-genre creators across tech &amp; travel.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/contact" variant="ink">
              Book My Shortlist or Free Animations
            </ButtonLink>
            <ButtonLink href="/services" variant="ghost">
              Explore All Services
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
