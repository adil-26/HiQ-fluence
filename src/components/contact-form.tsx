"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/button-link";
import { ArrowUpRight, Check } from "@/components/icons";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "submitting" | "success" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactForm() {
  const [role, setRole] = useState<"brand" | "creator">("brand");
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("role") === "creator") {
        // Set on next microtask to stay clean with React effect rules
        queueMicrotask(() => setRole("creator"));
      }
    } catch {
      // Ignore query parse failures
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const fax = String(data.get("fax") ?? "").trim();

    const nextErrors: Errors = {};
    if (name.length < 2) nextErrors.name = "Please tell us your name.";
    if (!emailPattern.test(email))
      nextErrors.email = "Please use a valid email address.";
    if (message.length < 10)
      nextErrors.message =
        "A short note about the product or channel helps us reply properly.";

    setErrors(nextErrors);
    setServerError("");
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      const el = form.querySelector<HTMLElement>(`[name="${first}"]`);
      el?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company: String(data.get("company") ?? "").trim(),
          scope: `${role === "creator" ? "Creator" : "Brand"} · ${String(data.get("scope") ?? "").trim()}`,
          message,
          fax,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(payload?.error ?? "Something went wrong.");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setServerError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please email us instead.",
      );
    }
  }

  if (status === "success") {
    return (
      <div
        className="telemetry-panel rounded-2xl p-8 md:p-10"
        role="status"
        aria-live="polite"
      >
        <span className="flex size-11 items-center justify-center rounded-full bg-[#6ee7b7] text-[#050a08]">
          <Check className="size-5" />
        </span>
        <h2 className="display mt-6 text-[2rem] text-paper">Message sent.</h2>
        <p className="mt-3 max-w-[42ch] text-[0.95rem] leading-relaxed text-paper/65">
          Thanks — it has landed. We read every enquiry ourselves and reply within two
          working days. If urgent, email{" "}
          <a
            href="mailto:hello@hiqfluence.com"
            className="font-medium text-[#6ee7b7] underline underline-offset-4"
          >
            hello@hiqfluence.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-7 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#6ee7b7] hover:underline"
        >
          SEND ANOTHER MESSAGE
          <ArrowUpRight className="size-3.5" />
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="telemetry-panel rounded-2xl p-6 md:p-8"
    >
      <div className="mb-6">
        <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-paper/60">
          I AM REACHING OUT AS A
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setRole("brand")}
            className={`rounded-lg px-4 py-2 font-mono text-xs font-semibold transition ${
              role === "brand"
                ? "bg-[#6ee7b7] text-[#050a08]"
                : "border border-white/15 bg-white/[0.03] text-paper/75 hover:border-emerald-400/40"
            }`}
          >
            Influencer Marketing (For Brands)
          </button>
          <button
            type="button"
            onClick={() => setRole("creator")}
            className={`rounded-lg px-4 py-2 font-mono text-xs font-semibold transition ${
              role === "creator"
                ? "bg-[#6ee7b7] text-[#050a08]"
                : "border border-white/15 bg-white/[0.03] text-paper/75 hover:border-emerald-400/40"
            }`}
          >
            Creator Animation (First 2 Free)
          </button>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.12em] text-paper/65"
          >
            Name <span className="text-[#6ee7b7]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="field-dark mt-2"
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-[0.75rem] text-red-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="email"
            className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.12em] text-paper/65"
          >
            Email address <span className="text-[#6ee7b7]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="field-dark mt-2"
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-[0.75rem] text-red-400">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="company"
            className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-slate-200"
          >
            Product URL or Channel Handle
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={
              role === "creator"
                ? "e.g. youtube.com/@YourChannel"
                : "e.g. https://yourbrand.com"
            }
            className="field-dark mt-2"
          />
        </div>

        <div>
          <label
            htmlFor="scope"
            className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-slate-200"
          >
            {role === "creator" ? "Channel Tier / Goal" : "Campaign Sprint Budget"}
          </label>
          <select
            id="scope"
            name="scope"
            className="field-dark mt-2 bg-[#0b101d]"
            defaultValue=""
          >
            <option value="" disabled>
              {role === "creator" ? "Select your channel focus" : "Select approximate range"}
            </option>
            {role === "creator" ? (
              <>
                <option value="2 Free Animations Trial">First 2 Free Animations ($0)</option>
                <option value="10K-50K Channel + Animation">10K–50K Views · Per-Cut Pack</option>
                <option value="50K+ Brand Deals & Animation">50K+ Views · Sponsorships & Animation</option>
              </>
            ) : (
              <>
                <option value="Sprint Test ($2.5k-$5k)">3–5 Creator Sprint ($2.5k–$5k)</option>
                <option value="Growth Batch ($5k-$12k)">Growth Batch ($5k–$12k)</option>
                <option value="Quarterly Pipeline ($12k+)">Quarterly Pipeline ($12k+)</option>
                <option value="Custom / Need Advice">Not decided — advise on budget</option>
              </>
            )}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] text-slate-200"
        >
          Short Note <span className="text-emerald-300">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          maxLength={1200}
          placeholder={
            role === "creator"
              ? "Which 2 free animation styles do you want to try (or drop a voiceover note)?"
              : "Product, target audience, and ideal launch month."
          }
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : "message-hint"}
          className="field-dark mt-2 resize-y"
        />
        <div className="mt-1.5 flex items-start justify-between gap-4">
          {errors.message ? (
            <p id="message-error" className="text-xs text-red-400">
              {errors.message}
            </p>
          ) : (
            <p id="message-hint" className="text-xs text-slate-300">
              Direct reply from Adil or Areeb within 48 hours · hello@hiqfluence.com
            </p>
          )}
          <p className="shrink-0 font-mono text-xs tabular-nums text-slate-400">
            max 1,200
          </p>
        </div>
      </div>

      {/* Honeypot. People never see it; bots usually fill it. */}
      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="fax">Fax number</label>
        <input id="fax" name="fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[34ch] text-[0.72rem] leading-relaxed text-paper/50">
          Fields marked <span className="text-[#6ee7b7]">*</span> are required. See
          our{" "}
          <Link href="/privacy" className="text-paper/75 underline underline-offset-2 hover:text-[#6ee7b7]">
            privacy notice
          </Link>
          .
        </p>
        <Button
          type="submit"
          variant="lime"
          disabled={status === "submitting"}
          className="shrink-0 !rounded-lg !bg-[#6ee7b7] !font-mono !text-xs !font-bold !text-[#050a08] disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? "SENDING…" : "SEND MESSAGE"}
        </Button>
      </div>

      {status === "error" ? (
        <p className="mt-4 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-[0.8rem] text-red-300">
          {serverError} You can also email{" "}
          <a href="mailto:hello@hiqfluence.com" className="underline">
            hello@hiqfluence.com
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
