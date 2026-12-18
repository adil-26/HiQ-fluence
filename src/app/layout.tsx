import type { Metadata } from "next";
import { Inter, Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hiqfluence.example"),
  title: {
    default: "HiQfluence — Influencer marketing for brands",
    template: "%s — HiQfluence",
  },
  description:
    "HiQfluence connects brands with vetted YouTube and social media creators, then runs the partnership from the first email to the final report.",
  applicationName: "HiQfluence",
  keywords: [
    "influencer marketing agency",
    "YouTube creator partnerships",
    "B2B influencer marketing",
    "creator discovery",
    "SaaS influencer marketing",
  ],
  openGraph: {
    type: "website",
    siteName: "HiQfluence",
    title: "HiQfluence — Influencer marketing for brands",
    description:
      "Vetted creators. Clear terms. Honest reporting. An influencer marketing agency for products people research before they buy.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "HiQfluence — Influencer marketing for brands",
    description:
      "Vetted creators. Clear terms. Honest reporting. An influencer marketing agency for products people research before they buy.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interTight.variable} ${instrument.variable}`}
    >
      <body className="min-h-dvh bg-[#050a08] text-paper antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="page-enter">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
