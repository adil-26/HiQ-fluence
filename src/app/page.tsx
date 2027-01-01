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
import { faqs } from "@/lib/content";

const whatWeDoRows = [
  {
    code: "01",
    title: "Matching Brands & Creators",
    sub: "Curated US & UK YouTubers for your product—last 12 uploads audited.",
    icon: "match",
  },
  {
    code: "02",
    title: "Outreach, Kits & Payments",
    sub: "Pitches, rate negotiation, kit shipping, and 50/50 payment milestones.",
    icon: "rep",
  },
  {
    code: "03",
    title: "Campaigns That Convert",
    sub: "Proven with CyberGhost × Toasty Bros (139K+ views) & AI Labs (NDA).",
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

function ServiceSvgTile({ kind }: { kind: (typeof whatWeDoRows)[number]["icon"] }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
      <rect width="100" height="100" rx="20" fill="#0b0b0b" />
      {kind === "match" ? (
        <>
          <circle cx="24" cy="50" r="11" fill="#ffffff" />
          <circle cx="76" cy="50" r="11" fill="#ffffff" />
          <path d="M38 50 H62" stroke="#e3141c" strokeWidth="4" strokeLinecap="round" className="dash-flow" />
          <circle cx="50" cy="50" r="5" fill="#e3141c" />
        </>
      ) : kind === "rep" ? (
        <>
          <circle cx="50" cy="50" r="30" fill="none" stroke="#e3141c" strokeWidth="2.5" strokeDasharray="6 6" />
          <circle cx="50" cy="39" r="11" fill="#ffffff" />
          <path d="M28 75 C28 56 72 56 72 75 Z" fill="#ffffff" />
        </>
      ) : kind === "media" ? (
        <>
          <rect x="20" y="24" width="60" height="44" rx="8" fill="none" stroke="#ffffff" strokeWidth="3" />
          <path d="M28 56 L42 42 L54 50 L72 32" fill="none" stroke="#e3141c" strokeWidth="4" strokeLinecap="round" />
          <circle cx="72" cy="32" r="4.5" fill="#e3141c" />
        </>
      ) : (
        <>
          <polygon points="40,32 70,50 40,68" fill="#e3141c" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#ffffff" strokeWidth="2.5" opacity="0.55" />
        </>
      )}
    </svg>
  );
}

export default function HomePage() {
  return (
    <>
      {/* 1. VINTAGE EDITORIAL SKETCH-GRID POSTER HERO (Matches Uploaded Sketch Layout) */}
      <section className="grain border-b border-[#0b0b0b]/20 bg-[#f3f1ec] text-[#0b0b0b]">
        <div className="shell pb-10 pt-8 md:pb-14 md:pt-12">
          {/* Top Centered Poster Masthead */}
          <div className="text-center">
            <h1 className="font-display text-[clamp(3.3rem,10vw,7.4rem)] font-normal uppercase leading-[0.88] tracking-[0.02em] text-[#0b0b0b]">
              HIQFLUENCE 2027
            </h1>
            <div className="mt-3 flex items-center justify-center gap-4 text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-[#0b0b0b]/80 sm:text-[0.8rem]">
              <span className="h-[1px] w-10 bg-[#0b0b0b]/45 sm:w-20" />
              <span>US &amp; UK CREATOR AGENCY</span>
              <span className="h-[1px] w-10 bg-[#0b0b0b]/45 sm:w-20" />
            </div>
          </div>

          {/* Middle Two-Column Sketch & Structured Column Grid */}
          <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-0">
            {/* Left 7 Columns: Editorial Serif Quote + Pen-and-Ink Studio Etching */}
            <div className="flex flex-col justify-between lg:col-span-7 lg:pr-8">
              <div>
                <h2 className="font-serif text-[clamp(2rem,4.6vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#0b0b0b]">
                  “A creator with subscribers”
                </h2>
                <p className="mt-1 font-serif text-[clamp(1.45rem,3vw,2.2rem)] font-bold leading-[1.15] text-[#e3141c]">
                  is just a vanity metric.
                </p>
                <p className="mt-4 max-w-[36ch] text-[0.95rem] leading-relaxed text-[#555555]">
                  Partner with US &amp; UK channels built on real proof: last 12 non-Short uploads
                  audited, 12-month sponsor history, and shortlists ready in 48 hours.
                </p>
              </div>

              {/* Bespoke Ink-Etching Illustration Blended Smoothly Into Cream Paper */}
              <div className="relative mt-6 overflow-hidden">
                <Image
                  src="/images/hero-sketch.jpg"
                  alt="Pen-and-ink editorial studio sketch of a clock, cinema camera, and waveform monitor"
                  width={1280}
                  height={720}
                  priority
                  className="h-auto w-full object-contain mix-blend-multiply"
                />
              </div>
            </div>

            {/* Right 5 Columns: 3 Clean Hairline-Divided Icon Rows + Bottom Pill Row */}
            <div className="flex flex-col justify-between lg:col-span-5 lg:border-l lg:border-[#0b0b0b]/20 lg:pl-8">
              <div className="divide-y divide-[#0b0b0b]/20 border-t border-[#0b0b0b]/20 lg:mt-16">
                <Link
                  href="/brands"
                  className="group flex items-center gap-5 py-6 transition-colors hover:bg-white/45"
                >
                  <BriefcaseSketchIcon className="size-10 shrink-0 text-[#0b0b0b] transition-colors group-hover:text-[#e3141c]" />
                  <div>
                    <p className="text-[1.06rem] font-bold tracking-[-0.01em] text-[#0b0b0b] group-hover:text-[#e3141c]">
                      300+ Vetted Creators
                    </p>
                    <p className="mt-0.5 text-[0.84rem] text-[#555555] underline decoration-[#0b0b0b]/35 underline-offset-4">
                      Last 12 non-Short uploads audited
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
                      Proven Case Studies
                    </p>
                    <p className="mt-0.5 text-[0.84rem] text-[#555555]">
                      CyberGhost × Toasty Bros (139K+ views) &amp; AI Labs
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
                      Creator Partnerships &amp; Studio
                    </p>
                    <p className="mt-0.5 text-[0.84rem] text-[#555555]">
                      US &amp; UK brand deals + 12 animation formats (2 free)
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Divided Poster Strip (Metadata Left + Outline Action Pill Right) */}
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

      {/* 2. TRUSTED MARQUEE STRIP (.elk-b Edge-Fade Mask on Pure White) */}
      <section className="border-b border-[#0b0b0b]/12 bg-white py-5">
        <div className="shell flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <p className="inline-flex shrink-0 items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
            <span className="h-[2px] w-5 bg-[#e3141c]" />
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

      {/* 3. WHAT WE DO (.elk-what Horizontal Rows) + FEATURED SPONSOR PROOF CARD */}
      <section id="services" className="scroll-mt-20 border-b border-[#0b0b0b]/12 bg-white py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
                <span className="h-[2px] w-6 bg-[#e3141c]" />
                <span>What We Do</span>
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.2rem,4.6vw,3.8rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
                Partnerships that perform.
              </h2>

              <div className="mt-8 divide-y divide-[#0b0b0b]/12 border-y border-[#0b0b0b]/12">
                {whatWeDoRows.map((row) => (
                  <div
                    key={row.code}
                    className="group grid grid-cols-[54px_1fr] items-center gap-4 py-4 sm:grid-cols-[64px_1fr] sm:gap-5"
                  >
                    <div className="aspect-square w-full overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-105">
                      <ServiceSvgTile kind={row.icon} />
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

            {/* Right Column: Live Playable CyberGhost × Toasty Bros Showcase */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#0b0b0b]/15 bg-[#0b0b0b] p-3 text-white shadow-[0_24px_60px_-28px_rgba(11,11,11,0.38)]">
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

      {/* 4. HOW WE WORK (.elk-p White Surface + #f3f1ec Warm Stone Cards) */}
      <section id="how-we-work" className="scroll-mt-20 border-b border-[#0b0b0b]/12 bg-white py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <ElkProcessTabs />
        </div>
      </section>

      {/* 5. HIQFLUENCE IN NUMBERS (.elk-s Giant Anton Stats on Pure White) */}
      <section aria-label="HiQfluence in numbers" className="border-b border-[#0b0b0b]/12 bg-white py-16 text-center text-[#0b0b0b] md:py-22">
        <div className="shell">
          <p className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
            <span className="h-[2px] w-7 bg-[#e3141c]" />
            <span>HiQfluence In Numbers</span>
            <span className="h-[2px] w-7 bg-[#e3141c]" />
          </p>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 divide-y divide-[#0b0b0b]/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-6 py-6 sm:py-2">
              <div className="font-display text-[clamp(3.4rem,8.5vw,7.4rem)] leading-none text-[#0b0b0b]">
                300<span className="text-[#e3141c]">+</span>
              </div>
              <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                Creators In Roster
              </p>
            </div>

            <div className="px-6 py-6 sm:py-2">
              <div className="font-display text-[clamp(3.4rem,8.5vw,7.4rem)] leading-none text-[#0b0b0b]">
                139K<span className="text-[#e3141c]">+</span>
              </div>
              <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                CyberGhost × Toasty Bros Views
              </p>
            </div>

            <div className="px-6 py-6 sm:py-2">
              <div className="font-display text-[clamp(3.4rem,8.5vw,7.4rem)] leading-none text-[#0b0b0b]">
                48<span className="text-[#e3141c]">H</span>
              </div>
              <p className="mt-3 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                Vetted US &amp; UK Shortlist
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQs (#f3f1ec Warm Stone Band) */}
      <section id="faq" className="scroll-mt-20 border-b border-[#0b0b0b]/12 bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-20">
        <div className="shell mx-auto max-w-4xl">
          <div className="text-center">
            <p className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
              <span className="h-[2px] w-7 bg-[#e3141c]" />
              <span>FAQs</span>
              <span className="h-[2px] w-7 bg-[#e3141c]" />
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.5vw,3.4rem)] font-normal uppercase tracking-[0.015em] text-[#0b0b0b]">
              Everything you need to know.
            </h2>
          </div>

          <div className="mt-8 divide-y divide-[#0b0b0b]/12 border-y border-[#0b0b0b]/12 bg-white px-6">
            {faqs.map((item) => (
              <details key={item.q} className="faq py-5">
                <summary className="flex items-center justify-between gap-4 font-display text-[1.18rem] uppercase tracking-[0.015em] text-[#0b0b0b] hover:text-[#e3141c]">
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

      {/* 7. CONTACT INTAKE (Pure White Clean Closer) */}
      <section id="contact" className="scroll-mt-20 bg-white py-16 text-[#0b0b0b] md:py-22">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
              <span className="h-[2px] w-6 bg-[#e3141c]" />
              <span>Let’s Talk</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-normal uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
              Start your campaign.
            </h2>
            <p className="mt-4 max-w-[34ch] text-[0.94rem] leading-relaxed text-[#555555]">
              Tell us what you’re launching—or request 2 free animation cuts for your YouTube
              channel. Managed end-to-end by one dedicated partnerships desk.
            </p>

            <ul className="mt-6 space-y-2.5 text-[0.86rem] text-[#0b0b0b]">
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
