import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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
  const message = String(payload.message ?? "").trim();
  const fax = String(payload.fax ?? "").trim();

  // Honeypot: pretend success so bots do not retry.
  if (fax) {
    return NextResponse.json({ ok: true });
  }

  if (name.length < 2 || !emailPattern.test(email) || message.length < 20) {
    return NextResponse.json(
      { error: "Please check the name, email and message fields." },
      { status: 400 },
    );
  }

  if (message.length > 1200) {
    return NextResponse.json(
      { error: "That message is a little too long. Please trim it to 1,200 characters." },
      { status: 400 },
    );
  }

  // Demo transport: replace with your CRM/email provider in production.
  // Deliberately not storing submissions on disk.
  console.info("[contact] new enquiry", {
    name,
    email,
    company,
    receivedAt: new Date().toISOString(),
    messageLength: message.length,
  });

  return NextResponse.json({ ok: true });
}
