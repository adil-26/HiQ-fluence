export type TechChannelAudit = {
  id: number;
  channel: string;
  youtubeUrl: string;
  contact: string;
  scale: string;
  sponsors: string;
  sources: string;
};

export type ProtoArcSponsorAudit = {
  id: number;
  creator: string;
  contact: string;
  viewRange: string;
  sponsors: string;
  source: string;
};

export type BrandLead = {
  id: number;
  brand: string;
  vertical: string;
  evidence: string;
  decisionMakers: string;
  linkedinSearchUrl: string;
  contact: string;
  priority: string;
  subject: string;
  emailBody: string;
  status: string;
};

export const tech5AuditData: TechChannelAudit[] = [
  {
    "id": 1,
    "channel": "ScatterVolt",
    "youtubeUrl": "https://www.youtube.com/@ScatterVolt",
    "contact": "contact@scattervolt.com",
    "scale": "~310K subs | 63 videos (12 mo)",
    "sponsors": "API 12-Mo Top Detections: boot.dev (3x), hp.com (1x), obsbot.com (1x), ‪@Norton Security (1x)\nVerified Codes/Partners: Anker, Boot.dev (SCATTERVOLT), WOLFBOX (WBBESTGEAR), Corsair, Holafly, NZXT, WinProKeys (PCBUILDSGG), Jawa.gg, Newegg, Samsung, Intel, Phanteks, HP Omen",
    "sources": "YouTube Data API v3 (12 mo) + SponsorRadar + RSS"
  },
  {
    "id": 2,
    "channel": "Toasty Bros",
    "youtubeUrl": "https://www.youtube.com/@ToastyBros",
    "contact": "thetoastyexperience@gmail.com",
    "scale": "~580K subs | 600 videos (12 mo)",
    "sponsors": "API 12-Mo Top Detections: obsbot.com (3x), Opera GX (3x), operagx.gg (3x), jawa.link (2x), Mint Mobile (2x), SURI (2x), 7tiv.net (1x), aluratek.com (1x), amarancreators.com (1x), antec.com (1x), blueapron.com (1x), cyberghostvpn.com (1x)\nVerified Codes/Partners: KTC (E6STOASTY/TOASTYBROS), PrettyLitter, GVGMall (TB20), Micro Center, Opera GX (3x), Mint Mobile (2x), Saily, Secretlab, Jawa, OBSBOT",
    "sources": "YouTube Data API v3 (12 mo) + SponsorRadar + RSS"
  },
  {
    "id": 3,
    "channel": "Fluxphy",
    "youtubeUrl": "https://www.youtube.com/@fluxphy",
    "contact": "fluxphybusiness@gmail.com ; fluxphy@influencersgenius.com",
    "scale": "Gaming Setups | 158 videos (12 mo)",
    "sponsors": "API 12-Mo Top Detections: obsbot.com (4x), amz.do (1x), keysfan.com (1x), STRONG (1x), temu (1x), TP-Link (1x), upf.ai (1x)\nVerified Codes/Partners: INIU (Pocket Rocket P50), INMO Air 3 (FLUXPHYNE15), OBSBOT, Ulanzi, Jawa.gg, Newegg",
    "sources": "YouTube Data API v3 (12 mo) + SponsorRadar + RSS"
  },
  {
    "id": 4,
    "channel": "TechSource",
    "youtubeUrl": "https://www.youtube.com/@TechSource",
    "contact": "edgar.techsource@gmail.com ; techsource@theblendedgroup.com",
    "scale": "~4.2M subs | 127 videos (12 mo)",
    "sponsors": "API 12-Mo Top Detections: ROG (7x), expressvpn.com (3x), vip-urcdkey.com (3x), AMD (1x), boot.dev (1x), epomaker.com (1x), fosiaudioshop.com (1x), Insta360 (1x), OMEN (1x), Origin PC (1x), rebrand.ly (1x), temu.to (1x)\nVerified Codes/Partners: VIP-URCDkey (TS11/TS30), ROG / ASUS (7x), ExpressVPN (3x), Boot.dev, Phanteks, Secretlab, Mammouth.ai, Fanttik, AMD",
    "sources": "YouTube Data API v3 (12 mo) + SponsorRadar + RSS"
  },
  {
    "id": 5,
    "channel": "Linus Tech Tips",
    "youtubeUrl": "https://www.youtube.com/@LinusTechTips",
    "contact": "https://lmg.gg/partners (LMG Partnerships)",
    "scale": "~16M+ subs | 384 videos (12 mo)",
    "sponsors": "API 12-Mo Top Detections: vessi.com (22x), squarespace.com (20x), UGREEN (19x), boot.dev (13x), joindeleteme.com (13x), Meter (13x), MSI (10x), Tello (7x), saily.com (6x), msi.gm (5x), ASUS (4x), cape.co (4x)\nVerified Codes/Partners: Vessi (22x), Squarespace (20x), UGREEN (19x), DeleteMe (13x), Meter (13x), MSI (15x), Boot.dev (11x), Tello (7x), Saily (5x), Deltahub (4x), Factor (3x), Wispr Flow (3x), dbrand, PIA, Bitdefender",
    "sources": "YouTube Data API v3 (12 mo) + SponsorRadar + RSS"
  }
];

export const protoarcSponsorAuditData: ProtoArcSponsorAudit[] = [
  {
    "id": 1,
    "creator": "Roger Seng",
    "contact": "roger@rogerseng.me",
    "viewRange": "35K–85K",
    "sponsors": "Insta360 (29x, 2026-12-03), Antigravity_Global (4x, 2026-11-25), digierastorage (4x, 2026-11-24), MagBak (4x, 2026-12-04), OBSBOT (4x, 2026-12-08), PGYTECH (4x, 2026-12-10), SmallRigGlobal (4x, 2026-12-15), Antigravity (3x, 2026-11-26), SmallRig (3x, 2026-12-15), Adobe (2x, 2026-09-17)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 2,
    "creator": "Max Tech",
    "contact": "https://www.youtube.com/@MaxTechOfficial/about",
    "viewRange": "35K–95K",
    "sponsors": "Antigravity_Global (4x, 2026-05-16), getmerlin.in (4x, 2026-10-03), ASUS (2x, 2026-10-18), Dreame_us (2x, 2026-04-30), Memoket (2x, 2026-08-18), nuphy.com (2x, 2026-08-25), sonyelectronics (2x, 2026-02-12), SoundcoreAudio (2x, 2026-05-24), vessi.com (2x, 2026-03-30), wisprflow.ai (2x, 2026-11-21)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 3,
    "creator": "Toasty Bros",
    "contact": "thetoastyexperience@gmail.com",
    "viewRange": "25K–90K",
    "sponsors": "obsbot.com (3x, 2026-09-29), Opera GX (3x, 2026-09-18), operagx.gg (3x, 2026-09-18), jawa.link (2x, 2025-12-29), Mint Mobile (2x, 2026-05-12), SURI (2x, 2026-03-04), 7tiv.net (1x, 2026-09-16), aluratek.com (1x, 2026-07-18), amarancreators.com (1x, 2026-10-27), antec.com (1x, 2026-01-07)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 4,
    "creator": "Josh Fenn",
    "contact": "jshfenn@gmail.com",
    "viewRange": "25K–56K",
    "sponsors": "INIU (5x, 2026-12-10), Bellroy (3x, 2026-07-31), Anker (2x, 2026-10-30), ESR (2x, 2026-04-27), TP-Link (2x, 2026-09-30), Aeropress (1x, 2026-06-12), Arcade Belts (1x, 2026-04-13), aspr.app (1x, 2026-10-16), Aulumu (1x, 2026-02-27), leion.glass (1x, 2026-01-16)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 5,
    "creator": "Hardware Canucks",
    "contact": "https://www.hardwarecanucks.com",
    "viewRange": "40K–95K",
    "sponsors": "a9yw.net (8x, 2026-12-13), Thermaltake (6x, 2026-10-15), Razer (5x, 2026-12-13), ???? (4x, 2026-08-25), Phanteks (4x, 2026-12-10), Lenovo (3x, 2026-07-01), NZXT (2x, 2026-12-01), vzew.net (2x, 2026-07-19), Alienware (1x, 2026-01-06), Anker (1x, 2026-06-25)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 6,
    "creator": "Hipyo Tech",
    "contact": "hipyotech@gmail.com",
    "viewRange": "35K–95K",
    "sponsors": "Epomaker (4x, 2026-11-28), WOBKEY (3x, 2026-11-14), wooting.io (3x, 2026-05-10), Iqunix (2x, 2026-06-06), Libernovo (2x, 2026-06-28), ASUS (1x, 2026-03-07), attribuly.com (1x, 2026-05-10), Fanttik (1x, 2026-03-27), kickstarter.com (1x, 2026-11-14), Meletrix/WS - Bundle here (1x, 2026-05-10)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 7,
    "creator": "Zollotech",
    "contact": "aaron@zollotech.com",
    "viewRange": "40K–95K",
    "sponsors": "Anker (4x, 2026-10-23), Paperlike (4x, 2026-09-16), Incogni (3x, 2026-06-21), CASEKOO (2x, 2026-09-22), Dbrand (2x, 2026-02-26), OPPO (2x, 2026-10-29), CleanMyMac (1x, 2026-03-27), ESR (1x, 2026-09-18), Insta360 (1x, 2026-03-20), linksynergy.com (1x, 2026-10-09)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 8,
    "creator": "Ahnestly",
    "contact": "Dan@AhntourageMedia.com ; Ahntouragemedia@gmail.com",
    "viewRange": "20K–85K",
    "sponsors": "desk.haus (16x, 2026-11-27), Monarch (6x, 2026-10-09), LiberNovo (3x, 2026-11-19), Ecovacs (1x, 2026-06-05), Fractal (1x, 2026-09-04), Govee (1x, 2026-09-11), Nouhaus (1x, 2026-11-27), ProtoArc (1x, 2026-08-14), SIHOO (1x, 2026-09-18), The Mattress Shop (1x, 2026-05-29)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 9,
    "creator": "Andrew Clare",
    "contact": "andrewclaretech@gmail.com",
    "viewRange": "20K–60K",
    "sponsors": "buddydesign.co (21x, 2026-12-13), grovemade.com (21x, 2026-08-14), shln.top (21x, 2026-12-13), MOFT (2x, 2026-02-16), Anker (1x, 2026-02-20), casetify.com (1x, 2026-10-12), gotourl.es (1x, 2026-10-09), HollyLand (1x, 2026-01-23), kuxiu.co (1x, 2026-07-08), Paperlike (1x, 2026-01-30)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 10,
    "creator": "BadSeed Tech",
    "contact": "https://linktr.ee/badseedtech",
    "viewRange": "25K–85K",
    "sponsors": "ASUS (4x, 2026-10-15), DeltaHub (2x, 2026-09-06), Alienware (1x, 2026-09-02), AMD (1x, 2026-03-26), AMD & ASUS (1x, 2025-12-27), Anker (1x, 2026-11-08), Fosi (1x, 2026-12-14), fosiaudioshop.com (1x, 2026-07-28), HyperX (1x, 2026-10-23), rog.gg (1x, 2026-09-17)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 11,
    "creator": "Alex Armitage",
    "contact": "business.armitage@gmail.com",
    "viewRange": "15K–80K",
    "sponsors": "skl.sh (2x, 2026-03-15), AeroPress (1x, 2026-06-30), Canon (1x, 2025-12-28), mpb.com (1x, 2026-04-19), planetwild.com (1x, 2026-05-31), rosettastone.com (1x, 2026-04-26), saal-digital.com (1x, 2026-09-17), skylum.com (1x, 2026-03-30), Xiaomi (1x, 2026-03-30)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 12,
    "creator": "Boardzy",
    "contact": "https://linktr.ee/boardzy",
    "viewRange": "20K–70K",
    "sponsors": "lethal.gg (42x, 2026-12-15), atk.store (3x, 2026-12-07), wlmouse.com (3x, 2026-08-19), g-wolves.com (2x, 2026-10-18), nvsiongear.com (2x, 2026-09-12), wallhack.com (2x, 2026-11-20), exitl.ag (1x, 2026-06-30), pmm.gg (1x, 2026-01-27), temu.com (1x, 2026-04-20)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 13,
    "creator": "Canoopsy",
    "contact": "canoopsybusinessyt@gmail.com",
    "viewRange": "30K–95K",
    "sponsors": "Airalo (1x, 2026-11-21), Anker (1x, 2026-02-07), ankerfast.club (1x, 2026-02-07), codeweavers.com (1x, 2026-01-08), Daisy Sound but thoughts (1x, 2026-11-27), daisysound.com (1x, 2026-11-27), kickstarter.com (1x, 2026-08-08), LiberNovo (1x, 2026-05-16), telus.com (1x, 2026-12-02)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 14,
    "creator": "Brandon Butch",
    "contact": "contact@support.brandonbutch.com ; https://brandonbutch.com",
    "viewRange": "35K–90K",
    "sponsors": "incogni.com (3x, 2026-04-21), antigravity.tech (1x, 2026-04-09), Antigravity/Insta360 (1x, 2026-04-09), CASEKOO (1x, 2026-03-09), memoket.ai (1x, 2026-11-25), rhinoshield.io (1x, 2026-03-11), TORRAS (1x, 2026-09-19)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 15,
    "creator": "Christopher Lawley",
    "contact": "https://chrislawley.me",
    "viewRange": "25K–80K",
    "sponsors": "surfshark.com (8x, 2026-08-31), paperlike.com (4x, 2026-11-04), autonomous.ai (1x, 2026-01-16), dreame.shopping (1x, 2026-03-20), getrecall.ai (1x, 2026-01-27), heypolo.com (1x, 2026-05-24), obsbot.com (1x, 2026-04-25)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 16,
    "creator": "Patrick Rambles",
    "contact": "https://linktr.ee/patrickrambles",
    "viewRange": "20K–97K",
    "sponsors": "ugreen.com (4x, 2026-11-25), obsbot.com (2x, 2026-11-25), soundcore.tech (2x, 2026-11-28), dbrand.com (1x, 2026-02-25), maono.com (1x, 2026-11-25), nuki.io (1x, 2026-03-24), torraslife.com (1x, 2026-09-18)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 17,
    "creator": "Tom Buck",
    "contact": "https://himynameistom.com/contact",
    "viewRange": "15K–55K",
    "sponsors": "himynameistom.com (90x, 2026-12-12), epidemicsound.com (78x, 2026-12-10), OBSBOT (4x, 2026-11-19), Buzzsprout (3x, 2026-11-12), EMEET (1x, 2026-06-18), YoloLiv (1x, 2026-09-24), YoloLivTech (1x, 2026-02-05)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 18,
    "creator": "TwoByteThomas",
    "contact": "https://www.youtube.com/@TwoByteThomas/about",
    "viewRange": "25K–47K",
    "sponsors": "displate.com (21x, 2026-12-08), etsy.me (21x, 2026-12-08), Razer (3x, 2026-06-08), CalDigit (1x, 2026-03-26), MSI (1x, 2026-05-23), Peakzooc (1x, 2026-04-23)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 19,
    "creator": "BigE",
    "contact": "https://www.bige.co",
    "viewRange": "15K–45K",
    "sponsors": "anthros.com (1x, 2026-09-25), Nuki (1x, 2026-10-01), OBSBOT (1x, 2026-11-22), Samsung (1x, 2026-12-15), thumbmagic.co (1x, 2026-05-28)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 20,
    "creator": "Fresh Reviews",
    "contact": "https://www.youtube.com/@FreshReviewsYT/about",
    "viewRange": "15K–55K",
    "sponsors": "linsoul.com (90x, 2026-12-14), atk.store (1x, 2026-09-27), kickstarter.com (1x, 2026-05-01), lamzu.com (1x, 2026-09-01), orbitalworks.co (1x, 2026-08-09)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 21,
    "creator": "JHawk (Johnny Hochstetler)",
    "contact": "WorkWithJhawk@gmail.com",
    "viewRange": "15K–45K",
    "sponsors": "BestBuy (1x, 2026-12-07), cuts.team (1x, 2026-03-04), MSI_USA (1x, 2026-03-17), Region 13 (1x, 2026-11-18)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 22,
    "creator": "ScatterVolt",
    "contact": "contact@scattervolt.com",
    "viewRange": "20K–75K",
    "sponsors": "boot.dev (3x, 2026-11-30), hp.com (1x, 2026-11-27), obsbot.com (1x, 2026-11-11), ‪@Norton Security (1x, 2026-03-16)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 23,
    "creator": "Glarses",
    "contact": "store@glarses.com ; https://glarses.com",
    "viewRange": "40K–95K",
    "sponsors": "glarses.com (4x, 2026-04-29), epomaker.com (1x, 2026-02-02), lofree.co (1x, 2026-02-27)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 24,
    "creator": "Jeff Su",
    "contact": "support@jeffsu.org",
    "viewRange": "35K–95K",
    "sponsors": "Dropbox (1x, 2026-09-29), ghost.org (1x, 2026-08-25), granola.ai (1x, 2026-08-12)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 25,
    "creator": "DailyTekk",
    "contact": "https://www.youtube.com/@DailyTekk/about",
    "viewRange": "20K–70K",
    "sponsors": "skylum.com (1x, 2026-11-18), VoiceOS (1x, 2026-12-11)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 26,
    "creator": "Nick Beckett",
    "contact": "alfina@stride-social.com",
    "viewRange": "25K–61K",
    "sponsors": "AutoFull (1x, 2026-06-23), obsbot.com (1x, 2026-09-18)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 27,
    "creator": "SHELTECH",
    "contact": "sheltech22@gmail.com",
    "viewRange": "15K–61K",
    "sponsors": "hexcal.com (3x, 2026-11-23), MelGeek (1x, 2026-06-21)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 28,
    "creator": "BTODtv",
    "contact": "info@btod.com",
    "viewRange": "25K–90K",
    "sponsors": "btodtv.com (90x, 2026-12-11)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 29,
    "creator": "Keybored",
    "contact": "https://www.youtube.com/@Keybored/about",
    "viewRange": "25K–80K",
    "sponsors": "PCBWay (5x, 2026-07-18)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 30,
    "creator": "Maisy Leigh",
    "contact": "maisyleighproductions@gmail.com",
    "viewRange": "25K–85K",
    "sponsors": "superhuman.com (1x, 2026-06-02)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 31,
    "creator": "Work From Hype",
    "contact": "https://www.youtube.com/@WorkFromHype/about",
    "viewRange": "22K–95K",
    "sponsors": "scribe.how (1x, 2026-04-30)",
    "source": "YouTube Data API v3 (12 mo)"
  },
  {
    "id": 32,
    "creator": "Zach's Tech Turf",
    "contact": "zach@zachstechturf.com",
    "viewRange": "30K–95K",
    "sponsors": "ElegooOfficial (1x, 2026-09-04)",
    "source": "YouTube Data API v3 (12 mo)"
  }
];

export const techBrandLeadsData: BrandLead[] = [
  {
    "id": 1,
    "brand": "Anker / Soundcore",
    "vertical": "Charging & Desk Power",
    "evidence": "ScatterVolt (Oct 31, 2026 — 123K views), Josh Fenn (Oct 30, 2026), Work From Hype (3x Dec 2026), Patrick Rambles, BadSeed Tech",
    "decisionMakers": "• Eric Pai — Americas B2B Director of GTM & Marketing\n• Brett White — Sr. Manager, Corporate Comms\n• Eric Villines — Chief Comms Officer (Kirkland, WA)",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Anker%20Influencer%20Marketing%20OR%20Partnerships",
    "contact": "influencer@anker.com\nmarketing@anker.com\npr@anker.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creators for Anker (Saw ScatterVolt & Josh Fenn)",
    "emailBody": "Hi Anker Partnerships Team,\n\nOur team saw your recent Anker Nano & Soundcore sponsorships across ScatterVolt, Josh Fenn, and Work From Hype. Great fit for desk-setup and PC audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators in desk setup, PC building, and WFH tech (25K–500K+ views). Want a curated Q1 2027 shortlist with audience demographics and rates?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 2,
    "brand": "Boot.dev",
    "vertical": "EdTech / Coding Platform",
    "evidence": "ScatterVolt (Nov 3, 2026 — 247K views, Code: SCATTERVOLT), Linus Tech Tips (Dec 2026, Code: LTT)",
    "decisionMakers": "• Lane Wagner — Founder & Lead Instructor (directly oversees YouTube creator sponsorships)",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Boot.dev%20Lane%20Wagner%20OR%20Marketing",
    "contact": "lane@boot.dev",
    "priority": "Tier 1: Fast Reply",
    "subject": "PC & Tech YouTube Creators for Boot.dev (Saw ScatterVolt & LTT)",
    "emailBody": "Hi Lane & Boot.dev Team,\n\nSaw your recent YouTube integrations on ScatterVolt (Code SCATTERVOLT) and Linus Tech Tips (Code LTT).\n\nI run HiQfluence, working directly with vetted US and UK PC-building, Linux, and coding-adjacent tech YouTubers (25K–500K+ views). If you’re booking Q1 2027 creator slots, I’d love to send a short vetted roster with rates.\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 3,
    "brand": "OBSBOT",
    "vertical": "AI Webcams & Creator Cameras",
    "evidence": "Fluxphy (2026 setup gear), Patrick Rambles (Prime Day Tiny 2 Lite integration)",
    "decisionMakers": "• Rain Hu — PR Manager (Global Media & Creator Relations)\n• Shenzhen Partnership / Influencer Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=OBSBOT%20Influencer%20OR%20PR%20Manager%20OR%20Partnerships",
    "contact": "rain@obsbot.com\npartnership@obsbot.com\ninfluencer@obsbot.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US Desk Setup & Streaming Creators for OBSBOT (Saw Fluxphy & Patrick Rambles)",
    "emailBody": "Hi Rain & OBSBOT Partnerships Team,\n\nSaw your recent Tiny 2 Lite and camera integrations on Fluxphy and Patrick Rambles.\n\nAt HiQfluence, we work directly with vetted US and UK desk-setup, streaming, and PC creators (25K–300K+ views). Happy to share a curated Q1 2027 creator shortlist with demographics and rates.\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 4,
    "brand": "Micro Center",
    "vertical": "PC Retail & Custom Builds",
    "evidence": "Toasty Bros (2025–2026 Recurring PC Build & Store Partner)",
    "decisionMakers": "• Chalin Cahlik — Influencer Marketing Specialist (Hilliard, OH HQ)\n• Integrated Marketing & Social Media Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Micro%20Center%20Influencer%20Marketing%20OR%20Social%20Media",
    "contact": "influencers@microcenter.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US PC Build Creators for Micro Center (Saw Toasty Bros)",
    "emailBody": "Hi Chalin & Micro Center Influencer Team,\n\nSaw your ongoing PC-build sponsorships with Toasty Bros. We represent vetted US PC-building and gaming setup creators (50K–500K+ views) who drive store visits and build showcases.\n\nWould you like our Q1 2027 US creator roster and rates?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 5,
    "brand": "UGREEN",
    "vertical": "Charging, NAS & USB-C Hubs",
    "evidence": "Linus Tech Tips (2026 — NAS DXP4800 GT & GaN chargers)",
    "decisionMakers": "• Search LinkedIn: Global PR & Influencer Team / North America KOL Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=UGREEN%20Influencer%20Marketing%20OR%20KOL%20OR%20PR",
    "contact": "marketing@ugreen.com\npr@ugreen.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for UGREEN",
    "emailBody": "Hi UGREEN Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (LTT NAS DXP4800 GT & charger spots). It was a super clean fit for PC setup and WFH tech audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 6,
    "brand": "SIHOO",
    "vertical": "Ergonomic Office Chairs",
    "evidence": "Zollotech (Dec 2026 sponsor)",
    "decisionMakers": "• Search LinkedIn: SIHOO Global / Regional Influencer & Affiliate Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=SIHOO%20Influencer%20Marketing%20OR%20Marketing%20Manager",
    "contact": "marketing@sihoo.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for SIHOO",
    "emailBody": "Hi SIHOO Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Zollotech Dec 2026 sponsorship). It was a super clean fit for WFH, desk setup, and Apple/tech audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 7,
    "brand": "Epomaker",
    "vertical": "Mechanical & Ergonomic Keyboards",
    "evidence": "Hipyo Tech (2026 keyboard partner)",
    "decisionMakers": "• Agnes — Review & Creator Collaboration Contact\n• Epomaker Influencer & PR Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Epomaker%20Influencer%20OR%20PR%20OR%20Marketing",
    "contact": "agnes@epomaker.com\nsupport@epomaker.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Epomaker",
    "emailBody": "Hi Epomaker Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Hipyo Tech keyboard integrations). It was a super clean fit for keyboard and desk setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 8,
    "brand": "Lofree",
    "vertical": "Low-Profile & Aesthetic Keyboards",
    "evidence": "Glarses (Flow 2, Code: Glarses), Keybored (Aug 2026 — Lofree Hyzen)",
    "decisionMakers": "• Search LinkedIn: Lofree PR & Influencer Marketing Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Lofree%20Influencer%20OR%20Marketing%20OR%20PR",
    "contact": "marketing@lofree.co\nsupport@lofree.co",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Lofree",
    "emailBody": "Hi Lofree Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Glarses & Keybored keyboard features). It was a super clean fit for aesthetic desk setup and keyboard audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 9,
    "brand": "PCBWay",
    "vertical": "Custom PCBs, CNC & 3D Printing",
    "evidence": "Keybored (Recurring 2026 — 8th & 12th Anniversary sponsorship series)",
    "decisionMakers": "• Simon — Sponsorships & Cooperations Contact",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=PCBWay%20Sponsorship%20OR%20Marketing",
    "contact": "simon@pcbway.com\nservice@pcbway.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for PCBWay",
    "emailBody": "Hi PCBWay Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Keybored recurring keyboard/CNC spots). It was a super clean fit for DIY tech, modding, and custom hardware audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 10,
    "brand": "Fanttik",
    "vertical": "Precision Screwdrivers & Desk Tools",
    "evidence": "TechSource (Dec 2026 descriptions — cordless vacuums & precision drivers)",
    "decisionMakers": "• Search LinkedIn: Fanttik Affiliate & KOL Marketing Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Fanttik%20Influencer%20OR%20Affiliate%20OR%20Marketing",
    "contact": "publish@fanttik.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Fanttik",
    "emailBody": "Hi Fanttik Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (TechSource build & desk tool placements). It was a super clean fit for PC building and EDC tech audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 11,
    "brand": "Insta360",
    "vertical": "Creator Cameras & Webcams",
    "evidence": "Zollotech (Dec 2026 sponsor)",
    "decisionMakers": "• Search LinkedIn: Insta360 Rising Talents / Creator Partnerships Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Insta360%20Influencer%20OR%20Creator%20Partnerships%20OR%20PR",
    "contact": "marketing@insta360.com\npr@insta360.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Insta360",
    "emailBody": "Hi Insta360 Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Zollotech Dec 2026 spot). It was a super clean fit for tech review and desk setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 12,
    "brand": "Govee",
    "vertical": "Smart Desk & Setup Lighting",
    "evidence": "Work From Hype (Govee Backlight 3 Lite, Dec 2026)",
    "decisionMakers": "• Search LinkedIn: Govee Influencer / Creator Program Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Govee%20Influencer%20OR%20Creator%20OR%20Affiliate",
    "contact": "affiliate@govee.com\ndistribution@govee.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Govee",
    "emailBody": "Hi Govee Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Work From Hype Backlight 3 Lite feature). It was a super clean fit for gaming room and desk setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 13,
    "brand": "Levoit (VeSync)",
    "vertical": "Smart Home & Studio Air/Humidity",
    "evidence": "Josh Fenn (2026 — Levoit Superior Studio Smart Humidifier, Code: JFENN)",
    "decisionMakers": "• Search LinkedIn: VeSync / Levoit Influencer & Affiliate Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=VeSync%20Levoit%20Influencer%20OR%20Affiliate%20OR%20Marketing",
    "contact": "affiliate@vesync.com\nmarketing.eu@levoit.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Levoit / VeSync",
    "emailBody": "Hi Levoit / VeSync Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Josh Fenn studio tech integration). It was a super clean fit for home office and studio setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 14,
    "brand": "Fosi Audio",
    "vertical": "Desktop DACs, Amps & Studio Audio",
    "evidence": "BadSeed Tech (Dec 2026 sponsor)",
    "decisionMakers": "• Lucas — B2B & Marketing Partnerships Contact",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Fosi%20Audio%20Marketing%20OR%20Influencer%20OR%20Partnerships",
    "contact": "lucas@fosiaudio.com\nb2b@fosiaudio.com\nsupport@fosiaudio.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Fosi Audio",
    "emailBody": "Hi Fosi Audio Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (BadSeed Tech Dec 2026 sponsor spot). It was a super clean fit for desk audio and PC peripheral audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 15,
    "brand": "WOLFBOX",
    "vertical": "Air Dusters & PC Cleaning Gear",
    "evidence": "ScatterVolt (Nov 14, 2026 — 96K views, Code: WBBESTGEAR)",
    "decisionMakers": "• Search LinkedIn: WOLFBOX Influencer Marketing / Affiliate Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=WOLFBOX%20Influencer%20Marketing%20OR%20Affiliate",
    "contact": "partner@wolfbox.com\naffiliate@wolfbox.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for WOLFBOX",
    "emailBody": "Hi WOLFBOX Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (ScatterVolt $2000 Gaming PC build). It was a super clean fit for PC building and setup cleaning audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 16,
    "brand": "Corsair",
    "vertical": "PC Gaming Hardware & Peripherals",
    "evidence": "ScatterVolt (2026), TechSource (2026 hardware partner)",
    "decisionMakers": "• Jasia Liane Nicolas — Influencer & Ambassador Manager, Gaming (May 2025 – Present)",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Corsair%20Jasia%20Liane%20Nicolas%20OR%20Influencer%20Marketing",
    "contact": "https://www.corsair.com/ww/en/s/creator-program",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Corsair",
    "emailBody": "Hi Corsair Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (ScatterVolt & TechSource 2026 integrations). It was a super clean fit for PC gaming and setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 17,
    "brand": "Holafly",
    "vertical": "Travel eSIM",
    "evidence": "ScatterVolt (2026), DownieLive (6x), Drew Binsky (3x)",
    "decisionMakers": "• Daniela Casale — Influencer Marketing Manager\n• Karen Rodriguez Lara — Influencer Marketing Exec\n• Jose Antonio Galeras Cañellas — Head of Affiliate",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Holafly%20Daniela%20Casale%20OR%20Influencer%20Marketing",
    "contact": "https://esim.holafly.com/affiliate-program/",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Holafly",
    "emailBody": "Hi Holafly Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (ScatterVolt & top travel creators). It was a super clean fit for tech and international travel audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 18,
    "brand": "NZXT",
    "vertical": "PC Cases & Custom Builds",
    "evidence": "ScatterVolt (Jul 2026 — NZXT H2), Hardware Canucks (Dec 2026)",
    "decisionMakers": "• Search LinkedIn: NZXT Influencer Marketing / Creator Partnerships (California HQ)",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=NZXT%20Influencer%20Marketing%20OR%20Creator%20Partnerships",
    "contact": "marketing@nzxt.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for NZXT",
    "emailBody": "Hi NZXT Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (ScatterVolt & Hardware Canucks case builds). It was a super clean fit for PC building and gaming setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 19,
    "brand": "WinProKeys",
    "vertical": "Software / Windows Keys",
    "evidence": "ScatterVolt (Oct 24, 2026 — 168K views, Code: PCBUILDSGG)",
    "decisionMakers": "• Search LinkedIn: WinProKeys Affiliate / Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=WinProKeys%20Affiliate%20OR%20Marketing",
    "contact": "info@winprokeys.com\nsupport@winprokeys.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for WinProKeys",
    "emailBody": "Hi WinProKeys Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (ScatterVolt PC build videos (PCBUILDSGG)). It was a super clean fit for PC building and budget setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 20,
    "brand": "CASEKOO",
    "vertical": "Phone Cases & Magnetic Stands",
    "evidence": "Patrick Rambles (Late 2026 sponsor)",
    "decisionMakers": "• Search LinkedIn: CASEKOO Brand & Influencer Partnerships",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=CASEKOO%20Influencer%20OR%20Marketing%20OR%20Partnerships",
    "contact": "support@casekoo.com",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for CASEKOO",
    "emailBody": "Hi CASEKOO Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Patrick Rambles 2026 spot). It was a super clean fit for Apple, EDC, and desk setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 21,
    "brand": "MOFT",
    "vertical": "Laptop Stands & Magnetic Desk Gear",
    "evidence": "Andrew Clare (2026 verified sponsor)",
    "decisionMakers": "• Search LinkedIn: MOFT Influencer & Brand Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=MOFT%20Influencer%20OR%20Marketing%20OR%20Partnerships",
    "contact": "sales@moft.us\ncs@moft.us\nhttps://www.moft.us (Influencer Program)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for MOFT",
    "emailBody": "Hi MOFT Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Andrew Clare desk setup sponsorship). It was a super clean fit for hybrid work and minimalist Mac desk audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 22,
    "brand": "Keychron",
    "vertical": "Wireless Mechanical Keyboards",
    "evidence": "Core desk-setup & developer keyboard partner across US setup channels",
    "decisionMakers": "• Search LinkedIn: Keychron Influencer / Marketing Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Keychron%20Influencer%20OR%20Marketing%20OR%20PR",
    "contact": "support@keychron.com\nhk@keychron.com",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for Keychron",
    "emailBody": "Hi Keychron Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (US desk-setup & keyboard channel campaigns). It was a super clean fit for keyboard, Mac, and developer desk audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 23,
    "brand": "Secretlab",
    "vertical": "Ergonomic Chairs & Magnus Desks",
    "evidence": "TechSource (Dec 9, 2026), BadSeed Tech (Nov 30, 2026 — Magnus Pro), Linus Tech Tips",
    "decisionMakers": "• Search LinkedIn: Global Content Strategist for Social & Partnerships / Creator Partnerships",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Secretlab%20Creator%20Partnerships%20OR%20Influencer%20Marketing",
    "contact": "https://secretlab.co/pages/sponsorship\n(Only @secretlab.co / @secretlab.sg domains)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Secretlab",
    "emailBody": "Hi Secretlab Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (TechSource & BadSeed Tech Dec 2026 features). It was a super clean fit for desk setup and PC gaming audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 24,
    "brand": "Jawa.gg",
    "vertical": "PC Hardware Marketplace",
    "evidence": "ScatterVolt (Oct 31, 2026 — 123K views), Fluxphy (2026 hardware partner)",
    "decisionMakers": "• Amanda Stefan (Amanda Fried) — Co-Founder & CEO (Boulder, CO)\n• Head of Growth — Jawa Ventures, Inc.",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Jawa.gg%20Amanda%20Stefan%20OR%20Growth%20OR%20Marketing",
    "contact": "Format: [first]@jawa.gg (Connect via LinkedIn)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for Jawa.gg",
    "emailBody": "Hi Jawa.gg Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (ScatterVolt & Fluxphy 2026 PC build features). It was a super clean fit for PC gaming and budget builds audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "LinkedIn Outreach"
  },
  {
    "id": 25,
    "brand": "Newegg",
    "vertical": "PC E-Commerce Retailer",
    "evidence": "ScatterVolt (Dec 12, 2026 LA Will Call + Computex), Toasty Bros, Fluxphy",
    "decisionMakers": "• Ivan McClain — B2B Marketing Manager, Newegg Business\n• Creator & Influencer Marketing Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Newegg%20Ivan%20McClain%20OR%20Influencer%20Marketing",
    "contact": "https://www.newegg.com/corporate/contact-us",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for Newegg",
    "emailBody": "Hi Newegg Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (ScatterVolt Dec 2026 & Toasty Bros features). It was a super clean fit for PC building and hardware audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 26,
    "brand": "INIU",
    "vertical": "Portable Power Banks & Chargers",
    "evidence": "Josh Fenn (Dec 10, 2026), Zollotech (Dec 2026), Fluxphy (Pocket Rocket P50)",
    "decisionMakers": "• Search LinkedIn: INIU Influencer Marketing / Agency Partners",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=INIU%20Influencer%20Marketing%20OR%20PR%20OR%20Partnerships",
    "contact": "https://www.iniushop.com (Influencer / Affiliate Portal)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for INIU",
    "emailBody": "Hi INIU Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Josh Fenn, Zollotech & Fluxphy Dec 2026 spots). It was a super clean fit for EDC, mobile tech, and desk setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 27,
    "brand": "TORRAS",
    "vertical": "Chargers, Cooling & Phone Tech",
    "evidence": "Work From Hype (2026 — Torras Flexline Charger)",
    "decisionMakers": "• Search LinkedIn: TORRAS Influencer Recruitment / Affiliate Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=TORRAS%20Influencer%20OR%20Marketing%20OR%20Partnerships",
    "contact": "https://torraslife.com (Creator Recruitment Form & Impact Affiliate)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for TORRAS",
    "emailBody": "Hi TORRAS Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Work From Hype Flexline Charger spot). It was a super clean fit for desk setup and Apple accessories audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 28,
    "brand": "ESR",
    "vertical": "MagSafe Chargers, Cases & Stands",
    "evidence": "Andrew Clare (2026), Patrick Rambles (2026)",
    "decisionMakers": "• Search LinkedIn: ESR Affiliate & Influencer Partnerships",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=ESR%20Influencer%20OR%20Affiliate%20OR%20Marketing",
    "contact": "https://www.esrtech.com (Awin / ShareASale Creator Program)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for ESR",
    "emailBody": "Hi ESR Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Andrew Clare & Patrick Rambles spots). It was a super clean fit for Apple and desk setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 29,
    "brand": "Hinomi",
    "vertical": "Ergonomic Mesh Office Chairs",
    "evidence": "Andrew Clare (2026 — Ergonomic Chair partner)",
    "decisionMakers": "• Search LinkedIn: Hinomi Influencer Marketing / Brand Partnerships",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Hinomi%20Influencer%20Marketing%20OR%20Partnerships",
    "contact": "support@hinomi.co / https://www.hinomi.co (Creator / Affiliate Page)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for Hinomi",
    "emailBody": "Hi Hinomi Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Andrew Clare ergonomic chair feature). It was a super clean fit for WFH and ergonomic desk setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 30,
    "brand": "Anthros",
    "vertical": "Posture & Ergonomic Chairs",
    "evidence": "BigE (Sep 2026 — Dream Home Office Desk Setup)",
    "decisionMakers": "• Search LinkedIn: Anthros Marketing & Creator Partnerships",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Anthros%20Marketing%20OR%20Influencer%20OR%20Partnerships",
    "contact": "support@anthros.com / https://www.anthros.com",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for Anthros",
    "emailBody": "Hi Anthros Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (BigE Sep 2026 home office setup spot). It was a super clean fit for WFH and ergonomic chair audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 31,
    "brand": "Vernal Desks",
    "vertical": "Standing Desks & Workspace",
    "evidence": "Nick Beckett (Dec 2026 — Code: H32NBT)",
    "decisionMakers": "• Search LinkedIn: Vernal Space / Vernal Desks Marketing & Influencer",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Vernal%20Desks%20Marketing%20OR%20Influencer%20OR%20Affiliate",
    "contact": "Via vernalspace.com Creator / Affiliate Contact",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for Vernal Desks",
    "emailBody": "Hi Vernal Desks Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Nick Beckett Dec 2026 desk rebuild). It was a super clean fit for home office and standing desk audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 32,
    "brand": "Phanteks",
    "vertical": "PC Cases & Cooling",
    "evidence": "TechSource (Dec 10, 2026 — EX6), ScatterVolt (Dec 10, 2026 — EX6 Ultra), Hardware Canucks (EX5)",
    "decisionMakers": "• Search LinkedIn: Phanteks Marketing / PR Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Phanteks%20Marketing%20OR%20PR%20OR%20Influencer",
    "contact": "Via phanteks.com PR / Marketing Contact",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for Phanteks",
    "emailBody": "Hi Phanteks Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (TechSource, ScatterVolt & Hardware Canucks EX5/EX6 builds). It was a super clean fit for PC building and hardware audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "LinkedIn Outreach"
  },
  {
    "id": 33,
    "brand": "KTC",
    "vertical": "Gaming & Setup Monitors",
    "evidence": "Toasty Bros (Dec 12, 2026 — KTC H27E6S, Codes: E6STOASTY / TOASTYBROS)",
    "decisionMakers": "• Search LinkedIn: KTC Display Marketing / KOL Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=KTC%20Monitor%20OR%20Display%20Marketing%20OR%20KOL",
    "contact": "Via us.ktcplay.com Partner / PR Contact",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Tech & Setup Creator Roster for KTC",
    "emailBody": "Hi KTC Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Toasty Bros Dec 12 H27E6S monitor spot). It was a super clean fit for PC gaming and monitor review audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "LinkedIn Outreach"
  },
  {
    "id": 34,
    "brand": "Private Internet Access (PIA)",
    "vertical": "VPN & Digital Privacy",
    "evidence": "Linus Tech Tips (2025–2026 Recurring LMG Sponsor)",
    "decisionMakers": "• Search LinkedIn: Kape Technologies / Private Internet Access Influencer Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Private%20Internet%20Access%20Influencer%20OR%20Creator%20Partnerships",
    "contact": "https://www.privateinternetaccess.com (PIA Influencer Program)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Tech & Setup Creator Roster for Private Internet Access",
    "emailBody": "Hi Private Internet Access Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (Linus Tech Tips recurring spots). It was a super clean fit for tech, privacy, and PC setup audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 35,
    "brand": "MSI",
    "vertical": "Laptops, GPUs & Monitors",
    "evidence": "Linus Tech Tips (Dec 2026 — Prestige N16 & 14 Flip AI+)",
    "decisionMakers": "• Search LinkedIn: MSI North America Influencer Marketing / PR",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=MSI%20Influencer%20Marketing%20OR%20PR%20North%20America",
    "contact": "Via msi.com Regional PR (@msi.com verified domains only)",
    "priority": "Tier 2: Enterprise",
    "subject": "US/UK Tech & Setup Creator Roster for MSI",
    "emailBody": "Hi MSI Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (LTT Prestige Flip AI+ laptop spots). It was a super clean fit for PC gaming and tech review audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "LinkedIn Outreach"
  },
  {
    "id": 36,
    "brand": "Samsung (Memory / Mobile)",
    "vertical": "SSDs & Foldables",
    "evidence": "ScatterVolt (Aug 2026 — 9100 Pro SSD), BadSeed Tech (Nov 24, 2026 — Foldables)",
    "decisionMakers": "• Search LinkedIn: Samsung Electronics America Memory / Creator Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Samsung%20Electronics%20America%20Influencer%20Marketing%20OR%20Creator",
    "contact": "Outreach via LinkedIn (Samsung America Creator Marketing)",
    "priority": "Tier 2: Enterprise",
    "subject": "US/UK Tech & Setup Creator Roster for Samsung",
    "emailBody": "Hi Samsung Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (ScatterVolt 9100 Pro & BadSeed Tech spots). It was a super clean fit for PC hardware and mobile tech audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "LinkedIn Outreach"
  },
  {
    "id": 37,
    "brand": "Intel",
    "vertical": "CPUs & Gaming Partnerships",
    "evidence": "ScatterVolt (2026 SponsorRadar + Computex)",
    "decisionMakers": "• Search LinkedIn: Intel Creator Partnerships / Gaming Influencer Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Intel%20Creator%20Partnerships%20OR%20Gaming%20Influencer",
    "contact": "Outreach via LinkedIn (Intel Gaming & Creator Partnerships)",
    "priority": "Tier 2: Enterprise",
    "subject": "US/UK Tech & Setup Creator Roster for Intel",
    "emailBody": "Hi Intel Partnerships Team,\n\nOur team saw your recent YouTube sponsorship (ScatterVolt 2026 PC build content). It was a super clean fit for US & UK PC gaming and tech audiences.\n\nI run HiQfluence, an influencer agency working directly with vetted US and UK YouTube creators in the desk-setup, PC build, and tech niche (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we can send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "LinkedIn Outreach"
  },
  {
    "id": 38,
    "brand": "Deltahub",
    "vertical": "Desk Setup & Ergonomic Wrist Rests",
    "evidence": "Linus Tech Tips (4x in 12 mo — API verified)",
    "decisionMakers": "• Search LinkedIn: Deltahub Community & Influencer Marketing Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Deltahub%20Influencer%20OR%20Marketing%20OR%20Community",
    "contact": "support@deltahub.io\nhttps://deltahub.io (Creators & Collabs)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Deltahub",
    "emailBody": "Hi Deltahub Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (4x LTT integrations) and it looks like a strong fit for desk setup and ergonomic WFH audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 39,
    "brand": "Maono",
    "vertical": "Creator Microphones & Desk Audio",
    "evidence": "Patrick Rambles & Toasty Bros (12-mo API verified)",
    "decisionMakers": "• Mona — Press & Media Contact\n• Maono Influencer Partnerships Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Maono%20Influencer%20OR%20Marketing%20OR%20PR",
    "contact": "marketing@maono.com\nmona@maono.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Maono",
    "emailBody": "Hi Maono Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Patrick Rambles & Toasty Bros spots) and it looks like a strong fit for desk setup and streaming audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 40,
    "brand": "Vessi",
    "vertical": "Footwear / Creator D2C",
    "evidence": "Linus Tech Tips (22x in 12 mo — API verified)",
    "decisionMakers": "• Search LinkedIn: Vessi Creator Partnerships Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Vessi%20Creator%20Partnerships%20OR%20Influencer%20Marketing",
    "contact": "https://vessi.com (Creator Partnerships)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Vessi",
    "emailBody": "Hi Vessi Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (22x LTT integrations in 2026) and it looks like a strong fit for tech and lifestyle audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 41,
    "brand": "DeleteMe",
    "vertical": "Personal Data Removal / Privacy",
    "evidence": "Linus Tech Tips (13x in 12 mo — API verified)",
    "decisionMakers": "• Search LinkedIn: Abine / DeleteMe Influencer Program (also via Tercza agency)",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=DeleteMe%20Influencer%20OR%20Marketing%20OR%20Partnerships",
    "contact": "https://joindeleteme.com/influencers/",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for DeleteMe",
    "emailBody": "Hi DeleteMe Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (13x LTT integrations in 2026) and it looks like a strong fit for tech and privacy audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 42,
    "brand": "ExpressVPN",
    "vertical": "VPN & Digital Privacy",
    "evidence": "TechSource (3x in 12 mo — API verified)",
    "decisionMakers": "• Search LinkedIn: ExpressVPN Influencer / Acquisition Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=ExpressVPN%20Influencer%20Marketing%20OR%20Creator%20Partnerships",
    "contact": "affiliate-support@expressvpn.com\nhttps://www.expressvpn.com (Influencer Program)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for ExpressVPN",
    "emailBody": "Hi ExpressVPN Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (3x TechSource spots) and it looks like a strong fit for PC gaming and tech audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 43,
    "brand": "Squarespace",
    "vertical": "Website Builder / Creator SaaS",
    "evidence": "Linus Tech Tips (20x), Sailing Uma, Strictly Dumpling, Wild We Roam",
    "decisionMakers": "• Search LinkedIn: Squarespace Creator Partnerships / Brand Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Squarespace%20Creator%20Partnerships%20OR%20Influencer%20Marketing",
    "contact": "https://www.squarespace.com/affiliates (Creator & Influencer Partnerships)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Squarespace",
    "emailBody": "Hi Squarespace Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (20x LTT & top travel channels) and it looks like a strong fit for tech and creator business audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 44,
    "brand": "Opera GX / Opera Neon",
    "vertical": "Gaming & Creator Browser",
    "evidence": "Toasty Bros (3x), Work From Hype, Glarses, Xander Budnick",
    "decisionMakers": "• Search LinkedIn: Opera GX Influencer Marketing / Gaming Partnerships",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Opera%20Opera%20GX%20Influencer%20OR%20Partnerships",
    "contact": "https://www.opera.com/gx (Creator Sponsorships via Opera Marketing)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Opera GX",
    "emailBody": "Hi Opera GX Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Toasty Bros, Glarses & Work From Hype) and it looks like a strong fit for PC gaming and desk setup audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "LinkedIn Outreach"
  },
  {
    "id": 45,
    "brand": "Tello",
    "vertical": "Mobile / Wireless MVNO",
    "evidence": "Linus Tech Tips (7x in 12 mo — API verified)",
    "decisionMakers": "• Search LinkedIn: Tello Marketing / Affiliate Partnerships (via Zage Media)",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Tello%20Mobile%20Marketing%20OR%20Influencer%20OR%20Affiliate",
    "contact": "https://tello.com (Affiliate & Creator Portal)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Creator Roster for Tello",
    "emailBody": "Hi Tello Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (7x LTT spots in 2026) and it looks like a strong fit for budget tech and US consumers audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 46,
    "brand": "Wispr Flow",
    "vertical": "AI Voice-to-Text Productivity",
    "evidence": "Linus Tech Tips (3x in 12 mo — API verified)",
    "decisionMakers": "• Search LinkedIn: Wispr Flow Growth & Creator Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Wispr%20Flow%20Growth%20OR%20Marketing%20OR%20Partnerships",
    "contact": "Via wisprflow.ai / Founder & Growth Team",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Creator Roster for Wispr Flow",
    "emailBody": "Hi Wispr Flow Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (3x LTT integrations) and it looks like a strong fit for productivity and WFH tech audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "LinkedIn Outreach"
  },
  {
    "id": 47,
    "brand": "LiberNovo",
    "vertical": "Dynamic Ergonomic Chairs",
    "evidence": "Ahnestly, Canoopsy, Josh Fenn, Work From Hype (2026 API verified)",
    "decisionMakers": "• Search LinkedIn: LiberNovo Influencer & Brand Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=LiberNovo%20Influencer%20OR%20Marketing%20OR%20Partnerships",
    "contact": "https://libernovo.com (Creator / Affiliate Program)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for LiberNovo",
    "emailBody": "Hi LiberNovo Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Ahnestly, Canoopsy, Josh Fenn & Work From Hype) and it looks like a strong fit for ergonomic WFH and desk setup audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 48,
    "brand": "Paperlike",
    "vertical": "iPad Screen Protectors & Desk Tech",
    "evidence": "Andrew Clare, Zollotech, Patrick Rambles, Christopher Lawley",
    "decisionMakers": "• Search LinkedIn: Paperlike Creator Partnerships / Influencer Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Paperlike%20Influencer%20OR%20Creator%20OR%20Marketing",
    "contact": "https://paperlike.com (Creator & Affiliate Program)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Creator Roster for Paperlike",
    "emailBody": "Hi Paperlike Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Andrew Clare, Zollotech & Christopher Lawley) and it looks like a strong fit for Apple and hybrid desk audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  }
];

export const travelBrandLeadsData: BrandLead[] = [
  {
    "id": 1,
    "brand": "Saily",
    "vertical": "Travel eSIM (Nord Security)",
    "evidence": "11 Travel Creators (21 videos) + LTT + Toasty Bros + Max Tech",
    "decisionMakers": "• Search LinkedIn: Nord Security / Saily Creator Partnerships Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Saily%20Creator%20Partnerships%20OR%20Influencer%20Marketing",
    "contact": "https://saily.com (Saily Creators Program)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Saily",
    "emailBody": "Hi Saily Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (11 travel creators (21 videos) + LTT) and it looks like a strong fit for international travel and tech audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 2,
    "brand": "Surfshark",
    "vertical": "VPN & Travel Security",
    "evidence": "10 Travel Creators (43 videos) + Toasty Bros + Christopher Lawley",
    "decisionMakers": "• Search LinkedIn: Surfshark Influencer Partnerships Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Surfshark%20Influencer%20Partnerships%20OR%20Creator",
    "contact": "influencers@surfshark.com\naffiliates@surfshark.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Surfshark",
    "emailBody": "Hi Surfshark Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (10 travel creators (43 videos)) and it looks like a strong fit for US/Canada international travel audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 3,
    "brand": "Incogni",
    "vertical": "Data Privacy (Nord Security)",
    "evidence": "10 Travel Creators (33 videos) + Brandon Butch + Max Tech + Toasty Bros",
    "decisionMakers": "• Search LinkedIn: Nord Security / Incogni Influencer Marketing (@nordsec.com)",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Incogni%20Influencer%20OR%20Nord%20Security%20Partnerships",
    "contact": "https://incogni.com (Nord Security Influencer Team)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Incogni",
    "emailBody": "Hi Incogni Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (10 travel & 3 tech creators (38 videos)) and it looks like a strong fit for travel and digital privacy audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 4,
    "brand": "BetterHelp",
    "vertical": "Online Therapy",
    "evidence": "17 Travel Creators (59 videos) across US & Canada",
    "decisionMakers": "• Search LinkedIn: BetterHelp Creator Partnerships / Media Buying Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=BetterHelp%20Creator%20Partnerships%20OR%20Influencer%20Marketing",
    "contact": "https://www.betterhelp.com (Creator Partnerships @betterhelp.com)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for BetterHelp",
    "emailBody": "Hi BetterHelp Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (17 travel creators (59 videos)) and it looks like a strong fit for travel documentary and lifestyle audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 5,
    "brand": "Aura Frames",
    "vertical": "Smart Digital Frames",
    "evidence": "Ordinary Adventures, TheTimTracker, Trent & Allie (20 videos)",
    "decisionMakers": "• Search LinkedIn: Aura Frames Influencer & Affiliate Partnerships",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Aura%20Frames%20Influencer%20OR%20Partnerships%20OR%20Marketing",
    "contact": "partnerships@auraframes.com\npress@auraframes.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Aura Frames",
    "emailBody": "Hi Aura Frames Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (20 videos across Trent & Allie, TimTracker, Ordinary Adventures) and it looks like a strong fit for family and travel vlog audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 6,
    "brand": "Bombas",
    "vertical": "Travel Socks & Apparel",
    "evidence": "Discover Connection, Ordinary Adventures, Sailing Uma (8 videos)",
    "decisionMakers": "• Search LinkedIn: Bombas Brand Partnerships & Influencer Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Bombas%20Partnerships%20OR%20Influencer%20Marketing",
    "contact": "partnerships@bombas.com\naffiliates@bombas.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Bombas",
    "emailBody": "Hi Bombas Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Discover Connection, Sailing Uma & Ordinary Adventures) and it looks like a strong fit for travel and adventure audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 7,
    "brand": "SURI",
    "vertical": "Sustainable Travel Electric Toothbrush",
    "evidence": "The Endless Adventure, Through My Lens, Trent & Allie (9 videos)",
    "decisionMakers": "• Search LinkedIn: SURI Community & Influencer Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=SURI%20toothbrush%20Influencer%20OR%20Community%20OR%20Marketing",
    "contact": "community@trysuri.com\npress@trysuri.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for SURI",
    "emailBody": "Hi SURI Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Through My Lens, Endless Adventure & Trent & Allie) and it looks like a strong fit for US travel and packing audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 8,
    "brand": "Airalo",
    "vertical": "Travel eSIM",
    "evidence": "Mike Okay, Yes Theory (13 videos)",
    "decisionMakers": "• Search LinkedIn: Airalo Partnerships Coordinator / Influencer Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Airalo%20Influencer%20OR%20Partnerships",
    "contact": "partnerships@airalo.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Airalo",
    "emailBody": "Hi Airalo Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Mike Okay & Yes Theory (13 videos)) and it looks like a strong fit for international backpacking and travel audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 9,
    "brand": "Jackery",
    "vertical": "Portable Power Stations",
    "evidence": "Jim Baird, Greg Ovens, Through My Lens, The Endless Adventure",
    "decisionMakers": "• Search LinkedIn: Jackery PR & Influencer Marketing Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Jackery%20Influencer%20OR%20Marketing%20OR%20PR",
    "contact": "marketing@jackery.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Jackery",
    "emailBody": "Hi Jackery Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Jim Baird, Greg Ovens & Through My Lens) and it looks like a strong fit for overland, camping, and RV audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 10,
    "brand": "EcoFlow",
    "vertical": "Portable Power & Solar",
    "evidence": "The Chrome Project (26EFHSCP), Vanlife / Overlanding Roster",
    "decisionMakers": "• Search LinkedIn: EcoFlow North America Influencer Team",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=EcoFlow%20Influencer%20OR%20Affiliate%20OR%20Marketing",
    "contact": "Influencer@ecoflow.com\naffiliate@ecoflow.com",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for EcoFlow",
    "emailBody": "Hi EcoFlow Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (The Chrome Project vanlife campaign) and it looks like a strong fit for North America vanlife and off-grid audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 11,
    "brand": "Monarch Money",
    "vertical": "Personal Finance App",
    "evidence": "5 Travel Creators (16 videos: Ordinary Adventures, Nomad Brad, JoJo's World)",
    "decisionMakers": "• Search LinkedIn: Monarch Money Creator Partnerships (@monarchmoney.com only)",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Monarch%20Money%20Influencer%20OR%20Creator%20Partnerships",
    "contact": "https://www.monarchmoney.com (@monarchmoney.com / @monarch.com)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Monarch Money",
    "emailBody": "Hi Monarch Money Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (5 travel creators (16 videos)) and it looks like a strong fit for US lifestyle and travel audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 12,
    "brand": "Zocdoc",
    "vertical": "Healthcare Booking",
    "evidence": "5 Travel Creators (13 videos: Exploring With Josh, Mav, Sailing Uma)",
    "decisionMakers": "• Search LinkedIn: Zocdoc Influencer Marketing / Brand Media",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Zocdoc%20Influencer%20OR%20Brand%20Marketing",
    "contact": "https://www.zocdoc.com (@zocdoc.com)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Zocdoc",
    "emailBody": "Hi Zocdoc Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (5 travel creators (13 videos)) and it looks like a strong fit for US lifestyle and adventure audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 13,
    "brand": "Ground News",
    "vertical": "Media Literacy App",
    "evidence": "Johnny Harris, Mike Okay, Sabbatical, Peter Santenello (11 videos)",
    "decisionMakers": "• Search LinkedIn: Ground News Creator Partnerships",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Ground%20News%20Creator%20Partnerships%20OR%20Influencer",
    "contact": "https://ground.news (Creator Partnership Form)",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Ground News",
    "emailBody": "Hi Ground News Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Johnny Harris, Mike Okay, Sabbatical & Peter Santenello) and it looks like a strong fit for travel documentary audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 14,
    "brand": "Holafly",
    "vertical": "Travel eSIM",
    "evidence": "Drew Binsky, The Endless Adventure, DownieLive, ScatterVolt",
    "decisionMakers": "• Daniela Casale — Influencer Marketing Manager\n• Karen Rodriguez Lara — Influencer Exec",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Holafly%20Daniela%20Casale%20OR%20Influencer%20Marketing",
    "contact": "https://esim.holafly.com/affiliate-program/",
    "priority": "Tier 1: Fast Reply",
    "subject": "US/UK Creator Roster for Holafly",
    "emailBody": "Hi Holafly Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Drew Binsky, DownieLive & Endless Adventure) and it looks like a strong fit for international travel audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Ready to Pitch"
  },
  {
    "id": 15,
    "brand": "Unbound Merino",
    "vertical": "Merino Travel Apparel",
    "evidence": "Strictly Dumpling, The Endless Adventure, Through My Lens (10 videos)",
    "decisionMakers": "• Search LinkedIn: Unbound Merino Brand & Affiliate Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Unbound%20Merino%20Marketing%20OR%20Partnerships%20OR%20Influencer",
    "contact": "https://unboundmerino.com (Affiliate / Creator Portal)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Creator Roster for Unbound Merino",
    "emailBody": "Hi Unbound Merino Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Strictly Dumpling, Endless Adventure & Through My Lens) and it looks like a strong fit for carry-on travel audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 16,
    "brand": "LMNT",
    "vertical": "Electrolytes / Hydration",
    "evidence": "Lexie Limitless, RyanTwomey, Through My Lens (12 videos)",
    "decisionMakers": "• Search LinkedIn: LMNT Creator Partnerships / Influencer Marketing",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=LMNT%20drinklmnt%20Influencer%20OR%20Partnerships",
    "contact": "https://drinklmnt.com (Partner Portal / Talent Agencies)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Creator Roster for LMNT",
    "emailBody": "Hi LMNT Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Lexie Limitless, RyanTwomey & Through My Lens (12 videos)) and it looks like a strong fit for outdoor and road travel audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  },
  {
    "id": 17,
    "brand": "Revolut",
    "vertical": "Global Travel Banking",
    "evidence": "7 Travel Creators (11 videos: Drew Binsky, Best Ever Food Review, Bucket List Family)",
    "decisionMakers": "• Search LinkedIn: Revolut Influencer Marketing / Growth Partnerships",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Revolut%20Influencer%20Marketing%20OR%20Partnerships",
    "contact": "https://www.revolut.com (Creator & Affiliate Program)",
    "priority": "Tier 2: Enterprise",
    "subject": "US/UK Creator Roster for Revolut",
    "emailBody": "Hi Revolut Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (7 international travel creators (11 videos)) and it looks like a strong fit for global travel audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "LinkedIn Outreach"
  },
  {
    "id": 18,
    "brand": "BLUETTI",
    "vertical": "Portable Power Stations",
    "evidence": "Work Less Enjoy Life More (WLELM20265)",
    "decisionMakers": "• Search LinkedIn: BLUETTI North America Influencer & Affiliate Manager",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=BLUETTI%20Influencer%20OR%20Affiliate%20OR%20Marketing",
    "contact": "https://www.bluettipower.com (Creator / CJ Affiliate Program)",
    "priority": "Tier 2: High Fit",
    "subject": "US/UK Creator Roster for BLUETTI",
    "emailBody": "Hi BLUETTI Partnerships Team,\n\nOur team spotted your active YouTube sponsorships (Work Less Enjoy Life More truck camper spot) and it looks like a strong fit for RV and overlanding audiences.\n\nI run HiQfluence, working directly with vetted US and UK YouTube creators (25K–500K+ views per video). If you’re planning Q1 2027 creator campaigns, we’d love to send a tailored shortlist with audience demos and rates.\n\nWho is the best person on your team to share this roster with?\n\nBest,\nAdil Imteyaz",
    "status": "Portal Application"
  }
];
