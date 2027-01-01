import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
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
      {/* 1. EXACT ELK TALENT SPLIT-OVERLAP HERO + LEFT .elk-what STACK + RIGHT MEDIA STAGE */}
      <section id="services" className="scroll-mt-20 border-b border-[#0b0b0b]/12 bg-white text-[#0b0b0b]">
        <div className="shell pb-10 pt-6 md:pb-16 md:pt-10">
          {/* Desktop overlaps "Partnerships [Black]" on white left over "that perform [White]" on dark right visual */}
          <div className="relative">
            <h1 className="relative z-20 font-display text-[clamp(2.9rem,6.8vw,6.1rem)] font-normal leading-[0.95] tracking-[-0.01em] md:pt-4">
              <span className="text-[#0b0b0b]">Partnerships </span>
              <span className="block text-[#e3141c] md:inline md:text-white md:drop-shadow-[0_2px_20px_rgba(0,0,0,0.65)]">
                that perform
              </span>
            </h1>

            <div className="mt-6 grid gap-8 md:mt-0 md:grid-cols-12 md:items-stretch">
              {/* Left Column: 4 Crisp .elk-what Rows + Brand CTA on Pure White */}
              <div className="flex flex-col justify-between md:col-span-5 md:pr-6 md:pt-10">
                <div className="divide-y divide-[#0b0b0b]/20">
                  {whatWeDoRows.map((row) => (
                    <div
                      key={row.code}
                      className="group grid grid-cols-[54px_1fr] items-center gap-4 py-4 sm:grid-cols-[64px_1fr] sm:gap-5"
                    >
                      <div className="aspect-square w-full overflow-hidden rounded-xl transition-transform duration-300 group-hover:scale-105">
                        <ServiceSvgTile kind={row.icon} />
                      </div>
                      <div>
                        <h2 className="font-display text-[clamp(1.25rem,1.9vw,1.65rem)] font-normal uppercase leading-[1.06] tracking-[0.02em] text-[#0b0b0b] transition-colors group-hover:text-[#e3141c]">
                          {row.title}
                        </h2>
                        <p className="mt-1 text-[0.84rem] leading-snug text-[#555555]">
                          {row.sub}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-[#0b0b0b]/12 pt-5">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#e3141c] px-8 py-3.5 text-[0.92rem] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#0b0b0b]"
                  >
                    <span>Claim 48h Shortlist</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                  <p className="mt-2.5 text-[0.76rem] text-[#555555]">
                    Quoted per roster ($0 retainer) · 50% booking &amp; kit shipment / 50% live upload
                  </p>
                </div>
              </div>

              {/* Right Column: Full-Height Dark Visual Showcase Overlapping Below Title */}
              <div className="md:col-span-7 md:-mt-24">
                <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-2xl bg-[#0b0b0b] shadow-[0_28px_70px_-30px_rgba(11,11,11,0.45)] md:min-h-[540px]">
                  <video
                    src="/videos/hiqfluence-launch.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover opacity-80"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0b0b0b]/60 via-transparent to-[#0b0b0b]/92"
                  />

                  {/* Bottom Embedded Verified Sponsor Card inside the Hero Stage */}
                  <div className="absolute inset-x-4 bottom-4 z-10 flex flex-col gap-3 rounded-xl border border-white/15 bg-[#0b0b0b]/85 p-4 text-white backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="inline-flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.15em] text-[#e3141c]">
                        <span className="elk-pulse-dot inline-block size-2 rounded-full bg-[#e3141c]" />
                        Verified Partner Proof · CyberGhost × Toasty Bros
                      </p>
                      <p className="mt-1 text-sm font-medium text-white">
                        “BestBuy $350 Laptop” (Dec 6, 2026) — 139,332 views · AI Labs NDA cohort
                      </p>
                    </div>
                    <a
                      href="https://www.youtube.com/watch?v=27ww5XM10pM"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#e3141c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-white hover:text-[#0b0b0b]"
                    >
                      <span>Watch Video</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. TRUSTED BY MARQUEE STRIP (.elk-b Inside First Pure White Band) */}
          <div className="mt-12 border-t border-[#0b0b0b]/12 pt-6">
            <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between">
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
          </div>
        </div>
      </section>

      {/* 3. HOW WE WORK (.elk-p On White Canvas With Warm Stone #f3f1ec Cards) */}
      <section id="how-we-work" className="scroll-mt-20 border-b border-[#0b0b0b]/12 bg-white py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <ElkProcessTabs />
        </div>
      </section>

      {/* 4. HIQFLUENCE IN NUMBERS (.elk-s Giant Anton Metrics on Pure White) */}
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

      {/* 5. FAQs (#f3f1ec Warm Stone Section matching elktalent.com Section 2 Light Theme) */}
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

      {/* 6. CONTACT INTAKE (Pure White Clean Closer) */}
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
