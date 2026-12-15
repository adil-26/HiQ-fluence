import Link from "next/link";
import { Logo } from "@/components/logo";
import { ArrowUpRight } from "@/components/icons";

const explore = [
  { href: "/services", label: "Services" },
  { href: "/approach", label: "Approach" },
  { href: "/insights", label: "Insights" },
  { href: "/brand-sheets", label: "Brand Details" },
  { href: "/pitch-studio", label: "Pitch Studio" },
  { href: "/contact", label: "Contact" },
];

const services = [
  { href: "/services#creator-discovery", label: "Creator discovery" },
  { href: "/services#campaign-strategy", label: "Campaign strategy" },
  { href: "/services#creator-partnerships", label: "Creator partnerships" },
  { href: "/services#campaign-management", label: "Campaign management" },
  { href: "/services#performance-reporting", label: "Reporting" },
];

export function SiteFooter() {
  return (
    <footer className="grain relative overflow-hidden bg-ink text-paper">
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
                <li>Europe</li>
                <li>GCC</li>
              </ul>
              <p className="mt-6 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-paper/35">
                Working hours
              </p>
              <p className="mt-2.5 text-sm text-paper/60">
                Mon–Fri, 9:00–18:00 GMT
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-paper/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 HiQfluence. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-paper/70">
              Privacy
            </Link>
            <span className="inline-flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-lime/80" />
              Written and maintained by actual people
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
