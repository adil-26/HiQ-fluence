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
    "channel": "ScatterVolt (Marc Aranibar)",
    "youtubeUrl": "https://www.youtube.com/@ScatterVolt",
    "contact": "contact@scattervolt.com",
    "scale": "~310K subs | 20K–123K+ views",
    "sponsors": "• Prebuilt PCs I'd Actually Buy (Oct 31, 2026 — 123K): Anker Nano Smart Charger, Jawa.gg\n• Best GPUs Black Friday (Nov 3, 2026 — 247K): Boot.dev (Code: SCATTERVOLT)\n• Best $2000 Gaming PC (Nov 14, 2026 — 96K): WOLFBOX (Code: WBBESTGEAR)\n• Best $1200 / $3000 PCs (Oct–Dec 2026): WinProKeys (Code: PCBUILDSGG), Phanteks EX6 Ultra\n• Sim Racing / AI LLM Builds (Jul–Aug 2026): NZXT H2, Samsung 9100 Pro SSD\n• Dec 2026 & 2026 Recurring: Newegg, Corsair, Holafly, Intel, HP Omen (Code: FEAST100), Seagate",
    "sources": "RSS Dec 2026 + solo.to/scattervolt + SponsorRadar"
  },
  {
    "id": 2,
    "channel": "Toasty Bros (Matt & Jackson)",
    "youtubeUrl": "https://www.youtube.com/@ToastyBros",
    "contact": "thetoastyexperience@gmail.com",
    "scale": "~580K subs | 25K–90K+ views",
    "sponsors": "• There's No Excuse NOT to Use Linux Anymore (Dec 14, 2026): PrettyLitter (Code: EOY25), CachyOS\n• STOP Gaming at 1080p... KTC H27E6S (Dec 12, 2026): KTC Monitor (Codes: E6STOASTY / TOASTYBROS)\n• Black Friday / Late 2026 PC Deals: GVGMall (Code: TB20), Zip\n• 2025–2026 Recurring Partners: Micro Center, Newegg, Microsoft, AliExpress, Wondershare Recoverit\n• Own Storefront: PCBros (pcbros.tech, Code: ToastyBros)",
    "sources": "RSS Dec 2026 + toastybros.tech + SponsorRadar / Babbl"
  },
  {
    "id": 3,
    "channel": "Fluxphy",
    "youtubeUrl": "https://www.youtube.com/@fluxphy",
    "contact": "fluxphybusiness@gmail.com ; fluxphy@influencersgenius.com",
    "scale": "Gaming Setups & Budget PC Builds",
    "sponsors": "• Setup Videos (Late 2026): INIU Pocket Rocket P50 Mini Power Bank\n• AR Glasses Integration (Jul 2026): INMO Air 3 Standalone 1080P AR Glasses (Code: FLUXPHYNE15)\n• 2025–2026 Gear & Store Partners: OBSBOT cameras, Ulanzi D200h Deck Dock, Jawa.gg, Newegg\n• Own Storefront: Fluxphy Fourthwall Shop (Code: BFCM26)",
    "sources": "RSS Dec 2026 + solo.to/fluxphy + YouTube descriptions"
  },
  {
    "id": 4,
    "channel": "TechSource (Edgar Oganesyan)",
    "youtubeUrl": "https://www.youtube.com/@TechSource",
    "contact": "edgar.techsource@gmail.com ; techsource@theblendedgroup.com",
    "scale": "~4.2M subs | Setup & PC Builds",
    "sponsors": "• Building the Most Insane Gaming PC (Dec 10, 2026): Phanteks EX6, VIP-URCDkey (TS11/TS30)\n• Secretlab Speaker Stands & Boom Arm (Dec 9, 2026): Secretlab\n• We are Moving Again - Part 3 (Dec 5, 2026): Mammouth.ai\n• FOF38 / Setup Cleanups (Dec 4, 2026): VIP-URCDkey / WPS Office (TS25 / TS10), Fanttik\n• 2025–2026 Hardware Partners: ASUS ROG, Lian Li, Lexar, Corsair, AORUS, Gamdias",
    "sources": "RSS Dec 2026 + The Blended Group + ViralMango"
  },
  {
    "id": 5,
    "channel": "Linus Tech Tips (LMG)",
    "youtubeUrl": "https://www.youtube.com/@LinusTechTips",
    "contact": "https://lmg.gg/partners (LMG Partnerships)",
    "scale": "~16M+ subs | 600K–700K+ avg views",
    "sponsors": "• Dec 2026 Uploads: HexOS, Boot.dev (Code: LTT), MSI (Prestige N16 Flip AI+ & 14 Flip AI+), DJI Enterprise (Dock 4)\n• Late 2026 Hardware & SaaS: UGREEN (NAS DXP4800 GT), XGIMI Projectors, Meter\n• 2025–2026 Core Recurring LMG Sponsors: dbrand, Private Internet Access (PIA), Bitdefender, Tello, Secretlab, Dell",
    "sources": "RSS Dec 2026 + lmg.gg/partners + SponsorRadar / Babbl"
  }
];

export const protoarcSponsorAuditData: ProtoArcSponsorAudit[] = [
  {
    "id": 1,
    "creator": "Josh Fenn",
    "contact": "jshfenn@gmail.com",
    "viewRange": "25K–56K views",
    "sponsors": "INIU Rugged Power Bank (Dec 10, 2026), RayNeo GT Max (Nov 27, 2026), Sterling Pacific (Nov 20, 2026), Anker Smart Display Charger/Hub (Oct 30, 2026), Levoit Smart Humidifier (Code: JFENN), TP-Link (15TPLINK), Mchose, Bellroy",
    "source": "YouTube RSS Dec 2026 + SponsorRadar"
  },
  {
    "id": 2,
    "creator": "Andrew Clare",
    "contact": "andrewclaretech@gmail.com",
    "viewRange": "20K–60K views",
    "sponsors": "ESR, Hinomi (Ergonomic Chairs), Moft (+12 desk & WFH brands)",
    "source": "Verified 2026 Sponsor Audit"
  },
  {
    "id": 3,
    "creator": "BigE",
    "contact": "https://www.bige.co",
    "viewRange": "15K–45K views",
    "sponsors": "Anthros (Ergonomic Chair, Sep 2026)",
    "source": "YouTube Sep 2026"
  },
  {
    "id": 4,
    "creator": "Tom Buck",
    "contact": "https://himynameistom.com/contact",
    "viewRange": "15K–55K views",
    "sponsors": "Epidemic Sound (Dec 10, 2026) + 12 Studio/Tech Hardware Brands (Note: Physical hardware welcome; NO AI pitches)",
    "source": "SponsorRadar Dec 2026"
  },
  {
    "id": 5,
    "creator": "Alex Armitage",
    "contact": "business.armitage@gmail.com",
    "viewRange": "15K–80K views",
    "sponsors": "TourBox (Desk Controller), Freewell Gear, Epson, Hasselblad",
    "source": "Babbl Labs 2026"
  },
  {
    "id": 6,
    "creator": "Christopher Lawley",
    "contact": "https://chrislawley.me",
    "viewRange": "25K–80K views",
    "sponsors": "Rapid Pro (2026), Paperlike, Mobile Workspace Brands",
    "source": "Verified 2026 Audit"
  },
  {
    "id": 7,
    "creator": "Work From Hype",
    "contact": "https://www.youtube.com/@WorkFromHype/about",
    "viewRange": "22K–95K views",
    "sponsors": "Anker Soundcore Space 2 Pros, Anker Nano Charging Strip, Anker Prime, MasterClass, Genspark, Opera Neon, Libernovo Omni (Ergonomic Chair), Morning Brew, TORRAS Flexline Charger, Govee Backlight 3 Lite, AWOL Vision, Bambu Lab, TourBox, Elgato",
    "source": "YouTube RSS Dec 2026 + Babbl Labs"
  },
  {
    "id": 8,
    "creator": "Patrick Rambles",
    "contact": "https://linktr.ee/patrickrambles",
    "viewRange": "20K–97K views",
    "sponsors": "Anker Nano, CASEKOO, ESR, OBSBOT Tiny 2 Lite, Paperlike (Oct 2026) + 30 Tech & Desk Brands",
    "source": "YouTube RSS Dec 2026 + SponsorRadar"
  },
  {
    "id": 9,
    "creator": "Nick Beckett",
    "contact": "alfina@stride-social.com",
    "viewRange": "25K–61K views",
    "sponsors": "Vernal Desks (Standing Desks, Dec 2026 — Code: H32NBT), MacBook Desk Accessories",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 10,
    "creator": "TwoByteThomas",
    "contact": "https://www.youtube.com/@TwoByteThomas/about",
    "viewRange": "25K–47K views",
    "sponsors": "Displate (Code: TWOBYTETHOMAS), SteelSeries / Razer (review seeding), Desk Accessories Under $50/$100",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 11,
    "creator": "BTODtv",
    "contact": "info@btod.com",
    "viewRange": "25K–90K views",
    "sponsors": "Already reviewing ProtoArc EC200 (Dec 9, 2026), Steelcase, Gabrylly, Herman Miller Aeron",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 12,
    "creator": "Canoopsy",
    "contact": "canoopsybusinessyt@gmail.com",
    "viewRange": "30K–95K views",
    "sponsors": "Daisy Sound (Daisy One Headphones, Dec 2026), Airalo (Nov 2026), TELUS Scam Protection (Dec 2, 2026)",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 13,
    "creator": "Zollotech",
    "contact": "aaron@zollotech.com",
    "viewRange": "40K–95K views",
    "sponsors": "RayNeo, INIU, SIHOO (Ergonomic Chairs), Insta360 (Dec 2026)",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 14,
    "creator": "Max Tech",
    "contact": "https://www.youtube.com/@MaxTechOfficial/about",
    "viewRange": "35K–95K views",
    "sponsors": "LG Electronics, StarDesk Remote Control App (Dec 2026)",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 15,
    "creator": "Hardware Canucks",
    "contact": "https://www.hardwarecanucks.com",
    "viewRange": "40K–95K views",
    "sponsors": "Razer Cooling Pad, Phanteks EX5, NZXT Cases (Dec 2026) + ASUS, Lenovo, Dell",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 16,
    "creator": "BadSeed Tech",
    "contact": "https://linktr.ee/badseedtech",
    "viewRange": "25K–85K views",
    "sponsors": "Secretlab Magnus Pro Desk (Nov 30, 2026), Samsung Foldables (Nov 24, 2026), Fosi Audio, Anker, HyperX, ASUS",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 17,
    "creator": "Hipyo Tech",
    "contact": "hipyotech@gmail.com",
    "viewRange": "35K–95K views",
    "sponsors": "RK Royal Kludge, WOBKEY (Rainy75 v2), NuPhy (Air75 v3, Code: hipyo-moonbow), Epomaker, Makera",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 18,
    "creator": "Glarses",
    "contact": "store@glarses.com ; https://glarses.com",
    "viewRange": "40K–95K views",
    "sponsors": "Lofree (Flow 2, Code: Glarses), Opera Neon, Shopify, Elegoo (2026)",
    "source": "YouTube RSS 2026"
  },
  {
    "id": 19,
    "creator": "Keybored",
    "contact": "https://www.youtube.com/@Keybored/about",
    "viewRange": "25K–80K views",
    "sponsors": "PCBWay (Recurring 2026), Lofree Hyzen, Qwertykeys, ASUS ROG",
    "source": "YouTube RSS 2026"
  },
  {
    "id": 20,
    "creator": "Boardzy",
    "contact": "https://linktr.ee/boardzy",
    "viewRange": "20K–70K views",
    "sponsors": "Lethal Gaming Gear (Code: boardzy), Endgame Gear, ATK Gear, ZOWIE (Dec 2026)",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 21,
    "creator": "Jeff Su",
    "contact": "support@jeffsu.org",
    "viewRange": "35K–95K views",
    "sponsors": "Dropbox (Nov–Dec 2026), Google Gemini / AI Workflow Tools",
    "source": "YouTube RSS Dec 2026"
  },
  {
    "id": 22,
    "creator": "DailyTekk",
    "contact": "https://www.youtube.com/@DailyTekk/about",
    "viewRange": "20K–70K views",
    "sponsors": "VoiceOS, Skylum Luminar (Code: DAILYTEKK), DODOcase (Code: DAILYTEKK15), Ganella, Haptiker (Dec 2026)",
    "source": "YouTube RSS Dec 2026"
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
  }
];

export const travelBrandLeadsData: BrandLead[] = [
  {
    "id": 1,
    "brand": "Airalo",
    "vertical": "Travel eSIM",
    "evidence": "Mike Okay (MIKE20), Nomad Brad / Travel Roster",
    "decisionMakers": "Search LinkedIn: 'Airalo' + 'Influencer Marketing' / 'Partnerships'",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Airalo%20Influencer%20Marketing",
    "contact": "partnerships@airalo.com",
    "priority": "Tier 1: Active Travel Sponsor",
    "subject": "US/Canada Travel Creators for Airalo (Saw Mike Okay)",
    "emailBody": "Hi Airalo Partnerships Team,\n\nSaw your recent eSIM sponsorship with Mike Okay—great match for international travelers.\n\nWe manage vetted US & Canada travel vloggers and adventure creators (50K–1M views) whose audiences fly internationally year-round. Would you like a shortlist for Q1 2027?\n\nBest,\nAdil",
    "status": "Ready to Pitch"
  },
  {
    "id": 2,
    "brand": "Saily",
    "vertical": "Travel eSIM (Nord Security)",
    "evidence": "Xander Budnick (BUDNICK), Sailing Uma (SAILINGUMA), Gone with the Wynns (WYNNS), Peter Santenello",
    "decisionMakers": "Search LinkedIn: 'Saily' + 'Influencer Marketing' / 'Partnerships'",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Saily%20Influencer%20Marketing",
    "contact": "https://saily.com (Saily Creators Program)",
    "priority": "Tier 1: Active Travel Sponsor",
    "subject": "North America Travel Roster for Saily",
    "emailBody": "Hi Saily Partnerships Team,\n\nSaw your recent integrations across Xander Budnick, Sailing Uma, and Gone with the Wynns.\n\nWe represent vetted US & Canada travel, sailing, and vanlife creators (50K–1M views) open for Q1 2027 packages. Happy to send a curated shortlist with audience demos and rates if you're booking.\n\nBest,\nAdil",
    "status": "Ready to Pitch"
  },
  {
    "id": 3,
    "brand": "Jackery",
    "vertical": "Portable Power Stations",
    "evidence": "Jim Baird (JIMADVENTURE), Greg Ovens (GREG5), Through My Lens, The Endless Adventure",
    "decisionMakers": "Search LinkedIn: 'Jackery' + 'Influencer Marketing' / 'Partnerships'",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Jackery%20Influencer%20Marketing",
    "contact": "marketing@jackery.com",
    "priority": "Tier 1: Active Travel Sponsor",
    "subject": "US/Canada Outdoor & Vanlife Creators for Jackery",
    "emailBody": "Hi Jackery Marketing Team,\n\nSaw your recent power station integrations with Through My Lens, Jim Baird, and Greg Ovens.\n\nWe work with vetted US & Canada overland, RV, and wilderness creators (50K–1M views) who test off-grid gear in the field. Want a Q1 2027 creator shortlist with rates?\n\nBest,\nAdil",
    "status": "Ready to Pitch"
  },
  {
    "id": 4,
    "brand": "EcoFlow",
    "vertical": "Portable Power & Solar",
    "evidence": "The Chrome Project (26EFHSCP), Vanlife / Overlanding Roster",
    "decisionMakers": "Search LinkedIn: 'EcoFlow' + 'Influencer Marketing' / 'Partnerships'",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=EcoFlow%20Influencer%20Marketing",
    "contact": "Influencer@ecoflow.com\naffiliate@ecoflow.com",
    "priority": "Tier 1: Active Travel Sponsor",
    "subject": "North America Vanlife & Overland Creators for EcoFlow",
    "emailBody": "Hi EcoFlow Influencer Team,\n\nSaw your recent camper-power sponsorship with The Chrome Project.\n\nWe rep vetted US & Canada vanlife, RV, and off-grid travel creators (50K–1M views) looking for Q1 2027 hardware partners. Can I send over a short list with rates?\n\nBest,\nAdil",
    "status": "Ready to Pitch"
  },
  {
    "id": 5,
    "brand": "BLUETTI",
    "vertical": "Portable Power Stations",
    "evidence": "Work Less Enjoy Life More (WLELM20265)",
    "decisionMakers": "Search LinkedIn: 'BLUETTI' + 'Influencer Marketing' / 'Partnerships'",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=BLUETTI%20Influencer%20Marketing",
    "contact": "https://www.bluettipower.com (Creator / CJ Affiliate Program)",
    "priority": "Tier 1: Active Travel Sponsor",
    "subject": "US Overlanding & RV Creators for BLUETTI",
    "emailBody": "Hi BLUETTI Partnerships Team,\n\nSaw your recent truck-camper integration with Work Less Enjoy Life More.\n\nWe represent vetted North American RV, overlanding, and vanlife creators (50K–1M views) for Q1 2027 campaigns. Happy to share a tailored roster and rates.\n\nBest,\nAdil",
    "status": "Ready to Pitch"
  },
  {
    "id": 6,
    "brand": "Surfshark",
    "vertical": "VPN / Travel Security",
    "evidence": "Gone with the Wynns (WYNNS), Strictly Dumpling (DUMPLING), Kara and Nate",
    "decisionMakers": "Search LinkedIn: 'Surfshark' + 'Influencer Marketing' / 'Partnerships'",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Surfshark%20Influencer%20Marketing",
    "contact": "influencers@surfshark.com\naffiliates@surfshark.com",
    "priority": "Tier 1: Active Travel Sponsor",
    "subject": "US/Canada Travel Creators for Surfshark",
    "emailBody": "Hi Surfshark Influencer Team,\n\nSaw your recent travel integrations on Kara and Nate, Gone with the Wynns, and Strictly Dumpling.\n\nWe work directly with vetted US & Canada international travel creators (50K–1M views) open for Q1 2027 slots. Want me to send over our shortlist with demographics and rates?\n\nBest,\nAdil",
    "status": "Ready to Pitch"
  },
  {
    "id": 7,
    "brand": "Holafly",
    "vertical": "Travel eSIM",
    "evidence": "DownieLive (6x), Drew Binsky (3x), Best Ever Food Review Show (4x), The Endless Adventure",
    "decisionMakers": "Search LinkedIn: 'Holafly' + 'Influencer Marketing' / 'Partnerships'",
    "linkedinSearchUrl": "https://www.linkedin.com/search/results/people/?keywords=Holafly%20Influencer%20Marketing",
    "contact": "https://esim.holafly.com/affiliate-program/",
    "priority": "Tier 1: Active Travel Sponsor",
    "subject": "US & Canada Travel Roster for Holafly",
    "emailBody": "Hi Holafly Partnerships Team,\n\nSaw your strong run across DownieLive, Drew Binsky, and Best Ever Food Review Show.\n\nWe represent vetted US & Canada international travel vloggers (50K–1M views) ready for Q1 2027 integrations. Happy to share a curated shortlist and rates.\n\nBest,\nAdil",
    "status": "Ready to Pitch"
  }
];
