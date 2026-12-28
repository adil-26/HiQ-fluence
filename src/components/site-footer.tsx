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
    <footer className="border-t border-white/10 bg-ink text-paper">
      <div className="shell flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed text-paper/60">
            Influencer marketing for brands, and animation support for creators.
          </p>
          <a href="mailto:hello@hiqfluence.com" className="link-mark mt-4 inline-flex text-sm text-paper/85 hover:text-lime">
            hello@hiqfluence.com
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.8rem] text-paper/55">
          <Link href="/#proof" className="hover:text-paper">Video Proof</Link>
          <Link href="/#brands" className="hover:text-paper">For Brands</Link>
          <Link href="/#animation" className="hover:text-paper">Creator Animation</Link>
          <Link href="/#guarantee" className="hover:text-paper">Guarantee</Link>
          <Link href="/#contact" className="hover:text-paper">Contact</Link>
          <span className="text-paper/25">|</span>
          <span>© 2026 HiQfluence</span>
        </div>
      </div>
    </footer>
  );
}
