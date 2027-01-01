import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ArrowUpRight, Check } from "@/components/icons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell HiQfluence what you're working on. We reply by email within two working days — no automated queues.",
};

const nextSteps = [
  { step: "01", title: "We read it properly", body: "A real person reads your note and checks whether we’re the right fit." },
  { step: "02", title: "A straight reply", body: "We come back within two working days with an honest view and a sensible next step." },
  { step: "03", title: "A short call", body: "If it makes sense, we book 30 minutes to talk audience, budget and timing." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s find the right <span className="text-[#e3141c]">fit.</span>
          </>
        }
        intro="A few lines is enough to start. Tell us what you’re building, who it’s for, and whether you need creators or animation. No deck required."
        aside={
          <div className="w-full rounded-2xl border border-[#0b0b0b]/12 bg-[#f3f1ec] p-5 text-[#0b0b0b] md:max-w-xs">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-[#e3141c]">
              Direct email
            </p>
            <a
              href="mailto:hello@hiqfluence.com"
              className="mt-2 inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-[#0b0b0b] hover:text-[#e3141c]"
            >
              hello@hiqfluence.com
              <ArrowUpRight className="size-3.5" />
            </a>
            <p className="mt-3 text-[0.8rem] leading-relaxed text-[#555555]">
              We reply within two working days. No newsletter, no automated follow-up sequence.
            </p>
          </div>
        }
      />

      <section className="bg-paper py-14 md:py-20">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow text-slate">Start a conversation</p>
            <h2 className="display mt-4 text-[clamp(1.8rem,3.5vw,2.6rem)] text-ink">
              Tell us what you’re working on.
            </h2>
            <p className="mt-3 max-w-[48ch] text-[0.95rem] leading-relaxed text-slate">
              Brand campaign or creator animation — either way, the first message can be short.
              If you have a budget range or launch date, include it.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <div className="rounded-xl border border-ink/10 bg-paper-2/50 p-6">
              <p className="eyebrow text-slate">What happens next</p>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((item) => (
                  <li key={item.step} className="flex gap-3">
                    <span className="font-mono text-[0.62rem] tracking-[0.1em] text-slate/45">{item.step}</span>
                    <div>
                      <h3 className="text-[0.9rem] font-medium text-ink">{item.title}</h3>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-slate">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 rounded-xl border border-ink/10 p-6">
              <p className="eyebrow text-slate">Good to know</p>
              <ul className="mt-4 space-y-3">
                {[
                  "We work with US & UK brands and YouTube creators.",
                  "United States & United Kingdom (US & UK) focus.",
                  "Small team — you talk directly to the founders doing the work.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.84rem] leading-snug text-ink/75">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-signal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
