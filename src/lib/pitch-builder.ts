import type { CreatorLead } from "@/lib/creators-data";
import { techLineupData } from "@/lib/tech-lineup-data";

export type CampaignKey = "ceptics" | "protoarc" | "techlineup" | "newtravel";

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

  // Keep curated Ceptics & New Travel Day-0 Harry Dry sheets as default when brief isn't customized;
  // for Tech Lineup & custom briefs, format dynamically with Harry Dry's rules.
  if (isDefaultBrief && (campaign === "ceptics" || campaign === "newtravel")) {
    return {
      subject: creator.subject,
      body:
        sender === "Adil"
          ? creator.emailBody
          : creator.emailBody.replace(/\nAdil$/, `\n${sender}`),
    };
  }

  return buildHarryDryInitialPitch(creator, brief, campaign);
}

/**
 * Generates a concrete, visual, falsifiable initial pitch modeled on Harry Dry's
 * Three Rules (Visualize, Falsify, Only You Can Say It) + 2-line Monkey Bars.
 */
export function buildHarryDryInitialPitch(
  creator: CreatorLead,
  brief: PitchBrief,
  campaign: CampaignKey = "protoarc",
): { subject: string; body: string } {
  const baseDefault =
    campaign === "protoarc"
      ? defaultProtoarcBrief
      : campaign === "techlineup"
        ? defaultTechLineupBrief
        : defaultCepticsBrief;

  const isChillblast = Boolean(creator.tier?.includes("Chillblast"));
  const brand =
    campaign === "techlineup" && brief.brandName === defaultTechLineupBrief.brandName
      ? isChillblast
        ? "Chillblast"
        : "ProtoArc"
      : brief.brandName.trim() || baseDefault.brandName;

  const sku =
    creator.sponsor && !creator.sponsor.toLowerCase().includes("none")
      ? creator.sponsor
      : brief.productFocus.trim() || baseDefault.productFocus;
  const slot = brief.slotFormat.trim() || "paid 60-second integration";
  const offer = brief.kitOffer.trim() || "We ship the box free first.";
  const cta = brief.ctaLine.trim() || "Got a slot? Send me your rate!";
  const sender = brief.senderName.trim() || "Adil";
  const first = extractGreetingName(creator.name).split(" ")[0] || extractGreetingName(creator.name);
  const proof = cleanSponsorProof(creator.apiSponsors12Mo);
  const contextNote = brief.meetingNotes.trim()
    ? ` Focus: ${brief.meetingNotes.trim().replace(/\.$/, "")}.`
    : "";

  const parts = creator.emailBody.split(/\n\n+/);
  const rawHook = parts[1]?.trim() || "";
  const isCorporateHook =
    rawHook.toLowerCase().includes("our team watched") ||
    rawHook.toLowerCase().includes("top custom gaming") ||
    !rawHook;

  const opener = proof
    ? `Hey ${first} — saw your ${proof} integration.`
    : `Hey ${first} — saw your recent ${creator.subNiche || creator.niche || "channel"} upload.`;

  const visualScene =
    campaign === "ceptics"
      ? isCorporateHook
        ? `Camera hits 2% at a roadside stop, and the outlet has two loose prongs.`
        : rawHook
      : isChillblast
        ? `Instead of reading a spec sheet, unbox a custom ${sku} rig straight onto your bench.`
        : isCorporateHook
          ? `Hour six at your desk usually shows up in your wrists and lower back first.`
          : rawHook;

  const falsifiablePitch =
    campaign === "ceptics"
      ? `Book a ${slot}: film your ${brand} (${sku}) charging phone + camera side by side.${contextNote} ${offer}`
      : isChillblast
        ? `We pay for one ${slot} testing the ${sku} against your real game workloads.${contextNote} ${offer}`
        : `We pay for one ${slot} showing ${brand}'s ${sku} in your daily desk edit.${contextNote} ${offer}`;

  return {
    subject: creator.subject,
    body: `${opener}\n\n${visualScene}\n\n${falsifiablePitch}\n\n${cta}\n\n${sender}`,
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
