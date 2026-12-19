import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { ArrowUpRight } from "@/components/icons";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = {
  title: "Contact — Book Creators or Claim 2 Free Animations",
  description:
    "Direct reply from Adil or Areeb within 48 hours. Book a 48h creator shortlist or claim your first 2 animations free.",
};

export default function ContactPage() {
  return (
    <div className="silk-emerald-canvas overflow-x-clip text-slate-100">
      <PageHero
        eyebrow="DIRECT DESK"
        title={
          <>
            Book creators—or claim{" "}
            <span className="serif-accent font-normal text-slate-100">
              2 free animations.
            </span>
          </>
        }
        intro="Direct reply from Adil or Areeb within 48 hours — zero automated queues or sales bots."
        aside={
          <div className="telemetry-card w-full rounded-xl p-5 md:max-w-xs">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300">
              Direct Email
            </p>
            <a
              href="mailto:hello@hiqfluence.com"
              className="link-mark mt-2 inline-flex text-sm font-medium text-slate-50 hover:text-blue-300"
            >
              hello@hiqfluence.com
              <ArrowUpRight className="size-3.5" />
            </a>
            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              Adil Imteyaz & Areeb Faridy answer every enquiry directly.
            </p>
          </div>
        }
      />

      <section className="py-14 md:py-20">
        <div className="shell mx-auto max-w-3xl">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
