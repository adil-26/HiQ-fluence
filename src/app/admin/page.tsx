import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminGate } from "@/components/admin-gate";
import { AdminConsoleClient } from "@/components/admin-console-client";

export const metadata: Metadata = {
  title: "Admin Workspace",
  description: "Private internal agency workspace for outreach sheets and Pitch Studio.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-ink text-sm text-paper/70">
          Loading Admin Console…
        </div>
      }
    >
      <AdminGate workspaceName="HiQfluence Admin">
        <AdminConsoleClient />
      </AdminGate>
    </Suspense>
  );
}
