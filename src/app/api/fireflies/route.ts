import { NextResponse } from "next/server";

const FIREFLIES_GRAPHQL_URL = "https://api.fireflies.ai/graphql";

const LOAD_WORKSPACE_QUERY = `
  query LoadFirefliesWorkspace($limit: Int, $keyword: String) {
    transcripts(limit: $limit, keyword: $keyword) {
      id
      title
      date
      duration
      summary {
        short_summary
        overview
        action_items
        keywords
      }
    }
    askfred_threads {
      id
      title
      transcript_id
      created_at
    }
  }
`;

const CREATE_ASKFRED_MUTATION = `
  mutation CreateAskFredMail($input: CreateAskFredThreadInput!) {
    createAskFredThread(input: $input) {
      message {
        id
        thread_id
        answer
        status
        created_at
      }
    }
  }
`;

type FirefliesTranscript = {
  id: string;
  title?: string | null;
  date?: number | string | null;
  duration?: number | null;
  summary?: {
    short_summary?: string | null;
    overview?: string | null;
    action_items?: string[] | string | null;
    keywords?: string[] | string | null;
  } | null;
};

type AskFredThread = {
  id: string;
  title: string;
  transcript_id?: string | null;
  created_at: string;
};

function normalizeList(value: string[] | string | null | undefined): string[] {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }
  return String(value)
    .split(/\r?\n|•/)
    .map((line) => line.replace(/^[-*]\s*/, "").trim())
    .filter(Boolean);
}

function parseAskFredEmail(answer: string, fallbackSubject: string): {
  subject: string;
  body: string;
} {
  const cleaned = answer.replace(/\*\*/g, "").trim();
  const lines = cleaned.split(/\r?\n/);
  let subject = fallbackSubject;
  const bodyLines: string[] = [];

  for (const line of lines) {
    const trimmed = line.trim();
    if (/^to:\s*/i.test(trimmed)) continue;
    const subjMatch = trimmed.match(/^subject:\s*(.+)$/i);
    if (subjMatch) {
      subject = subjMatch[1].trim();
      continue;
    }
    bodyLines.push(line);
  }

  const body = bodyLines.join("\n").replace(/^\n+/, "").trim();
  return { subject, body: body || cleaned };
}

async function callFireflies<T>(
  apiKey: string,
  query: string,
  variables: Record<string, unknown>,
): Promise<T> {
  const res = await fetch(FIREFLIES_GRAPHQL_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "User-Agent": "HiQfluence-PitchStudio/1.0",
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  const data = (await res.json()) as {
    data?: T;
    errors?: Array<{ message?: string }>;
  };

  if (!res.ok || data.errors?.length) {
    const msg =
      data.errors?.map((e) => e.message).filter(Boolean).join("; ") ||
      `Fireflies API returned status ${res.status}.`;
    throw new Error(msg);
  }

  if (!data.data) {
    throw new Error("Empty response from Fireflies API.");
  }

  return data.data;
}

export async function GET() {
  const configured = Boolean(process.env.FIREFLIES_API_KEY?.trim());
  return NextResponse.json({ configured });
}

export async function POST(request: Request) {
  let payload: Record<string, unknown> = {};
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }

  const sessionKey = String(payload.apiKey ?? "").trim();
  const apiKey = sessionKey || process.env.FIREFLIES_API_KEY?.trim() || "";

  if (!apiKey) {
    return NextResponse.json(
      {
        needsKey: true,
        error:
          "No Fireflies API key found. Add FIREFLIES_API_KEY to hiqfluence-site/.env.local or paste your key in the session field above.",
      },
      { status: 400 },
    );
  }

  const action = String(payload.action ?? "list");

  // Action 1: Write email live via Fireflies AskFred AI
  if (action === "write_mail") {
    const targetName = String(payload.targetName ?? "").trim();
    const targetType = String(payload.targetType ?? "creator").trim(); // creator | brand
    const niche = String(payload.niche ?? "").trim();
    const brandName = String(payload.brandName ?? "ProtoArc").trim();
    const productFocus = String(payload.productFocus ?? "").trim();
    const recentSponsor = String(payload.recentSponsor ?? "").trim();
    const mode = String(payload.mode ?? "initial").trim(); // initial | followup
    const followupStage = String(payload.followupStage ?? "day3_bump").trim(); // day3_bump | day7_proof | day12_breakup
    const originalSubject = String(payload.originalSubject ?? "").trim().replace(/^re:\s*/i, "");
    const originalBody = String(payload.originalBody ?? "").trim();
    const notes = String(payload.notes ?? "").trim();
    const fallbackSubject = String(
      payload.fallbackSubject ??
        (mode === "followup" && originalSubject
          ? `Re: ${originalSubject}`
          : `Paid integration: ${brandName} x ${targetName}`),
    );

    if (!targetName) {
      return NextResponse.json({ error: "Missing targetName for AskFred." }, { status: 400 });
    }

    const followupInstruction =
      followupStage === "day7_proof"
        ? `Stage: Day-7 Proof & Fresh Angle Follow-Up (creator did not reply to Day-0 or Day-3).
- Reference their niche or recent sponsor proof (${recentSponsor || "recent video cadence"}) naturally in 1 line.
- Offer a concrete 60s test/comparison slot + free hardware/kit sent first to keep.
- Keep it 50-65 words, conversational, zero fluff.
- Close with an easy yes/no prompt: "Open to testing a kit for Q1, or are your slots packed right now?"`
        : followupStage === "day12_breakup"
          ? `Stage: Day-12 Polite Breakup Follow-Up (final gentle check).
- Keep it 35-45 words total.
- Respect their inbox, leave the door open, and ask: "Should I close the loop on ${brandName} for Q1, or check back next month?"`
          : `Stage: Day-3 Short Thread Bump (creator has not replied to the initial pitch).
- Keep it 45-60 words max — punchy, warm, zero guilt-tripping.
- Highlight the lowest-friction next step: shipping a zero-obligation ${productFocus || brandName} sample first to test in their studio before locking a paid 60s slot, or sharing their Q1 rate card.`;

    const prompt =
      targetType === "brand"
        ? mode === "followup"
          ? `Write a concise 45-60 word agency follow-up email using AIDA + PAS in a crisp conversational tone.
Target brand: ${targetName} (${niche})
Proof they sponsor YouTube: ${recentSponsor || "recent YouTube creator integration"}
Original Subject: ${originalSubject || `YouTube Creator Roster for ${targetName}`}
${followupStage === "day12_breakup" ? "Stage: Final polite close-the-loop bump." : followupStage === "day7_proof" ? "Stage: Day-7 proof bump offering 3-5 matched 50K-100K US/UK creators with rate cards." : "Stage: Day-3 friendly thread bump in the same conversation."}
Sender: Adil Imteyaz, HiQfluence
${notes ? `Extra context: ${notes}` : ""}
Return ONLY:
Subject: Re: ${originalSubject || `YouTube Creator Roster for ${targetName}`}

<email body signed Adil Imteyaz>`
          : `Write a concise 70-85 word agency outreach email using AIDA + PAS + Benefits over Features in a conversational tone.
Target brand: ${targetName} (${niche})
Proof they sponsor YouTube: ${recentSponsor || "recent YouTube creator integration"}
Sender: Adil Imteyaz, HiQfluence (influencer agency with vetted US/UK YouTube creators getting 50K-100K+ consistent views).
Pitch a curated creator roster for Q1 2027.
${notes ? `Extra context: ${notes}` : ""}
Return ONLY:
Subject: <punchy subject line>

<email body signed Adil Imteyaz>`
        : mode === "followup"
          ? `Write a follow-up email for a YouTube creator who did NOT reply to our initial sponsorship pitch.
Creator: ${targetName} (${niche})
Sponsor Brand: ${brandName}
Product / SKU to try first: ${productFocus || "creator hardware"}
${recentSponsor ? `Creator context / recent sponsor: ${recentSponsor}` : ""}
Original Subject: ${originalSubject || fallbackSubject}
${originalBody ? `Summary of what we already sent: ${originalBody.slice(0, 220)}` : ""}
${notes ? `Extra meeting angle: ${notes}` : ""}
${followupInstruction}
Rules:
- Conversational, peer-to-peer creator tone (no corporate jargon like "synergy" or "hope this finds you well").
- Sign off: Adil
Return ONLY:
Subject: Re: ${originalSubject || fallbackSubject.replace(/^re:\s*/i, "")}

<email body>`
          : `Write a concise 70-80 word creator sponsorship cold pitch email using AIDA + PAS + Benefits over Features in a conversational tone.
Creator: ${targetName} (${niche})
Brand: ${brandName}
Product / Use case: ${productFocus || "creator hardware"}
${recentSponsor ? `Creator's recent sponsor / context: ${recentSponsor}` : ""}
${notes ? `Extra meeting angle: ${notes}` : ""}
Rules:
- Hook must be a punchy 2-beat Subject line + 1-2 line creator-specific pain opener.
- Offer must ask for a paid 60-second integration and mention sending a free kit to try first, showing a real product use case.
- Simple energetic CTA ("Got a slot? Send me your rate!").
- Sign off: Adil
Return ONLY:
Subject: <subject>

<email body>`;

    try {
      const result = await callFireflies<{
        createAskFredThread: {
          message: {
            id: string;
            thread_id: string;
            answer: string;
            status: string;
            created_at: string;
          };
        };
      }>(apiKey, CREATE_ASKFRED_MUTATION, {
        input: { query: prompt },
      });

      const msg = result.createAskFredThread.message;
      const parsed = parseAskFredEmail(msg.answer || "", fallbackSubject);
      return NextResponse.json({
        subject: parsed.subject,
        body: parsed.body,
        rawAnswer: msg.answer,
        threadId: msg.thread_id,
      });
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : "AskFred generation failed." },
        { status: 502 },
      );
    }
  }

  // Action 2 (default): List Fireflies transcripts + AskFred threads
  const rawLimit = Number(payload.limit ?? 12);
  const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(rawLimit, 1), 25) : 12;
  const keyword = String(payload.keyword ?? "").trim();

  const variables: Record<string, unknown> = { limit };
  if (keyword) {
    variables.keyword = keyword;
  }

  try {
    const data = await callFireflies<{
      transcripts?: FirefliesTranscript[];
      askfred_threads?: AskFredThread[];
    }>(apiKey, LOAD_WORKSPACE_QUERY, variables);

    const transcripts = (data.transcripts ?? []).map((item) => ({
      id: item.id,
      title: item.title?.trim() || "Untitled meeting",
      date: item.date ?? null,
      durationMinutes:
        typeof item.duration === "number" ? Math.round(item.duration) : null,
      shortSummary: item.summary?.short_summary?.trim() || "",
      overview: item.summary?.overview?.trim() || "",
      actionItems: normalizeList(item.summary?.action_items),
      keywords: normalizeList(item.summary?.keywords),
    }));

    const askfredThreads = (data.askfred_threads ?? []).map((t) => ({
      id: t.id,
      title: t.title,
      createdAt: t.created_at,
    }));

    return NextResponse.json({ transcripts, askfredThreads });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Could not reach Fireflies API. Check your network connection and API key.",
      },
      { status: 502 },
    );
  }
}
