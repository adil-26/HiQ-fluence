import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { ContactForm } from "@/components/contact-form";
import { ElkProcessTabs } from "@/components/elk-process-tabs";
import { faqs } from "@/lib/content";

const whatWeDoRows = [
  {
    code: "01",
    title: "Matching Brands & Creators",
    sub: "Curated US & UK YouTubers for your product—never a marketplace dump. Last 12 non-Short uploads audited.",
    icon: "match",
  },
  {
    code: "02",
    title: "Outreach, Kits & Payments",
    sub: "Human pitches, rate negotiation, kit shipping, and transparent 50/50 milestone terms.",
    icon: "rep",
  },
  {
    code: "03",
    title: "Briefs, UTM QA & Proof",
    sub: "1-page natural scripts and honest reporting—proven alongside CyberGhost × Toasty Bros & AI Labs.",
    icon: "media",
  },
  {
    code: "04",
    title: "Creator Animation Studio",
    sub: "Separate creator division offering 12 retention formats—first 2 custom cuts free ($0 upfront).",
    icon: "anim",
  },
] as const;

const trustedEntities = [
  "CYBERGHOST × TOASTY BROS (139K+ VIEWS)",
  "AI LABS SAAS COHORT",
  "61+ US & UK 50K–100K CREATORS",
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
      {/* 1. HERO + 4 CORE SERVICES (.elk-what compact single-screen rhythm) */}
      <section id="services" className="scroll-mt-20 border-b border-[#0b0b0b]/12 bg-white text-[#0b0b0b]">
        <div className="shell pb-14 pt-10 md:pb-20 md:pt-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
                <span className="h-[2px] w-7 bg-[#e3141c]" />
                <span>US &amp; UK Creator Agency</span>
              </div>

              <h1 className="mt-4 max-w-[11ch] font-display text-[clamp(3.1rem,7.6vw,6.2rem)] font-normal uppercase leading-[0.94] tracking-[0.01em] text-[#0b0b0b]">
                Partnerships{" "}
                <span className="text-[#e3141c]">that perform.</span>
              </h1>

              <p className="mt-5 max-w-[36rem] text-[1.02rem] leading-relaxed text-[#555555] md:text-[1.12rem]">
                We connect US &amp; UK brands with curated YouTube creators—audited across each
                channel’s <strong className="font-semibold text-[#0b0b0b]">last 12 non-Short uploads</strong>{" "}
                and <strong className="font-semibold text-[#0b0b0b]">12 months of sponsor proof</strong>.
                Zero retainers. Shortlist in 48 hours.
              </p>

              <div className="mt-7 flex flex-col items-start">
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#e3141c] px-9 py-4 text-[0.95rem] font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#0b0b0b]"
                >
                  <span>Claim 48h Creator Shortlist</span>
                  <ArrowUpRight className="size-4" />
                </Link>
                <p className="mt-3 text-[0.76rem] font-medium text-[#555555]">
                  Quoted per creator roster ($0 retainer + flat sprint fee) · 50% booking &amp; kit shipment / 50% live
                </p>
              </div>
            </div>

            {/* Compact Hero Partner Video Proof (#0b0b0b Frame) */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#0b0b0b]/15 bg-[#0b0b0b] p-3 text-white shadow-[0_28px_60px_-28px_rgba(11,11,11,0.4)]">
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
                      CyberGhost × Toasty Bros · AI Labs
                    </p>
                    <p className="mt-0.5 text-xs text-white/90">
                      139,332 views (Dec 6, 2026) · Private clicks &amp; sales under NDA
                    </p>
                  </div>
                  <span className="elk-pulse-dot size-2.5 shrink-0 rounded-full bg-[#e3141c]" />
                </div>
              </div>
            </div>
          </div>

          {/* 4 Iconic .elk-what Horizontal Rows Directly Inside Hero Band */}
          <div className="mt-14 divide-y divide-[#0b0b0b]/12 border-y border-[#0b0b0b]/12">
            {whatWeDoRows.map((row) => (
              <div
                key={row.code}
                className="group grid grid-cols-[56px_1fr] items-center gap-5 py-5 sm:grid-cols-[72px_1fr] sm:gap-7 md:py-6"
              >
                <div className="aspect-square w-full overflow-hidden rounded-2xl transition-transform duration-300 group-hover:scale-105">
                  <ServiceSvgTile kind={row.icon} />
                </div>
                <div>
                  <h2 className="font-display text-[clamp(1.35rem,2.6vw,2.1rem)] font-normal uppercase leading-[1.04] tracking-[0.015em] text-[#0b0b0b] transition-colors group-hover:text-[#e3141c]">
                    {row.title}
                  </h2>
                  <p className="mt-1 max-w-[44rem] text-[0.9rem] leading-relaxed text-[#555555]">
                    {row.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. TRUSTED MARQUEE STRIP (.elk-b Edge-Fade Mask on White) */}
      <section className="border-b border-[#0b0b0b]/12 bg-white py-5">
        <div className="shell flex flex-col items-center gap-4 md:flex-row md:justify-between">
          <p className="inline-flex shrink-0 items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
            <span className="h-[2px] w-5 bg-[#e3141c]" />
            <span>Proven Across US &amp; UK Niches</span>
          </p>
          <div className="elk-mask-x w-full overflow-hidden md:max-w-4xl" aria-hidden="true">
            <div className="marquee items-center py-1">
              {[...trustedEntities, ...trustedEntities].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="whitespace-nowrap px-6 font-display text-[1.02rem] tracking-[0.04em] text-[#0b0b0b]/70 transition hover:text-[#e3141c]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW WE WORK (.elk-p Warm Stone #f3f1ec with Interactive For Brands / For Creators Switcher) */}
      <section id="how-we-work" className="scroll-mt-20 border-b border-[#0b0b0b]/12 bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-22">
        <div className="shell">
          <ElkProcessTabs />
        </div>
      </section>

      {/* 4. HIQFLUENCE IN NUMBERS (.elk-s Giant Anton Stats on Pure White) */}
      <section aria-label="HiQfluence in numbers" className="border-b border-[#0b0b0b]/12 bg-white py-16 text-center text-[#0b0b0b] md:py-20">
        <div className="shell">
          <p className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
            <span className="h-[2px] w-7 bg-[#e3141c]" />
            <span>HiQfluence In Numbers</span>
            <span className="h-[2px] w-7 bg-[#e3141c]" />
          </p>

          <div className="mx-auto mt-10 grid max-w-5xl grid-cols-1 divide-y divide-[#0b0b0b]/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            <div className="px-6 py-6 sm:py-2">
              <div className="font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-none text-[#0b0b0b]">
                61<span className="text-[#e3141c]">+</span>
              </div>
              <p className="mt-3 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                US &amp; UK Creators (~70.7K Avg)
              </p>
            </div>

            <div className="px-6 py-6 sm:py-2">
              <div className="font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-none text-[#0b0b0b]">
                139K<span className="text-[#e3141c]">+</span>
              </div>
              <p className="mt-3 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                CyberGhost × Toasty Bros Views
              </p>
            </div>

            <div className="px-6 py-6 sm:py-2">
              <div className="font-display text-[clamp(3.2rem,8vw,6.8rem)] leading-none text-[#0b0b0b]">
                48<span className="text-[#e3141c]">H</span>
              </div>
              <p className="mt-3 text-[0.76rem] font-semibold uppercase tracking-[0.18em] text-[#555555]">
                Curated Shortlist Turnaround
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQs (#f3f1ec Warm Stone Minimal Accordion) */}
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

      {/* 6. CONTACT INTAKE (Crisp Pure White Closer) */}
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
              channel. Led directly by Adil Imteyaz &amp; Areeb Faridy.
            </p>

            <ul className="mt-6 space-y-2.5 text-[0.86rem] text-[#0b0b0b]">
              {[
                "United States & United Kingdom (US & UK) markets only",
                "Last 12 non-Short uploads audited + 12-mo sponsor proof",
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
