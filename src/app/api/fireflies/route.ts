import { NextResponse } from "next/server";

const FIREFLIES_GRAPHQL_URL = "https://api.fireflies.ai/graphql";

const TRANSCRIPTS_QUERY = `
  query RecentTranscripts($limit: Int, $keyword: String) {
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

  const rawLimit = Number(payload.limit ?? 12);
  const limit = Number.isFinite(rawLimit) ? Math.min(Math.max(rawLimit, 1), 25) : 12;
  const keyword = String(payload.keyword ?? "").trim();

  const variables: Record<string, unknown> = { limit };
  if (keyword) {
    variables.keyword = keyword;
  }

  try {
    const res = await fetch(FIREFLIES_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        query: TRANSCRIPTS_QUERY,
        variables,
      }),
      cache: "no-store",
    });

    const data = (await res.json()) as {
      data?: { transcripts?: FirefliesTranscript[] };
      errors?: Array<{ message?: string }>;
    };

    if (!res.ok || data.errors?.length) {
      const msg =
        data.errors?.map((e) => e.message).filter(Boolean).join("; ") ||
        `Fireflies API returned status ${res.status}.`;
      return NextResponse.json({ error: msg }, { status: res.ok ? 400 : res.status });
    }

    const transcripts = (data.data?.transcripts ?? []).map((item) => ({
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

    return NextResponse.json({ transcripts });
  } catch {
    return NextResponse.json(
      { error: "Could not reach Fireflies API. Check your network connection and API key." },
      { status: 502 },
    );
  }
}
