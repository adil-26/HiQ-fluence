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
        queueMicrotask(() => setRole("creator"));
      }
    } catch {
      // Ignore query parse failures.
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
    if (!emailPattern.test(email)) nextErrors.email = "Please use a valid email address.";
    if (message.length < 10)
      nextErrors.message = "A short note helps us reply properly.";

    setErrors(nextErrors);
    setServerError("");
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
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
          scope: `${role === "creator" ? "Creator" : "Brand"} — ${String(data.get("scope") ?? "").trim()}`,
          message,
          fax,
        }),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(payload?.error ?? "Something went wrong.");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setServerError(error instanceof Error ? error.message : "Something went wrong. Please email us instead.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-ink/12 bg-paper-2/60 p-8 md:p-10" role="status" aria-live="polite">
        <span className="flex size-11 items-center justify-center rounded-full bg-lime text-ink">
          <Check className="size-5" />
        </span>
        <h2 className="display mt-6 text-[2rem] text-ink">Message received.</h2>
        <p className="mt-3 max-w-[42ch] text-[0.96rem] leading-relaxed text-slate">
          Thanks — it’s with us. We read every enquiry ourselves and reply within two working days.
          If it’s urgent, email{" "}
          <a href="mailto:hello@hiqfluence.com" className="font-medium text-ink underline decoration-ink/30 underline-offset-2">
            hello@hiqfluence.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="link-mark mt-7 inline-flex text-[0.85rem] font-medium text-ink"
        >
          Send another message
          <ArrowUpRight className="size-3.5" />
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-[#0b0b0b]/12 bg-white p-6 shadow-[0_14px_34px_-24px_rgba(11,11,11,0.28)] md:p-8">
      <div className="mb-6">
        <p className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-ink/65">
          I’m reaching out as a
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {(["brand", "creator"] as const).map((value) => {
            const active = role === value;
            const label = value === "brand" ? "Brand / marketer" : "Creator";
            return (
              <button
                key={value}
                type="button"
                onClick={() => setRole(value)}
                className={`rounded-full px-4 py-2 text-[0.78rem] font-medium transition-colors ${
                  active
                    ? "bg-ink text-paper"
                    : "border border-ink/15 bg-paper text-ink/70 hover:border-ink/35 hover:text-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink/70">
            Name <span className="text-signal">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className="field mt-2"
          />
          {errors.name ? <p id="name-error" className="mt-1.5 text-[0.75rem] text-[#b42318]">{errors.name}</p> : null}
        </div>

        <div>
          <label htmlFor="email" className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink/70">
            Email address <span className="text-signal">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="field mt-2"
          />
          {errors.email ? <p id="email-error" className="mt-1.5 text-[0.75rem] text-[#b42318]">{errors.email}</p> : null}
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink/70">
            {role === "creator" ? "Channel / handle" : "Company / website"}
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={role === "creator" ? "e.g. youtube.com/@yourchannel" : "Where you work"}
            className="field mt-2"
          />
        </div>

        <div>
          <label htmlFor="scope" className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink/70">
            {role === "creator" ? "What you need" : "What you’re planning"}
          </label>
          <select id="scope" name="scope" className="field mt-2" defaultValue="">
            <option value="" disabled>
              {role === "creator" ? "Pick one" : "Pick one"}
            </option>
            {role === "creator" ? (
              <>
                <option value="2 Free Animations Trial">2 free animation cuts (test)</option>
                <option value="Per-cut animation">Per-cut animation</option>
                <option value="Batch animation">Regular/batch animation</option>
                <option value="Not sure">Not sure yet</option>
              </>
            ) : (
              <>
                <option value="Creator campaign">Creator campaign</option>
                <option value="Creator shortlist / vetting">Creator shortlist / vetting</option>
                <option value="Ongoing program">Ongoing program</option>
                <option value="Not sure">Not sure yet</option>
              </>
            )}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-ink/70">
          A short note <span className="text-signal">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          maxLength={1200}
          placeholder={
            role === "creator"
              ? "What kind of videos do you make, and where would animation help? A link or timestamp is useful."
              : "What are you launching, who is it for, and when do you want it live?"
          }
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : "message-hint"}
          className="field mt-2 resize-y"
        />
        <div className="mt-1.5 flex items-start justify-between gap-4">
          {errors.message ? (
            <p id="message-error" className="text-[0.75rem] text-[#b42318]">{errors.message}</p>
          ) : (
            <p id="message-hint" className="text-[0.72rem] text-slate/70">A few lines is plenty.</p>
          )}
          <p className="shrink-0 text-[0.65rem] tabular-nums text-slate/50">max 1,200</p>
        </div>
      </div>

      {/* Honeypot */}
      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="fax">Fax number</label>
        <input id="fax" name="fax" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[34ch] text-[0.72rem] leading-relaxed text-slate/70">
          Fields marked <span className="text-signal">*</span> are required. See our{" "}
          <Link href="/privacy" className="underline decoration-ink/30 underline-offset-2 hover:text-ink">
            privacy notice
          </Link>
          .
        </p>
        <Button type="submit" variant="lime" disabled={status === "submitting"} className="shrink-0 disabled:cursor-wait disabled:opacity-70">
          {status === "submitting" ? "Sending…" : "Send message"}
        </Button>
      </div>

      {status === "error" ? (
        <p className="mt-4 rounded-lg border border-[#b42318]/25 bg-[#b42318]/5 px-4 py-3 text-[0.8rem] text-[#b42318]">
          {serverError} You can also email{" "}
          <a href="mailto:hello@hiqfluence.com" className="underline">hello@hiqfluence.com</a>.
        </p>
      ) : null}
    </form>
  );
}
