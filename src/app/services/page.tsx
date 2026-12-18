import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Check } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { animationStyles, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services & Creator Animation Studio",
  description:
    "Creator vetting, outreach, campaign execution, and reporting for brands — plus 12 animation styles for creators (first 2 free).",
};

const engagementModels = [
  {
    title: "Sprint Test",
    body: "Focused 3–5 creator launch across YouTube mixing anchor channels and 50K–100K specialists.",
    fit: "4–6 weeks",
  },
  {
    title: "Quarterly Pipeline",
    body: "Consistent monthly integrations across PC tech, travel, or SaaS with shipping and tracking handled.",
    fit: "3–12 months",
  },
  {
    title: "Creator Animation (2 Free)",
    body: "Pick any of our 12 animation formats for retention or logo reveals. First 2 cuts free.",
    fit: "First 2 Free",
  },
];

export default function ServicesPage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-paper">
      <PageHero
        eyebrow="SERVICES / BRANDS & CREATORS"
        title={
          <>
            Real buyer channels.{" "}
            <span className="serif-accent font-normal text-[#6ee7b7]">
              Plus 12 animation styles.
            </span>
          </>
        }
        intro="Brands get median-vetted shortlists in 48 hours. Creators get recurring sponsorships and AI + After Effects animation—first 2 free."
        aside={
          <nav
            aria-label="Services on this page"
            className="telemetry-card w-full rounded-xl p-5 md:max-w-xs"
          >
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#6ee7b7]">
              ON THIS PAGE
            </p>
            <ul className="mt-3 space-y-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`#${service.slug}`}
                    className="flex items-center gap-3 rounded-md px-2 py-1.5 text-[0.82rem] text-paper/70 transition hover:bg-white/[0.05] hover:text-paper"
                  >
                    <span className="font-mono text-[0.62rem] text-[#6ee7b7]">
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

      <section className="py-16 md:py-22">
        <div className="shell space-y-10">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="telemetry-panel scroll-mt-28 rounded-2xl p-6 md:p-8"
            >
              <div className="grid gap-8 md:grid-cols-12">
                <div className="md:col-span-4">
                  <Reveal>
                    <span className="font-mono text-xs text-[#6ee7b7]">
                      {service.index} / 05
                    </span>
                    <h2 className="display mt-3 text-[clamp(1.65rem,3vw,2.25rem)] text-paper">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-paper/60">
                      {service.short}
                    </p>
                  </Reveal>
                </div>

                <div className="md:col-span-8">
                  <Reveal delay={50}>
                    <p className="text-[0.98rem] leading-relaxed text-paper/75">
                      {service.description}
                    </p>

                    <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="telemetry-subcard flex items-start gap-2.5 rounded-lg p-3 text-xs text-paper/80"
                        >
                          <Check className="mt-0.5 size-3.5 shrink-0 text-[#6ee7b7]" />
                          {item}
                        </li>
                      ))}
                    </ul>

                    {service.slug === "creator-animation" ? (
                      <div className="telemetry-card mt-5 rounded-xl p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-[#6ee7b7]">
                            ALL 12 ANIMATION FORMATS
                          </p>
                          <span className="rounded bg-[#6ee7b7] px-2.5 py-0.5 font-mono text-[0.62rem] font-bold text-[#050a08]">
                            FIRST 2 FREE
                          </span>
                        </div>
                        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                          {animationStyles.map((st) => (
                            <div
                              key={st.name}
                              className="telemetry-subcard rounded-lg px-3 py-2 text-xs text-paper/85"
                            >
                              {st.index}. {st.name}
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <p className="mt-5 border-l-2 border-[#6ee7b7] pl-4 font-serif text-base italic text-paper/80">
                      {service.why}
                    </p>
                  </Reveal>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/[0.08] py-16 md:py-22">
        <div className="shell">
          <Reveal>
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
              ENGAGEMENT MODELS
            </p>
            <h2 className="display mt-3 text-[clamp(1.85rem,3.8vw,2.9rem)] text-paper">
              Three ways to work together.
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {engagementModels.map((model, i) => (
              <Reveal key={model.title} delay={i * 70}>
                <div className="telemetry-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-lg font-semibold text-paper">
                        {model.title}
                      </h3>
                      <span className="telemetry-subcard rounded-full px-2.5 py-0.5 font-mono text-[0.62rem] text-[#6ee7b7]">
                        {model.fit}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-paper/60">
                      {model.body}
                    </p>
                  </div>
                  <div className="mt-5 border-t border-white/[0.08] pt-4">
                    <Link
                      href={model.title.includes("Animation") ? "/creator-animation" : "/"}
                      className="font-mono text-xs font-semibold text-[#6ee7b7] hover:underline"
                    >
                      {model.title.includes("Animation")
                        ? "OPEN ANIMATION STUDIO >"
                        : "OPEN INFLUENCER MARKETING >"}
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
            <span className="serif-accent font-normal text-[#6ee7b7]">
              2 free animations?
            </span>
          </>
        }
      />
    </div>
  );
}
