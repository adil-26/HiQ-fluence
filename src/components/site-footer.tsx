"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { ArrowUpRight } from "@/components/icons";

const explore = [
  { href: "/", label: "Influencer Marketing" },
  { href: "/creator-animation", label: "Creator Animation" },
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

const services = [
  { href: "/#what-we-do", label: "Creator discovery & vetting" },
  { href: "/#how-we-compare", label: "Outreach & negotiation" },
  { href: "/creator-animation", label: "Creator Animation (12 styles)" },
  { href: "/creator-animation#free-trial", label: "First 2 animations free" },
  { href: "/approach", label: "Our 4-step process" },
];

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-[#050508] text-paper">
      <div className="shell">
        <div className="grid gap-12 py-14 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-paper/60">
              Influencer marketing for brands with YouTube and social media
              creators. Vetted by hand, priced on real numbers.
            </p>
            <a
              href="mailto:hello@hiqfluence.com"
              className="link-mark mt-6 text-sm text-paper/85 hover:text-lime"
            >
              hello@hiqfluence.com
              <ArrowUpRight className="size-3.5" />
            </a>
            <p className="mt-8 max-w-xs text-xs leading-relaxed text-paper/35">
              Independent by design. No holding group, no filler roster. We take
              on a small number of campaigns each quarter.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-paper/35">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5">
                {explore.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-paper/70 transition-colors hover:text-paper"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-paper/35">
                Services
              </p>
              <ul className="mt-4 space-y-2.5">
                {services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-paper/70 transition-colors hover:text-paper"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-paper/35">
                Markets
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-paper/70">
                <li>North America</li>
                <li>United Kingdom</li>
                <li>Europe</li>
                <li>Global Travel</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/10 py-6 text-xs text-paper/40 sm:flex-row sm:items-center">
          <p>© 2026 HiQfluence. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-paper">
              Privacy
            </Link>
            <Link href="/contact" className="hover:text-paper">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
