import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { CreatorCollage } from "@/components/creator-collage";
import { Marquee } from "@/components/marquee";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
import { ArticleCard } from "@/components/article-card";
import { ArrowUpRight, Check } from "@/components/icons";
import {
  articles,
  industries,
  platforms,
  principles,
  services,
  steps,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden bg-ink text-paper">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-1/3 size-[34rem] rounded-full border border-white/5"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 size-[22rem] rounded-full border border-white/5"
        />

        <div className="shell relative grid gap-14 pb-20 pt-14 md:grid-cols-12 md:gap-10 md:pb-28 md:pt-24 lg:items-center">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow text-lime">
                Influencer marketing agency
                <span className="ml-3 hidden rounded-full border border-white/15 px-2.5 py-1 text-[0.58rem] tracking-[0.14em] text-paper/50 sm:inline">
                  Independent
                </span>
              </p>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="display mt-7 text-[clamp(3.1rem,8.2vw,6.6rem)] text-paper">
                Influencer
                <br />
                marketing for{" "}
                <span className="serif-accent relative inline-block text-lime">
                  brands.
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
              <p className="mt-8 max-w-[38rem] text-[1.05rem] leading-relaxed text-paper/65 md:text-[1.15rem]">
                We find the YouTube and social creators your customers already
                trust — then run the partnership from the first email to the
                final report. Vetted by hand, not by subscriber count.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="/contact" variant="lime">
                  Discuss a campaign
                </ButtonLink>
                <ButtonLink href="/services" variant="outline">
                  Explore our services
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[0.76rem] text-paper/55">
                {[
                  "Hand-vetted shortlists",
                  "Priced on median views",
                  "One accountable team",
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
              <p className="mt-10 text-center text-[0.6rem] uppercase tracking-[0.18em] text-paper/30 md:text-right">
                Illustrative cards. Real vetting.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "Audience before reach",
          "Median views, not vanity averages",
          "No filler roster",
          "Disclosure checked",
          "One accountable team",
          "Replies within two working days",
        ]}
      />

      {/* What we do */}
      <section className="py-20 md:py-28">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <SectionHeading
                index="01"
                label="What we do"
                title={
                  <>
                    Your customers already follow someone.{" "}
                    <span className="serif-accent text-slate">We find who.</span>
                  </>
                }
              />
            </Reveal>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={80}>
              <p className="text-[1.05rem] leading-relaxed text-slate md:text-[1.15rem]">
                HiQfluence matches brands with the YouTube and social media
                creators their customers trust, then runs the partnership from
                first contact to final report. We are not a directory and we are
                not a marketplace. We are the small team that does the reading,
                the checking and the chasing.
              </p>

              <div className="mt-8">
                <p className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-slate/60">
                  Where we find them
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {platforms.map((platform) => (
                    <li
                      key={platform}
                      className="rounded-full border border-ink/15 bg-paper-2/50 px-3.5 py-1.5 text-[0.78rem] text-ink/80"
                    >
                      {platform}
                    </li>
                  ))}
                </ul>
              </div>

              <figure className="mt-10 border-l-2 border-lime pl-5">
                <blockquote className="font-serif text-[1.35rem] italic leading-snug text-ink/90 md:text-[1.5rem]">
                  “The hard part isn’t finding creators. It’s finding the ones
                  whose audience can actually buy.”
                </blockquote>
                <figcaption className="mt-3 text-[0.65rem] uppercase tracking-[0.14em] text-slate/70">
                  The thing we say in every kickoff
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="grain relative overflow-hidden bg-ink-2 py-20 text-paper md:py-28">
        <div className="shell">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <Reveal>
                <SectionHeading
                  index="02"
                  label="Industries we serve"
                  tone="dark"
                  title={
                    <>
                      Built for products people{" "}
                      <span className="serif-accent text-lime">research</span>{" "}
                      before they buy.
                    </>
                  }
                />
              </Reveal>
            </div>
            <div className="md:col-span-4 md:col-start-9">
              <Reveal delay={80}>
                <p className="text-[0.95rem] leading-relaxed text-paper/55">
                  If your buyer reads reviews, compares specs and asks a
                  colleague before they book a demo, this is the right room.
                </p>
              </Reveal>
            </div>
          </div>

          <ul className="mt-14 border-t border-white/10">
            {industries.map((industry, i) => (
              <Reveal as="li" key={industry.index} delay={i * 70}>
                <div className="group grid grid-cols-12 items-start gap-4 border-b border-white/10 py-8 transition-colors duration-300 hover:bg-white/[0.025] md:gap-8 md:py-10">
                  <span className="col-span-2 font-mono text-[0.7rem] tracking-[0.14em] text-paper/30 md:col-span-1">
                    {industry.index}
                  </span>
                  <h3 className="col-span-10 font-display text-[1.6rem] font-semibold tracking-[-0.03em] transition-colors duration-300 group-hover:text-lime md:col-span-4 md:text-[2rem]">
                    {industry.title}
                  </h3>
                  <p className="col-span-10 col-start-3 max-w-[42ch] text-[0.95rem] leading-relaxed text-paper/60 md:col-span-5 md:col-start-6">
                    {industry.body}
                  </p>
                  <span className="col-span-10 col-start-3 mt-1 font-serif text-[0.9rem] italic text-paper/35 md:col-span-2 md:col-start-11 md:mt-0 md:text-right">
                    {industry.note}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 md:py-28">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <div className="md:sticky md:top-28">
                <SectionHeading
                  index="03"
                  label="Our services"
                  title="Five services. One accountable team."
                  intro="Use all five together, or bring us in where your team needs support. Nobody hands you off to a junior after the pitch."
                />
                <Link
                  href="/services"
                  className="link-mark mt-8 inline-flex text-[0.85rem] font-medium text-ink"
                >
                  See what each includes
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

      {/* Approach */}
      <section id="approach" className="bg-paper-2 py-20 md:py-28">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <div className="md:sticky md:top-28">
                <SectionHeading
                  index="04"
                  label="Our approach"
                  title="Four steps. No guesswork."
                />
                <p className="mt-6 max-w-[30ch] font-serif text-[1.2rem] italic leading-snug text-ink/70">
                  We don’t skip step two. It’s the one that saves budgets.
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

      {/* A note */}
      <section className="py-20 md:py-28">
        <div className="shell">
          <Reveal>
            <div className="grain relative overflow-hidden rounded-2xl bg-ink p-8 text-paper md:p-14 lg:p-16">
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 size-64 rounded-full border border-white/5"
              />
              <p className="eyebrow text-lime">A note from us</p>
              <blockquote className="mt-6 max-w-[52rem] font-serif text-[clamp(1.6rem,3.8vw,2.9rem)] italic leading-[1.16] text-paper">
                “We’d rather tell you what we won’t do. We won’t pad a list with
                channels nobody watches. We won’t quote an average propped up by
                one viral video. And we won’t take a fee for a creator we
                haven’t vetted.”
              </blockquote>
              <p className="mt-7 text-[0.8rem] uppercase tracking-[0.14em] text-paper/40">
                — The HiQfluence team
              </p>

              <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
                {principles.slice(0, 3).map((principle) => (
                  <div key={principle.title}>
                    <h3 className="flex items-center gap-2 text-[0.82rem] font-medium text-paper">
                      <Check className="size-3.5 text-lime" />
                      {principle.title}
                    </h3>
                    <p className="mt-2 max-w-[34ch] text-[0.82rem] leading-relaxed text-paper/50">
                      {principle.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Insights */}
      <section className="pb-20 md:pb-28">
        <div className="shell">
          <div className="flex flex-col justify-between gap-6 border-b border-ink/15 pb-8 md:flex-row md:items-end">
            <Reveal>
              <SectionHeading
                index="05"
                label="Insights"
                title={
                  <>
                    What actually works with{" "}
                    <span className="serif-accent text-slate">creators.</span>
                  </>
                }
              />
            </Reveal>
            <Reveal delay={80}>
              <ButtonLink href="/insights" variant="ghost" className="shrink-0">
                Read all insights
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

      {/* CTA */}
      <section className="grain relative overflow-hidden bg-lime py-20 text-ink md:py-28">
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 hidden w-1/3 border-l border-ink/10 bg-[repeating-linear-gradient(135deg,transparent,transparent_12px,rgba(10,15,36,0.05)_12px,rgba(10,15,36,0.05)_13px)] md:block"
        />
        <div className="shell relative grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Reveal>
              <p className="eyebrow text-ink/60">Next step</p>
              <h2 className="display mt-5 max-w-[17ch] text-[clamp(2.4rem,6vw,4.8rem)]">
                Your next campaign starts with the right creator.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-4">
            <Reveal delay={80}>
              <p className="max-w-[34ch] text-[0.98rem] leading-relaxed text-ink/70">
                Tell us what you’re launching and who needs to hear about it.
                We’ll suggest where to start — no deck required.
              </p>
              <ButtonLink
                href="/contact"
                variant="ink"
                className="mt-6"
              >
                Start a conversation
              </ButtonLink>
              <p className="mt-3 text-[0.72rem] text-ink/50">
                We reply within two working days.
              </p>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
