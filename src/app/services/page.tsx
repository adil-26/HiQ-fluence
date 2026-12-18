import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { CtaBand } from "@/components/cta-band";
import { Check } from "@/components/icons";
import { animationStyles, services } from "@/lib/content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services & Creator Animation Studio",
  description:
    "Creator vetting, outreach, campaign execution, reporting for brands — plus 12 animation styles for creators (first 2 animations free).",
};

const engagementModels = [
  {
    title: "Sprint Test",
    body: "A focused 3-to-5 creator launch across YouTube (mixing anchor builders and 50K–100K specialists). Proof before heavy spend.",
    fit: "4–6 weeks",
  },
  {
    title: "Quarterly Pipeline",
    body: "Consistent monthly integrations across PC tech, travel, or software channels with tracking links, shipping, and reporting handled.",
    fit: "3–12 months",
  },
  {
    title: "Creator Animation (2 Free)",
    body: "Pick any of our 12 animation styles for YouTube retention or Shorts. Your first 2 animations are produced free with zero commitment.",
    fit: "First 2 Free",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services / Brands & Creators"
        title={
          <>
            Real buyer channels.{" "}
            <span className="serif-accent text-lime">Plus 12 animation styles.</span>
          </>
        }
        intro="Brands get hand-vetted creator shortlists in 48 hours and full campaign execution. Creators get recurring sponsorships plus custom animation — starting with your first two animations free."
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

                      {service.slug === "creator-animation" ? (
                        <div className="mt-6 rounded-xl border border-ink/15 bg-paper p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="eyebrow text-ink">
                              All 12 Animation Styles We Produce
                            </p>
                            <span className="rounded-full bg-lime px-3 py-1 text-[0.7rem] font-semibold text-ink">
                              First 2 Animations Free
                            </span>
                          </div>
                          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                            {animationStyles.map((st) => (
                              <div
                                key={st.name}
                                className="rounded-lg border border-ink/10 bg-paper-2/40 px-3 py-2.5"
                              >
                                <p className="text-xs font-semibold text-ink">
                                  {st.index}. {st.name}
                                </p>
                                <p className="mt-1 text-[0.72rem] leading-snug text-slate">
                                  {st.bestFor}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}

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
              Three options. Zero{" "}
              <span className="serif-accent text-slate">filler.</span>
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
                  <div className="mt-5 pt-4 border-t border-ink/10">
                    <Link
                      href={model.title.includes("Animation") ? "/creator-animation" : "/"}
                      className="text-xs font-semibold text-ink underline-offset-4 hover:underline"
                    >
                      {model.title.includes("Animation")
                        ? "Open Creator Animation Page →"
                        : "Open Influencer Marketing Page →"}
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Need creators or your{" "}
            <span className="serif-accent">2 free animations?</span>
          </>
        }
        text="Drop two lines about your brand campaign or YouTube channel. We answer personally within 48 hours."
      />
    </>
  );
}
