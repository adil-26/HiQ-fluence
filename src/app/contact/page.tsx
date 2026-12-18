import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ContactForm } from "@/components/contact-form";
import { ArrowUpRight, Check } from "@/components/icons";
import { platforms } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Planning a campaign with YouTube or social media creators? Tell HiQfluence what you’re working on and we’ll reply by email.",
};

const nextSteps = [
  {
    step: "01",
    title: "We read it properly",
    body: "Not a bot, not a queue. One of the team reads the enquiry and checks whether we are the right fit.",
  },
  {
    step: "02",
    title: "A straight reply",
    body: "We come back by email within two working days, usually with a question or two and an honest view on fit.",
  },
  {
    step: "03",
    title: "A short call",
    body: "If it looks useful, we book 30 minutes to talk audience, budget and timing. Then we send a shortlist.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Book creators — or claim{" "}
            <span className="serif-accent text-lime">2 free animations.</span>
          </>
        }
        intro="Brands: tell us what you're launching for a 48-hour creator shortlist. Creators: drop your channel link to claim your first 2 animations free or get matched with sponsors."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              Direct line
            </p>
            <a
              href="mailto:hello@hiqfluence.com"
              className="link-mark mt-2 inline-flex text-[0.95rem] text-paper hover:text-lime"
            >
              hello@hiqfluence.com
              <ArrowUpRight className="size-3.5" />
            </a>
            <p className="mt-4 text-[0.78rem] leading-relaxed text-paper/50">
              We reply within two working days. No newsletter, no automated
              follow-up sequence.
            </p>
          </div>
        }
      />

      <section className="py-14 md:py-20">
        <div className="shell grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="display text-[clamp(1.7rem,3.4vw,2.4rem)]">
              Start a conversation
            </h2>
            <p className="mt-3 max-w-[48ch] text-[0.95rem] leading-relaxed text-slate">
              Tell us what you are launching, who it is for and when you need it
              live. If you already have a budget range, include it — it saves a
              round of emails.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <div className="rounded-xl border border-ink/15 bg-paper-2/40 p-6">
              <p className="eyebrow text-slate">What happens next</p>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((item) => (
                  <li key={item.step} className="flex gap-3">
                    <span className="font-mono text-[0.62rem] text-slate/50">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-[0.9rem] font-medium text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-slate">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 rounded-xl border border-ink/15 p-6">
              <p className="eyebrow text-slate">Where we work</p>
              <ul className="mt-4 space-y-2 text-[0.88rem] text-ink/75">
                <li>North America</li>
                <li>Europe</li>
                <li>GCC</li>
              </ul>
              <p className="mt-4 border-t border-ink/10 pt-4 text-[0.75rem] text-slate/70">
                Creators in other markets on request.
              </p>
            </div>

            <div className="mt-6 rounded-xl bg-ink p-6 text-paper">
              <p className="eyebrow text-lime">Channels</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {platforms.map((platform) => (
                  <li
                    key={platform}
                    className="rounded-full border border-white/15 px-3 py-1 text-[0.72rem] text-paper/70"
                  >
                    {platform}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-start gap-2 text-[0.78rem] leading-relaxed text-paper/50">
                <Check className="mt-0.5 size-3.5 shrink-0 text-lime" />
                We will tell you if your budget is better spent somewhere else.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
