import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { AdminGate } from "@/components/admin-gate";
import { AdminConsoleClient } from "@/components/admin-console-client";

export const metadata: Metadata = {
  title: "Admin Workspace",
  description: "Private internal agency workspace for outreach sheets and Pitch Studio.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <PageHero
        eyebrow="Internal Admin Panel"
        title={
          <>
            Outreach sheets &amp;{" "}
            <span className="serif-accent text-lime">Pitch Studio.</span>
          </>
        }
        intro="Private agency console containing creator outreach databases (305 creators), 66 verified brand decision-makers, 1,022 YouTube API sponsor rows, and Fireflies AskFred email drafting."
        aside={
          <div className="w-full rounded-xl border border-white/12 bg-white/[0.03] p-5 md:max-w-xs">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-paper/35">
              Private Data Only
            </p>
            <p className="mt-2 text-[0.95rem] font-medium text-paper">
              305 Creators · 66 Brands · 1,022 API Rows
            </p>
            <p className="mt-2 text-[0.78rem] leading-relaxed text-paper/50">
              Hidden from public navigation, sitemaps, and search indexing.
            </p>
          </div>
        }
      />

      <Suspense
        fallback={
          <section className="py-16">
            <div className="shell text-sm text-slate">Checking admin session…</div>
          </section>
        }
      >
        <AdminGate workspaceName="HiQfluence Admin">
          <section className="py-10 md:py-14">
            <div className="shell">
              <AdminConsoleClient />
            </div>
          </section>
        </AdminGate>
      </Suspense>
    </>
  );
}
