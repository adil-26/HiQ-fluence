import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "@/components/icons";
import { CtaBand } from "@/components/cta-band";
import { NetflixStyleRail } from "@/components/netflix-motion";
import { PageHero } from "@/components/page-hero";
import { PortraitVideoCard } from "@/components/portrait-video-card";

export const metadata: Metadata = {
  title: "For Creators — Deals & Animation Studio",
  description:
    "Are you a YouTube creator? Partner with HiQfluence for vetted US & UK brand sponsorships and test 2 custom animations free across 12 formats.",
};

const creatorSteps = [
  {
    step: "01",
    title: "Onboarding Review",
    body: "Share your channel or upload a voiceover clip—let us know your niche, goals, and sponsor boundaries.",
  },
  {
    step: "02",
    title: "Pitches or 2 Free Cuts",
    body: "We pitch relevant US & UK brands that fit your audience—or animate 2 custom retention scenes free ($0 upfront).",
  },
  {
    step: "03",
    title: "Deals & 1-Page Briefs",
    body: "We negotiate fair rates, handle contracts cleanly, and keep talking points sounding natural in your voice.",
  },
  {
    step: "04",
    title: "Get Paid & Grow",
    body: "Deliver your video on schedule, receive 50% booking / 50% live upload payouts, and stack higher watch time.",
  },
];

const creatorFaqs = [
  {
    q: "How does the 2 free animations offer work?",
    a: "Send one voiceover clip or timestamp from an upcoming video and pick any of our 12 formats. We deliver two custom cuts for $0 upfront so you can check the retention lift live before paying anything.",
  },
  {
    q: "Do I also get access to brand sponsorships?",
    a: "Yes. Creators in our 300+ roster get pitched directly to US & UK consumer tech, hardware, SaaS, ergonomic, and travel gear brands—with non-exclusive representation.",
  },
  {
    q: "How do sponsor payouts work?",
    a: "Milestone-backed and clear: 50% at creator booking & test-kit shipment, 50% upon live upload and link verification.",
  },
];

export default function CreatorAnimationPage() {
  return (
    <>
      <PageHero
        eyebrow="For Creators"
        title={
          <>
            Are you a creator?{" "}
            <span className="font-serif text-[0.82em] font-bold italic lowercase text-[#e3141c]">
              let’s work together!
            </span>
          </>
        }
        intro="Two things built specifically for YouTubers: fair US & UK brand sponsorships handled without paperwork chaos, plus custom animation to hold watch time past minute three (first 2 cuts $0)."
        sketchSrc="/images/animation-sketch.jpg"
        sketchAlt="Animator drafting table pen-and-ink sketch with storyboard frames and crimson Bezier motion curves"
        aside={
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium text-[#555555]">
              12 animated styles · First 2 cuts free ($0 upfront)
            </p>
            <Link
              href="/contact?role=creator"
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e3141c] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0b0b0b]"
            >
              <span>Claim 2 Free</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        }
      />

      {/* 4 Creator Steps */}
      <section className="bg-[#f3f1ec] py-16 text-[#0b0b0b] md:py-20">
        <div className="shell">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
              <span className="h-[2px] w-6 bg-[#e3141c]" />
              <span>How It Works</span>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,4.5vw,3.4rem)] uppercase leading-[0.98] tracking-[0.015em] text-[#0b0b0b]">
              Simple. No fuss.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {creatorSteps.map((s) => (
              <div
                key={s.step}
                className="relative rounded-2xl border border-[#0b0b0b]/12 bg-white p-6"
              >
                <span className="absolute right-5 top-5 flex size-8 items-center justify-center rounded-full bg-[#e3141c] text-xs font-bold text-white">
                  {s.step}
                </span>
                <h3 className="pr-10 font-display text-[1.4rem] uppercase tracking-[0.02em] text-[#0b0b0b]">
                  {s.title}
                </h3>
                <p className="mt-2.5 text-[0.88rem] leading-relaxed text-[#555555]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 Formats Showcase */}
      <section className="bg-[#0b0b0b] py-16 text-white md:py-22">
        <div className="shell">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#e3141c]">
                <span className="h-[2px] w-6 bg-[#e3141c]" />
                <span>Animation Studio</span>
              </div>
              <h2 className="mt-3 font-display text-[clamp(2.1rem,4.6vw,3.6rem)] uppercase leading-[0.98] tracking-[0.015em] text-white">
                12 formats. <span className="text-[#e3141c]">First 2 cuts $0.</span>
              </h2>
              <p className="mt-3 max-w-[48ch] text-[0.94rem] leading-relaxed text-white/75">
                Delivered in both 16:9 widescreen for long-form YouTube and 9:16 portrait for
                Shorts, Reels, and mobile viewers—timed cleanly to your voiceover.
              </p>
              <Link
                href="/contact?role=creator"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#e3141c] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#0b0b0b]"
              >
                <span>Claim 2 Free Cuts</span>
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
            <div className="lg:col-span-4">
              <PortraitVideoCard
                eyebrow="9:16 Portrait Master"
                caption="HiQfluence Studio Reel · Native 1080×1920 vertical cut"
                surface="dark"
              />
            </div>
          </div>

          <div className="mt-8">
            <NetflixStyleRail />
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/15 pt-6 text-xs font-medium text-white/80">
            {["Timed frame-for-frame to your voiceover", "16:9 & 9:16 masters", "You own delivered cuts", "Non-exclusive creator roster"].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <Check className="size-3.5 text-[#e3141c]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Creator FAQs */}
      <section className="bg-white py-16 text-[#0b0b0b] md:py-20">
        <div className="shell mx-auto max-w-4xl">
          <h2 className="text-center font-display text-[clamp(2rem,4vw,3.2rem)] uppercase tracking-[0.015em] text-[#0b0b0b]">
            Creator FAQs
          </h2>
          <div className="mt-8 divide-y divide-[#0b0b0b]/12 border-y border-[#0b0b0b]/12">
            {creatorFaqs.map((item) => (
              <details key={item.q} className="faq py-5">
                <summary className="flex items-center justify-between gap-4 font-display text-[1.15rem] uppercase tracking-[0.015em] text-[#0b0b0b] hover:text-[#e3141c]">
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

      <CtaBand
        eyebrow="Zero Risk Trial"
        title={
          <>
            Send one voiceover—get <span className="text-[#e3141c]">2 cuts free.</span>
          </>
        }
        text="Test our animation quality directly in your next upload for $0 upfront, or join our 300+ US & UK creator sponsorship roster."
        action="Claim 2 Free Cuts"
      />
    </>
  );
}
