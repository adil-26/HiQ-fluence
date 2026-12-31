"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { ArrowUpRight } from "@/components/icons";

const nav = [
  { href: "/#services", label: "Solutions" },
  { href: "/#how-we-work", label: "Process" },
  { href: "/#proof", label: "Case Studies" },
  { href: "/#animation", label: "Creators" },
  { href: "/#contact", label: "Contact" },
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

  return (
    <header className="sticky top-0 z-50 border-b border-[#0b0b0b]/10 bg-white/95 text-[#0b0b0b] backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-5 md:h-[76px]">
        <Logo tone="dark" />

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-2 text-[0.88rem] font-medium text-[#0b0b0b]/75 transition-colors duration-200 hover:bg-[#f3f1ec] hover:text-[#e3141c]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#e3141c] px-5 py-2.5 text-[0.84rem] font-semibold text-white transition hover:bg-[#0b0b0b] max-md:hidden"
          >
            <span>Get Shortlist</span>
            <ArrowUpRight className="size-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setOpenPath((v) => (v === pathname ? null : pathname))}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex size-10 items-center justify-center rounded-full border border-[#0b0b0b]/20 text-[#0b0b0b] transition-colors hover:bg-[#f3f1ec] md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-px w-4 bg-current transition-transform duration-300 ${open ? "translate-y-[5.5px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[5.5px] h-px w-4 bg-current transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 top-[11px] h-px w-4 bg-current transition-transform duration-300 ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-[#0b0b0b]/10 bg-white transition-[max-height,opacity] duration-300 md:hidden ${
          open ? "max-h-[24rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Mobile" className="shell flex flex-col py-4">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpenPath(null)}
              className="flex items-center justify-between border-b border-[#0b0b0b]/10 py-3.5 font-display text-xl uppercase tracking-[0.02em] text-[#0b0b0b]"
            >
              {item.label}
              <ArrowUpRight className="size-4 opacity-50" />
            </Link>
          ))}
          <Link href="/#contact" onClick={() => setOpenPath(null)} className="btn btn-lime mt-5 w-full">
            <span>Let’s talk</span>
            <ArrowUpRight className="arrow size-4" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
