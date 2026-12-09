import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Check, ArrowUpRight } from "@/components/icons";
import { services } from "@/lib/content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Creator discovery and vetting, campaign strategy, creator partnerships, campaign management and performance reporting for brands working with YouTube and social media creators.",
};

const engagementModels = [
  {
    title: "Project",
    body: "A single campaign, from discovery through report. Best for a launch, a test or a team that needs an extra pair of hands for one push.",
    fit: "4–8 weeks",
  },
  {
    title: "Retainer",
    body: "A steady drumbeat of creator partnerships across a quarter. We plan, run and report, and you get a recurring channel instead of a one-off spike.",
    fit: "3–12 months",
  },
  {
    title: "Advisory",
    body: "You run the campaign; we build the shortlist, vet the creators and sit in the review calls. Useful when you have a team but not a specialist.",
    fit: "Per engagement",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services / 01–05"
        title={
          <>
            From the right creator to the{" "}
            <span className="serif-accent text-lime">final report.</span>
          </>
        }
        intro="Use all five together, or bring us in where your team needs support. The scope changes; the standard does not."
        aside={
          <nav
            aria-label="Services on this page"
            className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs"
          >
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              On this page
            </p>
            <ul className="mt-3 space-y-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`#${service.slug}`}
                    className="flex items-center gap-3 rounded-md px-2 py-2 text-[0.82rem] text-paper/65 transition-colors hover:bg-white/5 hover:text-paper"
                  >
                    <span className="font-mono text-[0.6rem] text-lime/80">
                      {service.index}
                    </span>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <section className="py-16 md:py-24">
        <div className="shell">
          <div className="space-y-16 md:space-y-24">
            {services.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="scroll-mt-28 border-t border-ink/15 pt-10 md:pt-12"
              >
                <div className="grid gap-8 md:grid-cols-12 md:gap-10">
                  <div className="md:col-span-4">
                    <Reveal>
                      <div className="md:sticky md:top-28">
                        <span className="font-mono text-[0.7rem] tracking-[0.16em] text-slate/60">
                          {service.index} / 05
                        </span>
                        <h2 className="display mt-4 max-w-[16ch] text-[clamp(1.9rem,3.6vw,2.8rem)]">
                          {service.title}
                        </h2>
                        <p className="mt-4 max-w-[34ch] text-[0.95rem] leading-relaxed text-slate">
                          {service.short}
                        </p>
                      </div>
                    </Reveal>
                  </div>

                  <div className="md:col-span-7 md:col-start-6">
                    <Reveal delay={60}>
                      <p className="max-w-[54ch] text-[1.02rem] leading-relaxed text-ink/80">
                        {service.description}
                      </p>

                      <div className="mt-8 rounded-xl border border-ink/15 bg-paper-2/50 p-6">
                        <p className="eyebrow text-slate">Includes</p>
                        <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                          {service.includes.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-[0.88rem] leading-snug text-ink/75"
                            >
                              <Check className="mt-0.5 size-3.5 shrink-0 text-ink" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-7 border-l-2 border-lime pl-5">
                        <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-slate/60">
                          Why it matters
                        </p>
                        <p className="mt-2 max-w-[46ch] font-serif text-[1.25rem] italic leading-snug text-ink/90">
                          {service.why}
                        </p>
                      </div>

                      <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/12 px-3 py-1.5 text-[0.68rem] text-slate">
                        <span className="size-1.5 rounded-full bg-signal" />
                        {service.signal}
                      </p>
                    </Reveal>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="bg-paper-2 py-20 md:py-24">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-slate">Ways to work together</p>
            <h2 className="display mt-5 max-w-[16ch] text-[clamp(2rem,4.6vw,3.4rem)]">
              Three shapes. Same{" "}
              <span className="serif-accent text-slate">standard.</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {engagementModels.map((model, i) => (
              <Reveal key={model.title} delay={i * 80}>
                <div className="flex h-full flex-col rounded-xl border border-ink/15 bg-paper p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[1.4rem] font-semibold tracking-[-0.03em]">
                      {model.title}
                    </h3>
                    <span className="rounded-full border border-ink/15 px-2.5 py-1 text-[0.6rem] uppercase tracking-[0.1em] text-slate">
                      {model.fit}
                    </span>
                  </div>
                  <p className="mt-4 text-[0.9rem] leading-relaxed text-slate">
                    {model.body}
                  </p>
                  <Link
                    href="/contact"
                    className="link-mark mt-auto pt-6 text-[0.8rem] font-medium"
                  >
                    Talk it through
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Not sure which service you need?{" "}
            <span className="serif-accent">Start here.</span>
          </>
        }
        text="Send us the brief, the budget range and the deadline. We’ll tell you what we would do first — even if it is less than you asked for."
      />
    </>
  );
}
