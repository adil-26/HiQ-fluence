import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseSketchIcon,
  CalendarSketchIcon,
  Check,
  FolderSketchIcon,
  HandshakeSketchIcon,
  HourglassSketchIcon,
  LayersSketchIcon,
} from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { ElkProcessTabs } from "@/components/elk-process-tabs";
import { PortraitVideoCard } from "@/components/portrait-video-card";
import { faqs } from "@/lib/content";

const whatWeDoRows = [
  {
    code: "01",
    title: "Custom Brand-Deal Research",
    sub: "Research built around your product using 300+ audited US & UK creators.",
    icon: "match",
  },
  {
    code: "02",
    title: "Sponsor & Engagement Audits",
    sub: "Last 12 uploads & 12-month sponsor history checked—zero engagement bait.",
    icon: "rep",
  },
  {
    code: "03",
    title: "Campaigns & Direct Contacts",
    sub: "48h shortlist, verified emails & 50/50 payouts—CyberGhost × Toasty Bros & AI Labs.",
    icon: "media",
  },
  {
    code: "04",
    title: "Creator Animation Studio",
    sub: "Separate creator arm—12 formats timed to voiceover, first 2 cuts $0.",
    icon: "anim",
  },
] as const;

const trustedEntities = [
  "CYBERGHOST × TOASTY BROS (139K+ VIEWS)",
  "AI LABS SAAS COHORT",
  "300+ VETTED US & UK CREATORS",
  "PC BUILDS & HARDWARE",
  "DESK SETUPS & ERGONOMICS",
  "APPLE & PRODUCTIVITY",
  "TRAVEL TECH & EDC",
];

function ServiceSketchTile({ kind }: { kind: (typeof whatWeDoRows)[number]["icon"] }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
      <rect x="2" y="2" width="96" height="96" rx="18" fill="#f3f1ec" stroke="#0b0b0b" strokeWidth="2.2" />
      <path d="M25 2v96M50 2v96M75 2v96M2 50h96" stroke="#0b0b0b" strokeOpacity="0.06" strokeWidth="1" />
      {kind === "match" ? (
        <>
          <circle cx="26" cy="50" r="11" fill="#ffffff" stroke="#0b0b0b" strokeWidth="2.5" />
          <circle cx="74" cy="50" r="11" fill="#ffffff" stroke="#0b0b0b" strokeWidth="2.5" />
          <path d="M40 50 H60" stroke="#e3141c" strokeWidth="3.2" strokeLinecap="round" className="dash-flow" />
          <circle cx="50" cy="50" r="4.5" fill="#e3141c" />
        </>
      ) : kind === "rep" ? (
        <>
          <circle cx="50" cy="50" r="30" fill="none" stroke="#e3141c" strokeWidth="2.2" strokeDasharray="5 5" />
          <circle cx="50" cy="39" r="10.5" fill="#ffffff" stroke="#0b0b0b" strokeWidth="2.5" />
          <path d="M29 74 C29 56 71 56 71 74 Z" fill="#ffffff" stroke="#0b0b0b" strokeWidth="2.5" strokeLinejoin="round" />
        </>
      ) : kind === "media" ? (
        <>
          <rect x="20" y="25" width="60" height="44" rx="8" fill="#ffffff" stroke="#0b0b0b" strokeWidth="2.4" />
          <path d="M28 57 L42 42 L54 50 L72 33" fill="none" stroke="#e3141c" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="72" cy="33" r="4.5" fill="#e3141c" />
        </>
      ) : (
        <>
          <circle cx="50" cy="50" r="28" fill="#ffffff" stroke="#0b0b0b" strokeWidth="2.2" />
          <polygon points="42,35 68,50 42,65" fill="#e3141c" />
        </>
      )}
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      {/* 1. EDITORIAL POSTER HERO WITH DUAL-INK STUDIO SKETCH (CHARCOAL + RED PEN) */}
      <section className="grain border-b border-[#0b0b0b]/20 bg-[#f3f1ec] text-[#0b0b0b]">
        <div className="shell pb-10 pt-8 md:pb-14 md:pt-12">
          <div className="text-center">
            <h1 className="font-display text-[clamp(3.1rem,9.5vw,7.1rem)] font-normal uppercase leading-[0.88] tracking-[0.02em] text-[#0b0b0b]">
              INFLUENCER AGENCY
            </h1>
            <div className="mt-3 flex items-center justify-center gap-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[#0b0b0b]/80 sm:text-[0.8rem]">
              <span className="h-[1px] w-10 bg-[#0b0b0b]/45 sm:w-20" />
              <span>HIQFLUENCE · 300+ AUDITED US &amp; UK CREATORS</span>
              <span className="h-[1px] w-10 bg-[#0b0b0b]/45 sm:w-20" />
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-0">
            <div className="flex flex-col justify-between lg:col-span-7 lg:pr-8">
              <div>
                <h2 className="font-serif text-[clamp(1.95rem,4.3vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#0b0b0b]">
                  Sponsor research backed by 300+ creator audits,
                </h2>
                <p className="mt-1 font-serif text-[clamp(1.4rem,2.9vw,2.1rem)] font-bold leading-[1.15] text-[#e3141c]">
                  not just channel names.
                </p>
                <p className="mt-4 max-w-[42ch] text-[0.95rem] leading-relaxed text-[#555555]">
                  We don&apos;t just hand you influencer links. For your brand deal, we research
                  custom US &amp; UK creators and audit their last 12 non-Short uploads, past
                  12 months of sponsors, and real engagement—filtering out engagement bait
                  before you spend $1.
                </p>
              </div>

              <div className="relative mt-6 overflow-hidden">
                <Image
                  src="/images/hero-sketch.jpg"
                  alt="Charcoal and crimson red pen-and-ink studio sketch of an analog clock, cinema camera, and audio waveform"
                  width={1280}
                  height={720}
                  priority
                  className="h-auto w-full object-contain mix-blend-multiply"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between lg:col-span-5 lg:border-l lg:border-[#0b0b0b]/20 lg:pl-8">
              <div className="divide-y divide-[#0b0b0b]/20 border-t border-[#0b0b0b]/20 lg:mt-16">
                <Link
                  href="/brands"
                  className="group flex items-center gap-5 py-6 transition-colors hover:bg-white/45"
                >
                  <BriefcaseSketchIcon className="size-10 shrink-0 text-[#0b0b0b] transition-colors group-hover:text-[#e3141c]" />
                  <div>
                    <p className="text-[1.06rem] font-bold tracking-[-0.01em] text-[#0b0b0b] group-hover:text-[#e3141c]">
                      300+ Audited Creators (418 Verified)
                    </p>
                    <p className="mt-0.5 text-[0.84rem] text-[#555555] underline decoration-[#e3141c]/55 underline-offset-4">
                      Last 12 non-Short uploads &amp; engagement audited
                    </p>
                  </div>
                </Link>

                <Link
                  href="/services"
                  className="group flex items-center gap-5 py-6 transition-colors hover:bg-white/45"
                >
                  <FolderSketchIcon className="size-10 shrink-0 text-[#0b0b0b] transition-colors group-hover:text-[#e3141c]" />
                  <div>
                    <p className="text-[1.06rem] font-bold tracking-[-0.01em] text-[#0b0b0b] group-hover:text-[#e3141c]">
                      12-Mo Sponsor &amp; Engagement-Bait Check
                    </p>
                    <p className="mt-0.5 text-[0.84rem] text-[#555555]">
                      Past sponsors, renewals &amp; CyberGhost × Toasty Bros (139K+)
                    </p>
                  </div>
                </Link>

                <Link
                  href="/creator-animation"
                  className="group flex items-center gap-5 py-6 transition-colors hover:bg-white/45"
                >
                  <HandshakeSketchIcon className="size-10 shrink-0 text-[#0b0b0b] transition-colors group-hover:text-[#e3141c]" />
                  <div>
                    <p className="text-[1.06rem] font-bold tracking-[-0.01em] text-[#0b0b0b] group-hover:text-[#e3141c]">
                      Custom Brand-Deal Research &amp; Studio
                    </p>
                    <p className="mt-0.5 text-[0.84rem] text-[#555555]">
                      Shortlists matched to your product + 12 animation formats
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-6 grid items-center gap-4 border-t border-[#0b0b0b]/25 pt-5 lg:mt-0 lg:grid-cols-12 lg:gap-0">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.82rem] font-medium text-[#0b0b0b] lg:col-span-7 lg:pr-8">
              <span className="inline-flex items-center gap-2">
                <CalendarSketchIcon className="size-4 text-[#e3141c]" />
                <span>48h Shortlist</span>
              </span>
              <span aria-hidden="true" className="text-[#0b0b0b]/35">•</span>
              <span className="inline-flex items-center gap-2">
                <HourglassSketchIcon className="size-4 text-[#e3141c]" />
                <span>$0 Retainer</span>
              </span>
              <span aria-hidden="true" className="text-[#0b0b0b]/35">•</span>
              <span className="inline-flex items-center gap-2">
                <LayersSketchIcon className="size-4 text-[#e3141c]" />
                <span>2 Tracks (Brands &amp; Creators)</span>
              </span>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-[#0b0b0b]/20 lg:pl-8">
              <Link
                href="/#contact"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border-[1.5px] border-[#0b0b0b] bg-white px-7 py-3 text-[0.9rem] font-semibold text-[#0b0b0b] transition hover:border-[#e3141c] hover:bg-[#e3141c] hover:text-white"
              >
                <span>Claim your 48h shortlist</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED MARQUEE STRIP */}
      <section className="border-b border-[#0b0b0b]/15 bg-white py-5">
        <div className="shell flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <p className="inline-flex shrink-0 items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
            <span className="h-[1.5px] w-5 bg-[#e3141c]" />
            <span>Trusted across US &amp; UK niches</span>
          </p>
          <div className="elk-mask-x w-full overflow-hidden md:max-w-4xl" aria-hidden="true">
            <div className="marquee items-center py-1">
              {[...trustedEntities, ...trustedEntities].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="whitespace-nowrap px-6 font-display text-[1.05rem] tracking-[0.04em] text-[#0b0b0b]/70 transition hover:text-[#e3141c]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO + SKETCH SIDEBAR & VERIFIED VIDEO PROOF */}
      <section id="services" className="scroll-mt-20 border-b border-[#0b0b0b]/20 bg-white py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7 lg:border-r lg:border-[#0b0b0b]/15 lg:pr-10">
              <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
                <span className="h-[1.5px] w-6 bg-[#e3141c]" />
                <span>What We Do</span>
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
                Partnerships{" "}
                <span className="font-serif text-[0.78em] font-bold italic lowercase text-[#e3141c]">
                  that perform.
                </span>
              </h2>

              <div className="mt-8 divide-y divide-[#0b0b0b]/15 border-y border-[#0b0b0b]/15">
                {whatWeDoRows.map((row) => (
                  <div
                    key={row.code}
                    className="group grid grid-cols-[54px_1fr] items-center gap-4 py-5 sm:grid-cols-[64px_1fr] sm:gap-5"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-105">
                      <ServiceSketchTile kind={row.icon} />
                    </div>
                    <div>
                      <h3 className="font-display text-[clamp(1.25rem,2vw,1.65rem)] font-normal uppercase leading-[1.06] tracking-[0.02em] text-[#0b0b0b] transition-colors group-hover:text-[#e3141c]">
                        {row.title}
                      </h3>
                      <p className="mt-1 text-[0.86rem] leading-snug text-[#555555]">{row.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Matching Dual-Ink Vetting Sketch + Playable CyberGhost Proof */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#0b0b0b]/15 bg-[#f3f1ec] p-4">
                <Image
                  src="/images/services-sketch.jpg"
                  alt="Pen-and-ink sketch of magnifying glass inspecting creator analytics and shipping parcel with red ink arrows"
                  width={900}
                  height={900}
                  className="mx-auto h-auto max-h-[260px] w-auto object-contain mix-blend-multiply"
                />
                <p className="mt-2 border-t border-[#0b0b0b]/15 pt-2.5 text-center font-serif text-sm italic text-[#0b0b0b]/80">
                  “Past 12-mo sponsor audits, zero engagement bait &amp; tracked kits.”
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#0b0b0b]/18 bg-[#0b0b0b] p-3 text-white">
                <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-black">
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/27ww5XM10pM?rel=0&modestbranding=1"
                    title="CyberGhost VPN x Toasty Bros Integration"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between gap-2 px-2 py-1">
                  <div>
                    <p className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#e3141c]">
                      Verified Proof · CyberGhost × Toasty Bros
                    </p>
                    <p className="mt-0.5 text-xs text-white/90">
                      139,332 views (Dec 6, 2026) · AI Labs NDA cohort
                    </p>
                  </div>
                  <Link
                    href="/brands"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e3141c] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-white hover:text-[#0b0b0b]"
                  >
                    <span>All Proof</span>
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW WE WORK (Charcoal + Red Pen SVG Stages inside Hairline Cards) */}
      <section id="how-we-work" className="scroll-mt-20 border-b border-[#0b0b0b]/20 bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <ElkProcessTabs />
        </div>
      </section>

      {/* 5. HIQFLUENCE IN NUMBERS + CREATOR DRAFTING SKETCH BANNER */}
      <section aria-label="HiQfluence in numbers" className="border-b border-[#0b0b0b]/20 bg-white py-16 text-center text-[#0b0b0b] md:py-22">
        <div className="shell">
          <p className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
            <span className="h-[1.5px] w-7 bg-[#e3141c]" />
            <span>HiQfluence In Numbers</span>
            <span className="h-[1.5px] w-7 bg-[#e3141c]" />
          </p>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 divide-y divide-[#0b0b0b]/15 border-y border-[#0b0b0b]/15 py-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-6 py-4">
              <div className="font-display text-[clamp(3.4rem,8.5vw,7.4rem)] leading-none text-[#0b0b0b]">
                300<span className="text-[#e3141c]">+</span>
              </div>
              <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                Creators In Roster
              </p>
            </div>

            <div className="px-6 py-4">
              <div className="font-display text-[clamp(3.4rem,8.5vw,7.4rem)] leading-none text-[#0b0b0b]">
                139K<span className="text-[#e3141c]">+</span>
              </div>
              <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                CyberGhost × Toasty Bros Views
              </p>
            </div>

            <div className="px-6 py-4">
              <div className="font-display text-[clamp(3.4rem,8.5vw,7.4rem)] leading-none text-[#0b0b0b]">
                48<span className="text-[#e3141c]">H</span>
              </div>
              <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                Vetted US &amp; UK Shortlist
              </p>
            </div>
          </div>

          {/* Separate Creator Animation Banner Strip With Red Pen Drafting Sketch + 9:16 Portrait Video */}
          <div className="mt-12 grid items-center gap-8 rounded-2xl border border-[#0b0b0b]/18 bg-[#f3f1ec] p-6 text-left lg:grid-cols-12 lg:p-8">
            <div className="lg:col-span-4">
              <Image
                src="/images/animation-sketch.jpg"
                alt="Dual-ink pen sketch of storyboard frames, clapperboard, and red Bezier animation curves"
                width={900}
                height={700}
                className="mx-auto h-auto max-h-[300px] w-full object-contain mix-blend-multiply"
              />
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[#0b0b0b]/18 lg:pl-8">
              <p className="inline-flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
                <span className="h-[1.5px] w-5 bg-[#e3141c]" />
                <span>Separate Division · For YouTubers</span>
              </p>
              <h3 className="mt-2 font-display text-[clamp(1.8rem,3.4vw,2.75rem)] uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
                12 Animation Formats ·{" "}
                <span className="font-serif text-[0.82em] font-bold italic lowercase text-[#e3141c]">
                  first 2 cuts $0.
                </span>
              </h3>
              <p className="mt-3 max-w-[42ch] text-[0.92rem] leading-relaxed text-[#555555]">
                Separate from brand sponsorships, our studio crafts custom 2D, 3D, Motion Graphics,
                and Frame-by-Frame scenes timed to your voiceover—plus 9:16 portrait cuts ready for
                Shorts and Reels. Test two cuts free on your next upload.
              </p>
              <Link
                href="/creator-animation"
                className="mt-6 inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0b0b0b] bg-white px-7 py-3 text-sm font-semibold text-[#0b0b0b] transition hover:border-[#e3141c] hover:bg-[#e3141c] hover:text-white"
              >
                <span>Explore Creator Animation Studio</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="lg:col-span-3">
              <PortraitVideoCard
                eyebrow="Studio Portrait Cut"
                caption="HiQfluence 9:16 portrait reel · Sound optional"
                surface="light"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQs WITH EDITORIAL INK COMPASS & BRIDGE SKETCH */}
      <section id="faq" className="scroll-mt-20 border-b border-[#0b0b0b]/20 bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-22">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
              <span className="h-[1.5px] w-6 bg-[#e3141c]" />
              <span>FAQs</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.5rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
              Straight answers{" "}
              <span className="font-serif text-[0.82em] font-bold italic lowercase text-[#e3141c]">
                before we talk.
              </span>
            </h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-[#0b0b0b]/15 bg-white/45 p-4">
              <Image
                src="/images/bridge-sketch.jpg"
                alt="Architectural pen-and-ink sketch of twin columns, fountain pen, and crimson trajectory arc"
                width={900}
                height={700}
                className="mx-auto h-auto max-h-[280px] w-auto object-contain mix-blend-multiply"
              />
            </div>
          </div>

          <div className="divide-y divide-[#0b0b0b]/15 border-y border-[#0b0b0b]/15 bg-white px-6 lg:col-span-7">
            {faqs.map((item) => (
              <details key={item.q} className="faq py-5">
                <summary className="flex items-center justify-between gap-4 font-display text-[1.16rem] uppercase tracking-[0.015em] text-[#0b0b0b] hover:text-[#e3141c]">
                  <span>{item.q}</span>
                  <span className="faq-plus flex size-7 shrink-0 items-center justify-center rounded-full border border-[#0b0b0b]/20 text-lg leading-none text-[#e3141c] transition-transform duration-200">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-[#555555]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT INTAKE */}
      <section id="contact" className="scroll-mt-20 bg-white py-16 text-[#0b0b0b] md:py-22">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
              <span className="h-[1.5px] w-6 bg-[#e3141c]" />
              <span>Let’s Talk</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
              Start your{" "}
              <span className="font-serif text-[0.82em] font-bold italic lowercase text-[#e3141c]">
                campaign.
              </span>
            </h2>
            <p className="mt-4 max-w-[34ch] text-[0.94rem] leading-relaxed text-[#555555]">
              Tell us what you’re launching—or request 2 free animation cuts for your YouTube
              channel. Managed end-to-end by one dedicated partnerships desk.
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-[#0b0b0b]/15 pt-5 text-[0.86rem] text-[#0b0b0b]">
              {[
                "300+ vetted creators across US & UK markets (418 unique leads audited)",
                "Last 12 non-Short uploads checked + 12-mo sponsor proof",
                "50% booking & kit shipment / 50% live upload",
                "Creator Animation Studio: 12 formats · first 2 cuts $0",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-[#e3141c]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-[0.88rem] text-[#555555]">
              Direct email:{" "}
              <a
                href="mailto:hello@hiqfluence.com"
                className="font-semibold text-[#e3141c] underline underline-offset-4 hover:text-[#0b0b0b]"
              >
                hello@hiqfluence.com
              </a>
            </p>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
