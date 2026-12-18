import Image from "next/image";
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
    <div className="overflow-x-clip">
      {/* 1. HORMOZI 2026 CONVERSION HERO WITH REAL VISUAL + DUAL CTA (BLUE + GREEN + WHITE) */}
      <section className="grain relative overflow-hidden bg-ink text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-lime/[0.06] blur-3xl"
        />

        <div className="shell relative pb-14 pt-10 md:pb-20 md:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="min-w-0 lg:col-span-6">
              <Reveal>
                <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/15 bg-ink-2 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-lime sm:text-[0.68rem]">
                  Worked with AI Labs &amp; Toasty Bros · Brands + Creators
                </span>
              </Reveal>

              <Reveal delay={60}>
                <h1 className="display mt-5 text-[clamp(2.2rem,5.4vw,4.35rem)] leading-[0.98] text-paper">
                  Sponsor YouTube videos{" "}
                  <span className="serif-accent text-lime">
                    buyers finish
                  </span>{" "}
                  — in 48 hours.
                </h1>
              </Reveal>

              <Reveal delay={120}>
                <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-paper/75 md:text-[1.1rem]">
                  For brands, we vet creators on real median views and run
                  campaigns across AI, PC hardware &amp; travel (including{" "}
                  <strong className="font-semibold text-paper">AI Labs</strong>{" "}
                  and{" "}
                  <strong className="font-semibold text-paper">Toasty Bros</strong>).
                  For creators, we bring sponsorships plus{" "}
                  <strong className="font-semibold text-lime">
                    12 animation styles — first 2 free
                  </strong>
                  .
                </p>
              </Reveal>

              {/* Phone-Friendly Full-Width -> Inline CTAs */}
              <Reveal delay={180}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <ButtonLink
                    href="/contact"
                    variant="lime"
                    className="w-full justify-center sm:w-auto"
                  >
                    Get My 48h Creator Shortlist
                  </ButtonLink>
                  <ButtonLink
                    href="/#animation-studio"
                    variant="outline"
                    className="w-full justify-center sm:w-auto"
                  >
                    Creators: 2 Free Animations
                  </ButtonLink>
                </div>

                <ul className="mt-6 grid gap-2 text-xs text-paper/65 sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 shrink-0 text-lime" /> Median long-form views verified
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 shrink-0 text-lime" /> Multi-brand &amp; multi-genre reach
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 shrink-0 text-lime" /> Worked with AI Labs &amp; Toasty Bros
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 shrink-0 text-lime" /> First 2 creator animations $0
                  </li>
                </ul>
              </Reveal>
            </div>

            {/* Right Visual Column */}
            <div className="min-w-0 lg:col-span-6">
              <Reveal delay={160}>
                <div className="overflow-hidden rounded-3xl border border-white/15 bg-ink-2 p-2.5 shadow-2xl sm:p-3">
                  <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink-3">
                    <Image
                      src="/images/hero-showcase.jpg"
                      alt="Creator studio with custom PC hardware, camera rig, deep blue ambient light and lime accents"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/60 to-transparent p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-lime px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-ink">
                          AI Labs · Toasty Bros · Travel
                        </span>
                        <span className="rounded-full border border-white/20 bg-ink/80 px-3 py-1 text-[0.65rem] font-medium text-paper backdrop-blur">
                          48h Shortlist Turnaround
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Compact Bottom Hero Proof Tiles */}
                  <div className="mt-2.5 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-white/[0.04] px-2 py-2.5">
                      <p className="display text-sm text-lime sm:text-base">AI Labs</p>
                      <p className="text-[0.65rem] text-paper/60">AI &amp; Software</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.04] px-2 py-2.5">
                      <p className="display text-sm text-lime sm:text-base">Toasty Bros</p>
                      <p className="text-[0.65rem] text-paper/60">PC Hardware</p>
                    </div>
                    <div className="rounded-xl bg-lime px-2 py-2.5 text-ink">
                      <p className="display text-sm sm:text-base">2 Free</p>
                      <p className="text-[0.65rem] font-medium text-ink/80">Animations</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED WORK SHOWCASE WITH REAL VISUALS (WHITE BACKGROUND) */}
      <section className="border-b border-ink/10 bg-white py-14 text-ink md:py-20">
        <div className="shell">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow text-slate">Proven Collaborations Across Genres</span>
            <h2 className="display mt-4 text-[clamp(1.85rem,4.2vw,3rem)] text-ink">
              From <span className="serif-accent text-ink/80">AI Labs</span> to{" "}
              <span className="serif-accent text-ink/80">Toasty Bros</span> &amp; multi-brand campaigns.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate md:text-base">
              We partner with software innovators, consumer hardware makers, travel brands,
              and independent creators — pairing hand-vetted channels with retention-built storytelling.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* Case Card 1: Toasty Bros & PC Hardware */}
            <article className="overflow-hidden rounded-3xl border border-ink/15 bg-paper/50 transition-shadow hover:shadow-md">
              <div className="relative aspect-video w-full overflow-hidden bg-ink">
                <Image
                  src="/images/campaign-toasty-tech.jpg"
                  alt="PC hardware build workbench filmed by an overhead studio camera rig"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-lime px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-ink">
                  Toasty Bros · PC &amp; Desk Tech
                </span>
              </div>
              <div className="p-6">
                <h3 className="display text-xl text-ink sm:text-2xl">
                  Hardware &amp; Tech Builder Integrations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Putting chargers, components, ergonomic desk gear, and custom PCs on real
                  workbenches — reaching viewers actively comparing specs before buying.
                </p>
              </div>
            </article>

            {/* Case Card 2: AI Labs & Software */}
            <article className="overflow-hidden rounded-3xl border border-ink/15 bg-paper/50 transition-shadow hover:shadow-md">
              <div className="relative aspect-video w-full overflow-hidden bg-ink">
                <Image
                  src="/images/campaign-ai-labs.jpg"
                  alt="Minimalist creator workstation demonstrating AI software tools on an ultrawide display"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-ink px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.1em] text-lime">
                  AI Labs · Software &amp; Tools
                </span>
              </div>
              <div className="p-6">
                <h3 className="display text-xl text-ink sm:text-2xl">
                  Live Workflow Demos With AI Labs
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Skip hype adjectives. Creators run the product live inside real editing,
                  coding, and productivity workflows so skeptical audiences actually sign up.
                </p>
              </div>
            </article>
          </div>

          {/* Proof Stats Strip */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {clientProofStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-ink/12 bg-white p-5 shadow-xs">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-slate">
                  {stat.label}
                </p>
                <p className="display mt-1.5 text-xl text-ink sm:text-2xl">{stat.value}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE HORMOZI VALUE STACK & COMPARISON (BRANDS VS CREATORS) */}
      <HormoziOfferTabs />

      {/* 4. 12-STYLE CREATOR ANIMATION STUDIO + 2 FREE GUARANTEE (BLUE + GREEN + WHITE) */}
      <section id="animation-studio" className="grain scroll-mt-20 bg-ink-2 py-16 text-paper md:py-24">
        <div className="shell">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <span className="inline-block rounded-full bg-lime px-3.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-ink">
                In-House Creator Animation Studio
              </span>
              <h2 className="display mt-4 text-[clamp(1.9rem,4.4vw,3.3rem)] text-paper">
                12 animation styles for creators.{" "}
                <span className="serif-accent text-lime">
                  First 2 animations free.
                </span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/75 md:text-base">
                Send two voiceover timestamps or Shorts ideas. We animate both in
                your chosen style at zero cost so you see real YouTube Studio watch-time
                gains before paying a dollar.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink
                  href="/contact"
                  variant="lime"
                  className="w-full justify-center sm:w-auto"
                >
                  Claim My 2 Free Animations
                </ButtonLink>
                <span className="text-xs text-paper/60">
                  Zero card needed · Keep both files cleanly
                </span>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-ink p-2 shadow-2xl">
                <div className="relative aspect-video overflow-hidden rounded-2xl">
                  <Image
                    src="/images/animation-studio-showcase.jpg"
                    alt="Split visual showing 2D stickman cartoon sketches transforming into 3D cinematic YouTube animation with lime keyframes"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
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
        </div>
      </section>

      {/* 5. MULTI-GENRE REACH + 4-STEP EXECUTION (WHITE + DEEP BLUE) */}
      <section className="bg-white py-16 text-ink md:py-24">
        <div className="shell">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow text-slate">Multi-Brand &amp; Multi-Genre Execution</span>
            <h2 className="display mt-4 text-[clamp(1.9rem,4.2vw,3.1rem)] text-ink">
              Where we run campaigns &amp; how deals close cleanly.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
          <div className="mt-12 rounded-3xl bg-ink p-6 text-paper sm:p-8 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
              <div>
                <p className="eyebrow text-lime">4-Step Process</p>
                <h3 className="display mt-2 text-xl text-paper sm:text-2xl">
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
            <h2 className="display mt-4 text-[clamp(1.85rem,4vw,3rem)] text-ink">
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
                <h2 className="display mt-3 text-2xl text-ink sm:text-3xl">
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
      <section className="grain relative overflow-hidden bg-lime py-16 text-ink md:py-20">
        <div className="shell relative mx-auto max-w-4xl text-center">
          <p className="eyebrow text-ink/70">Zero Risk · 48h Response</p>
          <h2 className="display mt-4 text-[clamp(2rem,5.2vw,4.1rem)] text-ink">
            Brands get a vetted creator shortlist. Creators get 2 free animations.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink/80">
            Tell us whether you&apos;re launching a product or scaling a channel.
            Worked with AI Labs, Toasty Bros, and multi-genre creators across tech &amp; travel.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink
              href="/contact"
              variant="ink"
              className="w-full justify-center sm:w-auto"
            >
              Book My Shortlist or Free Animations
            </ButtonLink>
            <ButtonLink
              href="/services"
              variant="ghost"
              className="w-full justify-center sm:w-auto"
            >
              Explore All Services
            </ButtonLink>
          </div>
        </div>
      </section>
    </div>
  );
}
