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
      "You can ask us to access, correct or delete the information you submitted. To make a request, send a message through the contact form and mention that it concerns your personal data.",
    ],
  },
  {
    title: "Cookies",
    paragraphs: [
      "This website does not use advertising or analytics cookies. Public pages work without tracking scripts.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-paper">
      <PageHero
        eyebrow="LEGAL"
        title={
          <>
            Privacy{" "}
            <span className="serif-accent font-normal text-[#6ee7b7]">notice.</span>
          </>
        }
        intro="Short version: we use your enquiry strictly to reply to your enquiry."
        aside={
          <div className="telemetry-card w-full rounded-xl p-5 md:max-w-xs">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#6ee7b7]">
              LAST UPDATED
            </p>
            <p className="mt-2 text-sm text-paper/80">19 December 2026</p>
            <p className="mt-3 text-xs text-paper/50">
              Questions? Email{" "}
              <a
                href="mailto:hello@hiqfluence.com"
                className="text-[#6ee7b7] underline underline-offset-4"
              >
                hello@hiqfluence.com
              </a>
            </p>
          </div>
        }
      />

      <section className="py-14 md:py-20">
        <div className="shell grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[#6ee7b7]">
              ON THIS PAGE
            </p>
            <ul className="mt-4 space-y-2 border-l border-white/10">
              {sections.map((section) => (
                <li key={section.title}>
                  <a
                    href={`#${section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="block border-l border-transparent pl-4 text-xs text-paper/60 transition hover:border-[#6ee7b7] hover:text-paper"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-[64ch] md:col-span-8 md:col-start-5">
            {sections.map((section) => (
              <section key={section.title} className="mb-9">
                <h2
                  id={section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
                  className="scroll-mt-28 text-lg font-semibold text-paper"
                >
                  {section.title}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-2.5 text-sm leading-relaxed text-paper/65"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            <div className="mt-10 border-t border-white/10 pt-6">
              <p className="text-xs text-paper/55">
                To request data deletion, use our{" "}
                <Link
                  href="/contact"
                  className="text-[#6ee7b7] underline underline-offset-4"
                >
                  contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
