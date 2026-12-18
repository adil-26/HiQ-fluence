"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { ArrowUpRight } from "@/components/icons";

const nav = [
  { href: "/", label: "Influencer Marketing" },
  { href: "/creator-animation", label: "Creator Animation" },
  { href: "/approach", label: "Approach" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#03040a]/75 text-paper backdrop-blur-2xl">
      <div className="shell flex h-16 items-center justify-between gap-4 md:h-[68px]">
        <Logo />

        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Primary" className="flex items-center gap-1">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.84rem] transition-all duration-200 ${
                  isActive(item.href)
                    ? "bg-white/[0.09] text-paper shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]"
                    : "text-paper/65 hover:text-paper"
                }`}
              >
                <span>{item.label}</span>
                {item.href === "/creator-animation" ? (
                  <span className="rounded-full bg-lime/20 px-1.5 py-0.5 text-[0.62rem] font-semibold text-lime ring-1 ring-lime/35">
                    2 Free
                  </span>
                ) : null}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-[#2563eb] to-[#1d4ed8] px-4 py-2 text-[0.82rem] font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] transition hover:brightness-110"
          >
            <span>Get Shortlist</span>
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">

          <button
            type="button"
            onClick={() => setOpenPath((v) => (v === pathname ? null : pathname))}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-10 items-center justify-center rounded-full border border-white/15 text-paper transition-colors hover:bg-white/10 md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[5.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[5.5px] h-px w-4 bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 top-[11px] h-px w-4 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[5.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-white/10 bg-[#050814]/95 backdrop-blur-2xl transition-[max-height,opacity] duration-300 md:hidden ${
          open ? "max-h-[26rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="shell flex flex-col py-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpenPath(null)}
              className={`flex items-center justify-between border-b border-white/10 py-3.5 font-display text-xl tracking-[-0.02em] ${
                isActive(item.href) ? "text-lime" : "text-paper"
              }`}
            >
              {item.label}
              <ArrowUpRight className="size-4 opacity-50" />
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpenPath(null)}
            className="btn btn-lime mt-5 w-full"
          >
            <span>Discuss a campaign</span>
            <ArrowUpRight className="arrow size-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
