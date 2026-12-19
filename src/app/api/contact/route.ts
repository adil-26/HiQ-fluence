import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const dataDir = path.join(process.cwd(), ".data");
const leadsFile = path.join(dataDir, "contact-leads.jsonl");

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const raw = await readFile(leadsFile, "utf8");
    const leads = raw
      .split("\n")
      .filter(Boolean)
      .map((line) => JSON.parse(line))
      .reverse();
    return NextResponse.json({ leads });
  } catch {
    return NextResponse.json({ leads: [] });
  }
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(payload.name ?? "").trim();
  const email = String(payload.email ?? "").trim().toLowerCase();
  const company = String(payload.company ?? "").trim();
  const scope = String(payload.scope ?? "").trim();
  const message = String(payload.message ?? "").trim();
  const fax = String(payload.fax ?? "").trim();

  // Honeypot: pretend success so bots do not retry.
  if (fax) {
    return NextResponse.json({ ok: true });
  }

  if (name.length < 2 || !emailPattern.test(email) || message.length < 10) {
    return NextResponse.json(
      { error: "Please check the name, email and short note fields." },
      { status: 400 },
    );
  }

  if (message.length > 1200) {
    return NextResponse.json(
      { error: "That message is a little too long. Please trim it to 1,200 characters." },
      { status: 400 },
    );
  }

  const entry = {
    name,
    email,
    company,
    scope,
    message,
    receivedAt: new Date().toISOString(),
  };

  // Persist every valid enquiry locally so leads are never lost even without SMTP configured.
  try {
    await mkdir(dataDir, { recursive: true });
    await appendFile(leadsFile, `${JSON.stringify(entry)}\n`, "utf8");
  } catch (err) {
    console.error("[contact] local save warning:", err);
  }

  // Optional webhook forwarding (Slack/Make/Zapier/n8n) if configured in .env.local
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: `New HiQfluence Lead: ${name} (${email})${company ? ` — ${company}` : ""}${scope ? ` [${scope}]` : ""}\n${message}`,
        ...entry,
      }),
    }).catch((err) => console.error("[contact] webhook error:", err));
  }

  // Optional Resend email forwarding if configured in .env.local
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL || "hello@hiqfluence.com";
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "HiQfluence <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `HiQfluence Enquiry: ${name}${scope ? ` (${scope})` : ""}`,
        text: `Name: ${name}\nEmail: ${email}\nURL / Handle: ${company || "—"}\nScope: ${scope || "—"}\n\nNote:\n${message}`,
      }),
    }).catch((err) => console.error("[contact] resend error:", err));
  }

  return NextResponse.json({ ok: true });
}
