import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ArrowUpRight, Check } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { platforms } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Planning an influencer campaign or claiming your first 2 creator animations free? Message HiQfluence and get a reply within 48 hours.",
};

const nextSteps = [
  {
    step: "01",
    title: "Read by the team",
    body: "No automated queue. We review your product or channel and check fit immediately.",
  },
  {
    step: "02",
    title: "48h direct reply",
    body: "Expect clear rate ranges, channel ideas, or your free animation kickoff step by email.",
  },
  {
    step: "03",
    title: "Sprint or trial launch",
    body: "Start with a 3–5 creator brand test or your first 2 free animations with zero lock-in.",
  },
];

export default function ContactPage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-paper">
      <PageHero
        eyebrow="START A CONVERSATION"
        title={
          <>
            Book creators — or claim{" "}
            <span className="serif-accent font-normal text-[#6ee7b7]">
              2 free animations.
            </span>
          </>
        }
        intro="Brands: tell us what you are launching for a 48-hour creator shortlist. Creators: share your channel handle to claim 2 free animations."
        aside={
          <div className="telemetry-card w-full rounded-xl p-5 md:max-w-xs">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#6ee7b7]">
              DIRECT INBOX
            </p>
            <a
              href="mailto:hello@hiqfluence.com"
              className="link-mark mt-2 inline-flex text-[0.95rem] font-medium text-paper hover:text-[#6ee7b7]"
            >
              hello@hiqfluence.com
              <ArrowUpRight className="size-3.5" />
            </a>
            <p className="mt-3 text-xs leading-relaxed text-paper/55">
              Reply within two working days. Zero automated drip blasts.
            </p>
          </div>
        }
      />

      <section className="py-14 md:py-20">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <ContactForm />
          </div>

          <aside className="space-y-5 md:col-span-5">
            <div className="telemetry-card rounded-2xl p-6">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
                WHAT HAPPENS NEXT
              </p>
              <ol className="mt-5 space-y-5">
                {nextSteps.map((item) => (
                  <li key={item.step} className="flex gap-3">
                    <span className="font-mono text-[0.68rem] text-[#6ee7b7]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-paper">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-paper/60">
                        {item.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="telemetry-card rounded-2xl p-6">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.14em] text-[#6ee7b7]">
                ACTIVE CHANNELS & MARKETS
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {platforms.map((platform) => (
                  <li
                    key={platform}
                    className="telemetry-subcard rounded-full px-3 py-1 font-mono text-[0.68rem] text-paper/80"
                  >
                    {platform}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-paper/60">
                <Check className="mt-0.5 size-3.5 shrink-0 text-[#6ee7b7]" />
                Active campaigns across the US, UK, Canada, Europe, and GCC.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
