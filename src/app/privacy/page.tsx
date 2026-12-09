import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "How HiQfluence handles the information you submit through the contact form.",
};

const sections = [
  {
    title: "Information we collect",
    paragraphs: [
      "When you submit our contact form, we collect the details you provide: your name, email address, company and the description of what you are working on. To protect the form from abuse, we also record the IP address and browser user agent associated with the submission.",
    ],
  },
  {
    title: "How we use it",
    paragraphs: [
      "We use this information only to respond to your enquiry, assess whether we can help and discuss a potential campaign with you. We do not sell your information, and we do not add you to marketing lists without your consent.",
    ],
  },
  {
    title: "Storage and retention",
    paragraphs: [
      "Enquiries are stored securely in our systems and accessed only by the people who handle new business. We keep enquiry records for as long as needed to respond and to maintain a record of our business conversations, after which they are deleted.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      "You can ask us to access, correct or delete the information you submitted. To make a request, send a message through the contact form and mention that it concerns your personal data. We will confirm within a reasonable period.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "This website does not use advertising or analytics cookies. If that changes, this notice will be updated before any tracking is introduced.",
    ],
  },
  {
    title: "Changes to this notice",
    paragraphs: [
      "If we change how we handle enquiries, we will update this page and the date below. We will not apply a new purpose to information you gave us under an older version without asking you first.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={
          <>
            Privacy{" "}
            <span className="serif-accent text-lime">notice.</span>
          </>
        }
        intro="Short version: we use your enquiry to reply to your enquiry. That is it."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              Last updated
            </p>
            <p className="mt-2 text-[0.9rem] text-paper/70">9 December 2026</p>
            <p className="mt-4 text-[0.78rem] leading-relaxed text-paper/45">
              Questions about this notice? Email{" "}
              <a
                href="mailto:hello@hiqfluence.com"
                className="underline decoration-white/30 underline-offset-2 hover:text-paper"
              >
                hello@hiqfluence.com
              </a>
              .
            </p>
          </div>
        }
      />

      <section className="py-14 md:py-20">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-slate/50">
              On this page
            </p>
            <ul className="mt-4 space-y-2 border-l border-ink/15">
              {sections.map((section) => (
                <li key={section.title}>
                  <a
                    href={`#${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="block border-l border-transparent pl-4 text-[0.8rem] leading-snug text-slate transition-colors hover:border-ink hover:text-ink"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-[64ch] md:col-span-8 md:col-start-5">
            <p className="font-serif text-[1.3rem] italic leading-snug text-ink/80">
              We are a small agency. The information you send us is handled by
              the people who need it to reply, and nobody else.
            </p>

            {sections.map((section) => (
              <section key={section.title} className="mt-10">
                <h2
                  id={section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                  className="scroll-mt-28 font-display text-[1.35rem] font-semibold tracking-[-0.025em] text-ink"
                >
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-3 text-[0.98rem] leading-[1.75] text-ink/75"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            <div className="mt-14 border-t border-ink/15 pt-6">
              <p className="text-[0.82rem] text-slate">
                To exercise any of these choices, use the{" "}
                <Link href="/contact" className="underline decoration-ink/30 underline-offset-2 hover:text-ink">
                  contact form
                </Link>{" "}
                and mention that your message concerns your personal data.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
