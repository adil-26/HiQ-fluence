import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import {
  IPhoneLaunchFilmPlayer,
  ScalableHeroDashboard,
} from "@/components/scalable-ui";

export const metadata: Metadata = {
  title: "HiQfluence — YouTube Sponsorships for US & UK Brands",
  description:
    "YouTube sponsorships that actually bring you buyers. We hand-vet US & UK creators on real recent views—proven with Toasty Bros and AI Labs.",
};

const threeSteps = [
  {
    index: "01",
    title: "Hand-Vetted Shortlist (48h)",
    body: "Real median views + past 12-month sponsor check.",
  },
  {
    index: "02",
    title: "Outreach & Sample Shipping",
    body: "Short human pitches, rate negotiation, and kit tracking.",
  },
  {
    index: "03",
    title: "QA & Honest Reporting",
    body: "1-page briefs, rough-cut approval, UTM links & 7/30-day numbers.",
  },
];

const sixProofTiles = [
  {
    tag: "PC Hardware & Builds",
    title: "Toasty Bros",
    body: "Hardware integrations that hold buyer attention.",
  },
  {
    tag: "AI & Software",
    title: "AI Labs",
    body: "Screen-led creator walkthroughs driving real product signups.",
  },
  {
    tag: "Multi-Genre US & UK Reach",
    title: "Tech, Travel & SaaS",
    body: "Consumer tech, travel gear, desk setups, and SaaS.",
  },
  {
    tag: "Low-Risk Entry",
    title: "3–5 Creator Sprint",
    body: "Validate conversions small before scaling quarterly spend.",
  },
  {
    tag: "Two-Sided Advantage",
    title: "Animation Builds Trust",
    body: "Because we also help creators grow via animation, channels answer our inbox faster.",
  },
  {
    tag: "Direct Founder Desk",
    title: "Adil Imteyaz & Areeb Faridy",
    body: "Led personally by Adil Imteyaz & Areeb Faridy—never passed to junior interns.",
  },
];

export default function HomePage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-slate-100">
      {/* SECTION 1 — Above the Fold (3-Second Answer + Proof Window) */}
      <section className="relative overflow-hidden pb-16 pt-10 md:pb-24 md:pt-14">
        <div className="shell relative z-10 flex flex-col items-center text-center">
          <Reveal>
            <div className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-200">
              <span className="size-2 rounded-full bg-emerald-400" />
              Proven with Toasty Bros & AI Labs · US & UK Brands
            </div>

            <h1 className="display mx-auto mt-6 max-w-[18ch] text-[clamp(2.2rem,5vw,4.1rem)] leading-[1.04] tracking-[-0.03em] text-slate-50">
              YouTube sponsorships that actually{" "}
              <span className="serif-accent font-normal text-slate-100">
                bring you buyers.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[52ch] text-base leading-relaxed text-slate-300">
              Subscriber counts lie. We hand-vet US & UK creators on real recent views,
              write two-line pitches they reply to, and manage the entire deal—brief
              to live video.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.45),inset_0_1px_0_rgba(255,255,255,0.25)] transition hover:bg-[#3b82f6]"
              >
                Get Your 48h Shortlist
              </Link>
              <Link
                href="/creator-animation"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2.5 text-sm font-medium text-slate-100 transition hover:border-blue-400/50"
              >
                For YouTubers: Claim 2 Free Animations
                <ArrowRight className="size-4" />
              </Link>
            </div>

            <p className="mt-3 text-xs text-slate-300">
              Start with a 3–5 creator sprint. Zero retainers. First shortlist in 48
              hours.
            </p>

            {/* Proof Strip */}
            <div className="edge-fade-mask mx-auto mt-8 flex max-w-2xl items-center justify-center gap-7 overflow-hidden whitespace-nowrap px-6 text-xs font-semibold tracking-[0.06em] text-slate-300 sm:text-sm">
              <span>Consumer Tech</span>
              <span>·</span>
              <span className="text-slate-50">Toasty Bros</span>
              <span>·</span>
              <span className="text-slate-50">AI Labs</span>
              <span>·</span>
              <span>Travel Gear</span>
              <span>·</span>
              <span>SaaS</span>
            </div>
          </Reveal>

          <ScalableHeroDashboard mode="brand" />
        </div>
      </section>

      {/* SECTION 2 — Why Us, How It Works & Launch Video Showcase */}
      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-300">
                Why Us & How It Works
              </p>
              <h2 className="display mt-3 text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] text-slate-50">
                Built by people who close creator deals{" "}
                <span className="serif-accent font-normal text-slate-200">
                  every single day.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
            {/* Real Launch Film inside Realistic iPhone Pro Frame */}
            <Reveal delay={40} className="lg:col-span-4">
              <IPhoneLaunchFilmPlayer caption="How HiQfluence finds buyers & launches in 48h" />
            </Reveal>

            {/* Clean 2-Card Stack matching CEO Draft */}
            <div className="space-y-5 lg:col-span-8">
              <Reveal delay={80}>
                <div className="telemetry-card rounded-2xl p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-blue-300">
                    Why Brands Trust HiQfluence
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-50">
                    No vanity metrics. No robotic scripts.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    Most agencies hand you a spreadsheet sorted by subscriber count and
                    force creators to read stiff corporate paragraphs viewers skip. We
                    pick consistent channels buyers trust, ship test units early, and
                    keep integrations natural.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="telemetry-card rounded-2xl p-6 sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-300">
                    From Brief to Live Video (3 Clear Steps)
                  </p>
                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    {threeSteps.map((step) => (
                      <div key={step.index} className="telemetry-subcard rounded-xl p-4">
                        <span className="font-mono text-xs font-semibold text-emerald-300">
                          {step.index}
                        </span>
                        <h4 className="mt-2 text-sm font-semibold text-slate-50">
                          {step.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {step.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Social Proof, About Us & Final CTA */}
      <section className="border-t border-white/[0.08] py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sixProofTiles.map((item, i) => (
              <Reveal key={item.title} delay={i * 40}>
                <div className="telemetry-card flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                  <div>
                    <span className="text-xs font-medium text-blue-300">
                      {item.tag}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-slate-50">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <div className="telemetry-panel mt-10 grid items-center gap-8 rounded-2xl p-7 md:grid-cols-12 md:p-10">
              <div className="md:col-span-6">
                <h2 className="display text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.06] text-slate-50">
                  Need vetted creators{" "}
                  <span className="serif-accent font-normal text-slate-200">
                    for this month’s launch?
                  </span>
                </h2>
                <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-slate-300">
                  Send your product link and target budget—get a vetted US & UK
                  shortlist inside 48 hours.
                </p>
                <div className="mt-6">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] transition hover:bg-[#3b82f6]"
                  >
                    Get Your 48h Shortlist
                  </Link>
                </div>
              </div>

              <div className="md:col-span-6">
                <div className="telemetry-card rounded-2xl p-5">
                  <p className="text-xs font-medium text-slate-300">
                    Switch Between Our Two Services
                  </p>
                  <div className="mt-3 space-y-2.5">
                    <Link
                      href="/contact"
                      className="telemetry-subcard flex items-center justify-between rounded-xl px-4 py-3 transition hover:border-blue-400/50"
                    >
                      <span className="text-sm font-semibold text-slate-50">
                        01 Influencer Marketing · 48h Shortlists
                      </span>
                      <span className="text-xs font-medium text-emerald-300">
                        For Brands
                      </span>
                    </Link>

                    <Link
                      href="/creator-animation"
                      className="telemetry-subcard flex items-center justify-between rounded-xl px-4 py-3 transition hover:border-blue-400/50"
                    >
                      <span className="text-sm font-semibold text-slate-50">
                        02 Creator Animation · First 2 Free
                      </span>
                      <ArrowRight className="size-4 text-emerald-300" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
