"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "@/components/icons";

export function AdminLoginForm({ workspaceName }: { workspaceName: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Sign in failed.");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-ink/15 bg-paper p-8 shadow-sm">
      <p className="eyebrow text-slate">Private Agency Workspace</p>
      <h2 className="display mt-3 text-2xl text-ink">
        Sign in to {workspaceName}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-slate">
        Outreach spreadsheets, creator emails, brand contacts, and Fireflies
        AskFred tools are kept private behind admin sign-in and excluded from
        the public site.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="admin-password"
            className="block text-xs font-medium uppercase tracking-[0.12em] text-ink/75"
          >
            Admin Passcode
          </label>
          <input
            id="admin-password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter ADMIN_PASSWORD"
            className="field mt-2"
          />
        </div>

        {error ? (
          <p className="rounded-xl border border-signal/40 bg-signal/10 px-3.5 py-2.5 text-xs text-ink">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="btn btn-ink w-full justify-center disabled:opacity-60"
        >
          <span>{loading ? "Signing in…" : "Open Admin Panel"}</span>
          <ArrowUpRight className="arrow size-3.5" />
        </button>
      </form>
    </div>
  );
}
