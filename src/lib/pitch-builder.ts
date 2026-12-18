import type { CreatorLead } from "@/lib/creators-data";
import { techLineupData } from "@/lib/tech-lineup-data";

export type CampaignKey = "ceptics" | "protoarc" | "techlineup";

export type PitchBrief = {
  brandName: string;
  productFocus: string;
  slotFormat: string;
  kitOffer: string;
  ctaLine: string;
  senderName: string;
  meetingNotes: string;
};

export const defaultCepticsBrief: PitchBrief = {
  brandName: "Ceptics",
  productFocus: "fast GaN chargers and universal travel adapters",
  slotFormat: "paid 60-second integration",
  kitOffer: "We’ll send a kit to try first.",
  ctaLine: "Got a slot? Send me your rate!",
  senderName: "Adil",
  meetingNotes: "",
};

export const defaultProtoarcBrief: PitchBrief = {
  brandName: "ProtoArc",
  productFocus: "ergonomic keyboards, mice, and workspace chairs",
  slotFormat: "paid 60-second integration",
  kitOffer: "We’ll send a kit to try first.",
  ctaLine: "Got a slot? Send me your rate!",
  senderName: "Adil",
  meetingNotes: "",
};

export const defaultTechLineupBrief: PitchBrief = {
  brandName: "ProtoArc / Chillblast",
  productFocus: "custom UK gaming PCs and ergonomic desk gear",
  slotFormat: "paid 60-second integration",
  kitOffer: "We’ll send a kit or test rig to try first.",
  ctaLine: "Got a slot? Send me your rate!",
  senderName: "Adil",
  meetingNotes: "",
};

export const techLineupCreatorsData: CreatorLead[] = techLineupData.map((r) => ({
  id: r.rank,
  name: r.name,
  country: r.location,
  category: `${r.brandTarget} · ${r.subNiche}`,
  niche: r.niche,
  subNiche: r.subNiche,
  tier: r.brandTarget,
  channelUrl: r.channelUrl,
  contact: r.contact,
  igHandle: r.igHandle || undefined,
  subscribers: r.subs,
  viewRange: r.viewBand,
  avgViews: r.avgViews,
  medianViews: r.medianViews,
  in50to100kPct: r.in50to100kPct,
  uploads90d: r.uploads90d,
  daysSinceLast: r.daysSinceLast,
  viewBand: r.viewBand,
  uploaderTier: r.uploaderTier,
  sponsor: r.matchedProduct,
  apiSponsors12Mo: r.lastSponsors,
  focus: `${r.brandTarget} SKU: ${r.matchedProduct} (${r.niche})`,
  subject: r.subject,
  emailBody: r.emailBody,
  followUpEmail: r.followUpEmail,
  igDmFollowUp: r.igDmFollowUp,
  status: r.status,
}));

const emailRegex = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;

export function extractPrimaryEmail(contact: string): string | null {
  const match = contact.match(emailRegex);
  return match ? match[0] : null;
}

export function extractGreetingName(creatorName: string): string {
  return creatorName.replace(/\s*\([^)]*\)\s*/g, "").trim() || creatorName;
}

/**
 * Rebuild a creator pitch using the concise Discover Connection structure
 * whenever the user customizes the brief or pulls context from Fireflies.
 */
export function buildPitchFromBrief(
  creator: CreatorLead,
  brief: PitchBrief,
  campaign: CampaignKey = "ceptics",
): { subject: string; body: string } {
  if (creator.status.toLowerCase().includes("do not pitch")) {
    return {
      subject: creator.subject,
      body: creator.emailBody,
    };
  }

  const baseDefault =
    campaign === "protoarc"
      ? defaultProtoarcBrief
      : campaign === "techlineup"
        ? defaultTechLineupBrief
        : defaultCepticsBrief;

  const brand = brief.brandName.trim() || baseDefault.brandName;
  const product = brief.productFocus.trim() || baseDefault.productFocus;
  const slot = brief.slotFormat.trim() || "paid 60-second integration";
  const offer = brief.kitOffer.trim() || "We’ll send a kit to try first.";
  const cta = brief.ctaLine.trim() || "Got a slot? Send me your rate!";
  const sender = brief.senderName.trim() || "Adil";

  const isDefaultBrief =
    brand.toLowerCase() === baseDefault.brandName.toLowerCase() &&
    product === baseDefault.productFocus &&
    slot === baseDefault.slotFormat &&
    offer === baseDefault.kitOffer &&
    cta === baseDefault.ctaLine &&
    !brief.meetingNotes.trim();

  if (isDefaultBrief) {
    return {
      subject: creator.subject,
      body:
        sender === "Adil"
          ? creator.emailBody
          : creator.emailBody.replace(/\nAdil$/, `\n${sender}`),
    };
  }

  // Keep the creator-specific opening hook from the curated sheet,
  // and adapt the integration paragraph + CTA to the Fireflies brief.
  const parts = creator.emailBody.split(/\n\n+/);
  const greeting = parts[0] || `Hey ${extractGreetingName(creator.name)} team,`;
  const hook =
    parts[1] ||
    `Shooting ${creator.focus.toLowerCase()} takes the right everyday gear—especially when your workflow gets busy.`;

  const catLower = creator.category.toLowerCase();
  const isTechCampaign = campaign === "protoarc" || campaign === "techlineup";
  const videoType = isTechCampaign
    ? catLower.includes("chillblast") || catLower.includes("pc gaming")
      ? "PC build or gaming hardware"
      : catLower.includes("chair") || catLower.includes("ergonomic")
        ? "ergonomic desk"
        : catLower.includes("keyboard") || catLower.includes("mice")
          ? "peripheral"
          : "desk setup"
    : catLower.includes("hitchhiking")
      ? "adventure"
      : catLower.includes("sailing")
        ? "sailing"
        : catLower.includes("vanlife") || catLower.includes("rv")
          ? "road-trip"
          : catLower.includes("food")
            ? "food travel"
            : "travel";

  const contextNote = brief.meetingNotes.trim()
    ? ` (${brief.meetingNotes.trim().replace(/\.$/, "")})`
    : "";

  const pitchParagraph = isTechCampaign
    ? `Could we book a ${slot} in an upcoming ${videoType} video? You could show how ${brand} (${product}) upgrades your daily setup${contextNote}, so your viewers get a practical upgrade. ${offer}`
    : `Could we book a ${slot} in an upcoming ${videoType} video? You could show how you use ${brand} (${product}) on the road${contextNote}, so your gear and audience stay ready without skipping a beat. ${offer}`;

  return {
    subject: creator.subject,
    body: `${greeting}\n\n${hook}\n\n${pitchParagraph}\n\n${cta}\n\n${sender}`,
  };
}

export type FollowUpStage = "day3_bump" | "day7_proof" | "day12_breakup";

function cleanSponsorProof(apiSponsors?: string): string | null {
  if (!apiSponsors) return null;
  const trimmed = apiSponsors.trim();
  if (!trimmed || trimmed.startsWith("[") || trimmed.toLowerCase().includes("none detected")) {
    return null;
  }
  const first = trimmed.split(";")[0]?.trim() || trimmed;
  return first.slice(0, 56);
}

/**
 * Generates concrete, visual, falsifiable 2-line-paragraph ("Monkey Bars") follow-ups
 * modeled on Harry Dry's Three Rules (Visualize, Falsify, Only You Can Say It).
 * Works locally with zero API key needed.
 */
export function buildHarryDryFollowUp(
  creator: CreatorLead,
  stage: FollowUpStage,
  campaign: CampaignKey = "protoarc",
  senderName = "Adil",
): { subject: string; body: string } {
  const first = extractGreetingName(creator.name).split(" ")[0] || extractGreetingName(creator.name);
  const sender = senderName.trim() || "Adil";
  const isChillblast = Boolean(creator.tier?.includes("Chillblast"));
  const brand =
    campaign === "ceptics"
      ? "Ceptics"
      : isChillblast
        ? "Chillblast"
        : "ProtoArc";
  const sku = creator.sponsor || (isChillblast ? "Custom RTX 50-series PC" : "EC300 Chair & EKM01 Plus");
  const cleanOrigSubject = creator.subject.replace(/^re:\s*/i, "");
  const proof = cleanSponsorProof(creator.apiSponsors12Mo);
  const viewStat =
    creator.medianViews && creator.medianViews >= 1000
      ? `${Math.round(creator.medianViews / 1000)}K median views`
      : creator.viewRange && creator.viewRange !== "Unknown"
        ? `${creator.viewRange} views`
        : null;

  if (stage === "day7_proof") {
    const line1 = proof
      ? `Hey ${first} — saw your ${proof} spot.`
      : viewStat
        ? `Hey ${first} — your videos pull ~${viewStat} steadily.`
        : `Hey ${first} — quick fresh angle on my note below.`;

    const line2 = isChillblast
      ? `Let us courier a custom ${sku} test rig straight to your UK studio bench. Film your own 60s benchmark test, keep the fee + zero-obligation trial first.`
      : `Instead of a scripted ad, we'll FedEx the ${sku} straight to your desk. Film 60 seconds after week one on how your wrists or back actually feel — paid flat fee.`;

    const line3 = `Worth sending one out Tuesday, or are Q1 slots full?`;

    return {
      subject: `Re: ${cleanOrigSubject}`,
      body: `${line1}\n\n${line2}\n\n${line3}\n\n${sender}`,
    };
  }

  if (stage === "day12_breakup") {
    const line1 = `Hey ${first} — don't want to crowd your inbox.`;
    const line2 = `Still have one unboxed ${brand} ${sku} sample + a paid 60s Q1 slot set aside.`;
    const line3 = `Reply "pass" and I'll close this file, or "send it" with an address.`;

    return {
      subject: `Re: ${cleanOrigSubject}`,
      body: `${line1}\n\n${line2}\n\n${line3}\n\n${sender}`,
    };
  }

  // Day-3 Bump: ultra-short visual, zero-friction sample-first bump
  const line1 = `Hey ${first}, pushing this up in case my note slipped under Monday uploads.`;
  const line2 = `Zero lock-in upfront: we ship a free ${brand} ${sku} first. Put it on your desk for a week, then send your 60s mid-roll rate only if you like it.`;
  const line3 = `Where can we ship the box, or what's your Q1 rate?`;

  return {
    subject: `Re: ${cleanOrigSubject}`,
    body: `${line1}\n\n${line2}\n\n${line3}\n\n${sender}`,
  };
}
