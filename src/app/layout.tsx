import type { Metadata } from "next";
import { Anton, Epilogue, Inter, Instrument_Serif, Lora } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const epilogue = Epilogue({
  subsets: ["latin"],
  variable: "--font-epilogue",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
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
      className={`${inter.variable} ${epilogue.variable} ${anton.variable} ${instrument.variable} ${lora.variable}`}
    >
      <body className="min-h-dvh bg-paper text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#e3141c] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
