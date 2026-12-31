"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { ArrowUpRight } from "@/components/icons";

export function SiteFooter() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-[#0b0b0b]/12 bg-white text-[#0b0b0b]">
      <div className="shell flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo tone="dark" />
          <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed text-[#555555]">
            US &amp; UK creator partnerships that convert — plus in-house retention animation for YouTube creators.
          </p>
          <a href="mailto:hello@hiqfluence.com" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#e3141c] hover:text-[#0b0b0b]">
            hello@hiqfluence.com
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.82rem] font-medium text-[#555555]">
          <Link href="/" className="hover:text-[#e3141c]">Home</Link>
          <Link href="/services" className="hover:text-[#e3141c]">Our Solutions</Link>
          <Link href="/brands" className="hover:text-[#e3141c]">Brands</Link>
          <Link href="/creator-animation" className="hover:text-[#e3141c]">Creators</Link>
          <Link href="/about" className="hover:text-[#e3141c]">About</Link>
          <Link href="/contact" className="hover:text-[#e3141c]">Contact</Link>
          <Link href="/privacy" className="hover:text-[#e3141c]">Privacy</Link>
          <span className="text-[#0b0b0b]/25">|</span>
          <span>United States &amp; United Kingdom</span>
          <span className="text-[#0b0b0b]/25">|</span>
          <span>© 2026 HiQfluence</span>
        </div>
      </div>
    </footer>
  );
}
