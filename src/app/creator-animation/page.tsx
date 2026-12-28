import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { ArrowUpRight, Check } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { animationStyles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Creator animation",
  description:
    "Custom animation for creators. 12 formats, made to your voiceover. Try two free cuts before you pay.",
};

const steps = [
  { step: "01", title: "Send a clip", body: "A voiceover or a moment from your next upload, plus the style you want." },
  { step: "02", title: "We make 2 cuts", body: "Two custom cuts timed to your audio — made for your channel, not a template." },
  { step: "03", title: "You decide", body: "Post them. If you like the result, we’ll quote the next batch. If not, you pay nothing." },
];

const faqs = [
  { q: "What do you need from me?", a: "A voiceover/script, where the animation should land, and any style reference. If you’re unsure, we’ll suggest a format." },
  { q: "How long does it take?", a: "Most test cuts take a few working days after we get the audio. Bigger 3D/frame-by-frame takes longer — we’ll confirm timing first." },
  { q: "Do I own it?", a: "Yes. Delivered cuts are yours to use in your videos and channel assets as agreed." },
];

export default function CreatorAnimationPage() {
  return (
    <>
      <section className="grain spotlight relative overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-[0.14]" />
        <div className="shell relative grid gap-10 pb-14 pt-10 md:grid-cols-12 md:items-end md:pb-16 md:pt-14">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow text-lime">For creators</p>
              <h1 className="display mt-6 max-w-[11ch] text-[clamp(2.8rem,7vw,5.6rem)] text-paper">
                Animation that keeps people{" "}
                <span className="serif-accent text-lime">watching.</span>
              </h1>
              <p className="mt-6 max-w-[34rem] text-[1rem] leading-relaxed text-paper/68 md:text-[1.1rem]">
                Custom animation timed to your voiceover — for storytime,
                explainers, shorts and sponsor moments. Try two free cuts on
                your next upload before you pay anything.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/contact?role=creator" className="btn btn-lime">
                  <span>Try two free cuts</span>
                  <ArrowUpRight className="arrow size-4" />
                </Link>
                <a href="#how-it-works" className="btn btn-outline">
                  <span>How it works</span>
                  <ArrowUpRight className="arrow size-4" />
                </a>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.74rem] text-paper/50">
                {["12 formats", "Timed to your voiceover", "16:9 & 9:16", "You own the cuts"].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <Check className="size-3.5 text-lime" />
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <p className="text-[0.58rem] font-medium uppercase tracking-[0.16em] text-lime">The free test</p>
                <p className="mt-3 font-display text-[2.2rem] font-semibold tracking-[-0.04em] text-paper">
                  2 cuts. <span className="text-lime">$0.</span>
                </p>
                <p className="mt-2 max-w-[28ch] text-[0.88rem] leading-relaxed text-paper/60">
                  Real cuts for your real upload. No deposit, no commitment.
                </p>
                <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-black">
                  <video
                    src="/videos/hiqfluence-launch.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 md:py-20">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-slate">How it works</p>
            <h2 className="display mt-4 max-w-[14ch] text-[clamp(2rem,4.5vw,3.4rem)]">
              Simple. <span className="serif-accent text-slate">No fuss.</span>
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {steps.map((item, i) => (
              <Reveal key={item.step} delay={i * 70}>
                <div className="h-full rounded-xl border border-ink/10 bg-paper-2/40 p-6">
                  <span className="font-mono text-[0.68rem] tracking-[0.14em] text-signal">{item.step}</span>
                  <h3 className="mt-3 font-display text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-slate">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Formats */}
      <section id="styles" className="border-y border-ink/10 bg-paper-2/50 py-16 md:py-20">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-slate">12 formats</p>
                <h2 className="display mt-4 max-w-[16ch] text-[clamp(2rem,4.5vw,3.4rem)]">
                  Pick what fits <span className="serif-accent text-slate">the moment.</span>
                </h2>
              </div>
              <p className="max-w-[30ch] text-[0.88rem] leading-relaxed text-slate">
                Not sure which one? Send the clip — we’ll suggest the right format.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {animationStyles.map((style, i) => (
              <Reveal key={style.index} delay={(i % 3) * 40}>
                <div className="flex h-full items-start gap-4 rounded-xl border border-ink/10 bg-paper p-4">
                  <span className="mt-0.5 font-mono text-[0.62rem] tracking-[0.12em] text-slate/45">{style.index}</span>
                  <div>
                    <h3 className="font-display text-[1.02rem] font-semibold tracking-[-0.01em] text-ink">{style.name}</h3>
                    <p className="mt-1 text-[0.78rem] leading-relaxed text-slate">{style.bestFor}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / after test */}
      <section className="py-16 md:py-20">
        <div className="shell grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow text-slate">After the test</p>
              <h2 className="display mt-4 max-w-[12ch] text-[clamp(2rem,4.5vw,3.4rem)]">
                Like it? <span className="serif-accent text-slate">Keep going.</span>
              </h2>
              <p className="mt-4 max-w-[36ch] text-[0.92rem] leading-relaxed text-slate">
                If the free cuts work for your channel, we’ll quote the next ones based on style, length and turnaround. Clear scope before we start.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <Reveal delay={80}>
              <div className="rounded-xl border border-ink/10 bg-paper-2/40 p-6">
                <ul className="space-y-3">
                  {[
                    "Per-cut or batch pricing — quoted upfront",
                    "Revisions included in the scope",
                    "16:9 and 9:16 formats",
                    "Pause anytime, no lock-in",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.88rem] text-ink/80">
                      <Check className="mt-0.5 size-4 shrink-0 text-signal" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact?role=creator" className="link-mark mt-6 inline-flex text-[0.84rem] font-medium text-ink">
                  Ask for a quote
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-ink/10 py-14 md:py-16">
        <div className="shell grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="eyebrow text-slate">Quick answers</p>
              <h2 className="display mt-4 text-[clamp(1.8rem,3.5vw,2.8rem)]">
                Good to <span className="serif-accent text-slate">know.</span>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="border-t border-ink/15">
              {faqs.map((faq) => (
                <details key={faq.q} className="faq group border-b border-ink/15">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left">
                    <span className="font-display text-[1.02rem] font-medium tracking-[-0.02em] text-ink">{faq.q}</span>
                    <span className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full border border-ink/20 text-[1rem] leading-none text-ink transition-transform duration-300 group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-[56ch] pb-6 text-[0.9rem] leading-relaxed text-slate">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="For creators"
        title={<>Want to see it on <span className="serif-accent">your channel?</span></>}
        text="Send a voiceover or timestamp. We’ll make two free cuts for your next upload."
        action="Try two free cuts"
      />
    </>
  );
}
