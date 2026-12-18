"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BrandSheetsClient } from "@/components/brand-sheets-client";
import { PitchStudioClient } from "@/components/pitch-studio-client";

export function AdminConsoleClient() {
  const router = useRouter();
  const [view, setView] = useState<"pitch-studio" | "brand-sheets">("pitch-studio");
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink/15 bg-paper-2/50 px-5 py-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setView("pitch-studio")}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              view === "pitch-studio"
                ? "bg-ink text-paper"
                : "border border-ink/20 bg-paper text-ink hover:border-ink"
            }`}
          >
            Pitch Studio (AskFred &amp; Pitches)
          </button>
          <button
            type="button"
            onClick={() => setView("brand-sheets")}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
              view === "brand-sheets"
                ? "bg-ink text-paper"
                : "border border-ink/20 bg-paper text-ink hover:border-ink"
            }`}
          >
            Brand Details &amp; Raw API Sheets (8 Tabs)
          </button>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          disabled={signingOut}
          className="rounded-full border border-ink/20 bg-paper px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-signal hover:text-ink"
        >
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>

      {view === "pitch-studio" ? <PitchStudioClient /> : <BrandSheetsClient />}
    </div>
  );
}
