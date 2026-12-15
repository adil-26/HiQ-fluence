import type { CreatorLead } from "@/lib/creators-data";

export type CampaignKey = "ceptics" | "protoarc";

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
    campaign === "protoarc" ? defaultProtoarcBrief : defaultCepticsBrief;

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
  const videoType =
    campaign === "protoarc"
      ? catLower.includes("chair") || catLower.includes("ergonomic")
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

  const pitchParagraph =
    campaign === "protoarc"
      ? `Could we book a ${slot} in an upcoming ${videoType} video? You could show how ${brand} (${product}) upgrades your daily desk comfort${contextNote}, so your viewers get a practical workspace upgrade. ${offer}`
      : `Could we book a ${slot} in an upcoming ${videoType} video? You could show how you use ${brand} (${product}) on the road${contextNote}, so your gear and audience stay ready without skipping a beat. ${offer}`;

  return {
    subject: creator.subject,
    body: `${greeting}\n\n${hook}\n\n${pitchParagraph}\n\n${cta}\n\n${sender}`,
  };
}
