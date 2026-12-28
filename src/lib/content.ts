export type Service = {
  slug: string;
  index: string;
  title: string;
  short: string;
  description: string;
  includes: string[];
  why: string;
  signal: string;
};

export type AnimationStyle = {
  index: string;
  name: string;
  bestFor: string;
};

export const animationStyles: AnimationStyle[] = [
  {
    index: "01",
    name: "2D Stickman Animation",
    bestFor: "Fast comedic timing, storytime commentary & explainer hooks",
  },
  {
    index: "02",
    name: "2D Cartoon Animation",
    bestFor: "Expressive character skits, gaming recaps & personality channels",
  },
  {
    index: "03",
    name: "2D Explainer Animation",
    bestFor: "Sponsor reads, tech comparisons & breaking down tricky specs cleanly",
  },
  {
    index: "04",
    name: "3D Cinematic Animation",
    bestFor: "High-retention intro cold opens & blockbuster channel trailers",
  },
  {
    index: "05",
    name: "3D Documentary Animation",
    bestFor: "History, true-story timelines, crime & travel route reconstructions",
  },
  {
    index: "06",
    name: "3D Horror Animation",
    bestFor: "Creepypasta, dark narration, lore videos & late-night retention",
  },
  {
    index: "07",
    name: "3D Character Animation",
    bestFor: "Returning channel mascots, reaction cutaways & merch storytelling",
  },
  {
    index: "08",
    name: "Motion Graphics",
    bestFor: "Snappy lower-thirds, UI overlays, charts & clean sponsor callouts",
  },
  {
    index: "09",
    name: "AI Animation",
    bestFor: "Rapid conceptual scenes, mood reels & budget-smart visual B-roll",
  },
  {
    index: "10",
    name: "Animated Shorts",
    bestFor: "Vertical 30–60s hooks across YouTube Shorts, Reels & TikTok",
  },
  {
    index: "11",
    name: "Long-Form Animation",
    bestFor: "Full 8–20 minute animated stories that stack watch hours fast",
  },
  {
    index: "12",
    name: "Frame-by-Frame Animation",
    bestFor: "Hand-crafted signature sequences nobody else on YouTube can copy",
  },
];

export const clientProofStats = [
  {
    label: "Active regions",
    value: "US & UK Markets",
    detail: "Vetted creator campaigns across the United States and the United Kingdom (US & UK).",
  },
  {
    label: "Verified work",
    value: "AI Labs & Toasty Bros",
    detail: "Alongside multi-brand deals across charging tech, PC builds, travel gear & SaaS.",
  },
  {
    label: "Brand categories",
    value: "Tech · Travel · SaaS · Gear",
    detail: "Every channel vetted on median views across its last 12 long-form uploads and 12 months of sponsor history.",
  },
  {
    label: "Turnaround",
    value: "48h Shortlist",
    detail: "Audience demographics, past sponsor proof links, and verified inbox contacts included.",
  },
];

export const services: Service[] = [
  {
    slug: "creator-discovery",
    index: "01",
    title: "Creator Vetting & Shortlisting",
    short:
      "We find channels whose viewers actually buy what you sell — checked video by video.",
    description:
      "Subscriber badges lie. A channel with 800K subs might pull 9,000 views on new uploads while a 60K channel quietly pulls 75,000 real buyers every Tuesday. We audit the last 12 long-form (non-Short) uploads for median views, verify 12 months of past sponsor links, and hand you a clean US & UK shortlist inside 48 hours.",
    includes: [
      "Audit of the last 12 long-form (non-Short) uploads for median views",
      "Median view floor (never skewed by one lucky viral clip)",
      "Past 12-month sponsor history & product fit review",
      "Direct business emails, management lines & IG handles",
    ],
    why: "Five channels with the right buyers beat fifty random channels with cheap CPMs.",
    signal: "Clean shortlist in 48 hours.",
  },
  {
    slug: "creator-partnerships",
    index: "02",
    title: "Direct Outreach & Rate Negotiation",
    short:
      "Short, human emails that creators actually open, negotiate, and book from.",
    description:
      "Creators ignore wall-of-text templates that start with 'Hope you're having an amazing week.' We write plain, two-line-paragraph pitches referencing their actual last video and gear, send out free test units when needed, handle back-and-forth pricing, and lock fair usage and timeline terms in writing.",
    includes: [
      "Personalized creator outreach (zero spray-and-pray blasts)",
      "Honest rate benchmarking per view band",
      "Sample unit shipping coordination & follow-ups",
      "Clear deliverable dates, usage terms & payment milestones",
    ],
    why: "Creators remember who respected their inbox — that's why they prioritize your slot next quarter too.",
    signal: "Real replies, zero ghosting.",
  },
  {
    slug: "creator-animation",
    index: "03",
    title: "Creator Animation Studio (First 2 Free)",
    short:
      "12 animation styles built specifically to keep YouTube viewers watching past minute three.",
    description:
      "We don't just match brands and creators — we help creators make videos viewers finish. From fast 2D Stickman storytimes and 3D Horror scenes to crisp Motion Graphics and Frame-by-Frame cutaways, our team produces retention-focused animation. New creator partners get their first 2 animations completely free to test on-channel.",
    includes: [
      "Your first 2 animations produced free (zero obligation)",
      "All 12 styles: 2D Stickman/Cartoon/Explainer & 3D Cinematic/Horror/Doc",
      "Animated Shorts, Long-Form Animation & Motion Graphics",
      "Frame-by-Frame & AI Animation cut cleanly to your voiceover",
    ],
    why: "Better retention means bigger sponsor checks — everybody wins when the video holds attention.",
    signal: "First 2 animations on us.",
  },
  {
    slug: "campaign-management",
    index: "04",
    title: "Briefs, Approvals & Launch Control",
    short:
      "One team handling rough cuts, FTC disclosure, talking points, and go-live dates.",
    description:
      "Most campaigns break between signing the contract and hitting publish. Scripts sound stiff, links get dropped from the description, or launch week slips twice. We run one short, one-page brief per creator, review the rough cut for factual accuracy, keep their voice natural, and hit the agreed upload date.",
    includes: [
      "One-page briefs creators actually read",
      "Rough-cut accuracy & FTC disclosure checks",
      "Pinned comment & UTM / promo-code QA before publish",
      "Live launch calendar with zero missed upload windows",
    ],
    why: "If the ad sounds like a hostage reading bullet points, viewers skip 60 seconds right past it.",
    signal: "On-brand and live on schedule.",
  },
  {
    slug: "performance-reporting",
    index: "05",
    title: "Plain-English Reporting",
    short:
      "Clear numbers on what ran, what it cost, and which creators deserve a second booking.",
    description:
      "No bloated 40-slide recap hiding soft numbers behind big fonts. After launch, you get real view pacing, link clicks, promo code usage, comment sentiment, and our honest note on who over-delivered and who to swap out next month.",
    includes: [
      "7-day and 30-day long-form view snapshots",
      "Tracking links & coupon redemptions tracked cleanly",
      "Comment section buyer-intent readout",
      "Honest keep-or-cut shortlist for Q2 scaling",
    ],
    why: "One honest report saves more budget than ten shiny dashboards.",
    signal: "Know what to scale next.",
  },
];

export const industries = [
  {
    index: "01",
    title: "PC Hardware & Consumer Tech",
    body: "From custom PC builders like Toasty Bros to everyday desk setups, chargers, keyboards, and monitors. Viewers watch these channels right before pulling out a card.",
    note: "Toasty Bros & tech.",
  },
  {
    index: "02",
    title: "Travel, Vanlife & Gear",
    body: "Hitchhikers, overlanders, solo backpackers, and road-trip filmmakers across the US & Canada who torture-test gear on camera in real conditions.",
    note: "Built on the road.",
  },
  {
    index: "03",
    title: "AI Labs, SaaS & Software Tools",
    body: "From AI Labs to workflow tools — skip the buzzword pitch. Creators walk viewers through real tasks on screen so buyers try the product.",
    note: "AI Labs & SaaS.",
  },
  {
    index: "04",
    title: "Creator Channels & Storytellers",
    body: "On the creator side, we book recurring brand budgets AND supply 2D/3D animation scenes — starting with your first two animations free.",
    note: "For creators too.",
  },
];

export const steps = [
  {
    index: "01",
    title: "Check the real numbers",
    short: "We pull recent long-form uploads and ignore inflated subscriber totals.",
    detail:
      "Every channel gets audited on median views across its last 12 non-Short uploads, upload cadence over the past 90 days, and verified sponsor links across the past 12 months.",
    outputs: ["Median view check", "90-day upload cadence", "12-mo sponsor proof"],
  },
  {
    index: "02",
    title: "Send short, human pitches",
    short: "No multi-paragraph corporate walls. Clear offer, fair terms, fast reply.",
    detail:
      "Whether we are booking Toasty Bros-scale builders or rising 50K–100K specialists, we write straight to the point, ship test units early, and respect creative control.",
    outputs: ["Verified inbox & IG route", "Product sample shipping", "Locked upload dates"],
  },
  {
    index: "03",
    title: "Keep viewers watching",
    short: "Natural mid-rolls for brands — and 12 animation styles for creators.",
    detail:
      "Viewers skip robotic ad reads. We keep creator briefs conversational on the brand side, and help channels boost watch time directly using custom 2D/3D animations (first 2 free).",
    outputs: ["1-page creator brief", "Rough-cut QA", "Optional 2D/3D animation"],
  },
  {
    index: "04",
    title: "Double down on winners",
    short: "Rebook the 20% of creators driving 80% of real customer action.",
    detail:
      "Once videos go live, we track view velocity, code use, and audience questions so your second wave buys deeper slots with proven performers instead of starting cold.",
    outputs: ["View & click log", "Audience feedback note", "Round-two shortlist"],
  },
];

export const principles = [
  {
    title: "Both sides of the table",
    body: "Most agencies only care about the brand retainer or only rep talent. We run brand campaigns AND support creators with sponsorships + animation so deals move faster.",
  },
  {
    title: "Median beats average",
    body: "One lucky video can make a dead channel look active on paper. We always quote typical upload performance so you never overpay for fluke views.",
  },
  {
    title: "No guessing before shipping",
    body: "Brands get a vetted 48-hour shortlist backed by proof videos. Creators get their first two animations free before spending a dollar.",
  },
  {
    title: "Two-line communication",
    body: "We write emails, briefs, and reports like busy humans actually talk — no 40-page pitch decks or empty agency jargon.",
  },
  {
    title: "Multi-brand & multi-genre",
    body: "Tech accessories, custom rigs like Toasty Bros, solo travel gear, ergonomic desks, or animated storytelling — we work where real buyers hang out.",
  },
  {
    title: "Zero hidden retainers",
    body: "You see every creator rate, every deliverable date, and every sponsor proof link up front. If a fit looks weak, we tell you before you spend.",
  },
];

export const faqs = [
  {
    q: "How fast can you put a vetted creator shortlist in front of us?",
    a: "48 hours for our core verticals (Consumer Tech, PC Hardware, Desk/Ergonomic, and Travel). Because we track upload cadence, median views, and 12-month sponsor history continuously, we aren't starting from Google on Tuesday morning.",
  },
  {
    q: "Do you work with bigger channels like Toasty Bros AND mid-tier 50K–100K creators?",
    a: "Yes. We've collaborated with established PC channels like Toasty Bros alongside consistent 50K–250K niche creators who often deliver cheaper customer acquisition and faster turnaround.",
  },
  {
    q: "Can we start with a small test before committing to quarterly spend?",
    a: "Yes. Many US and UK brands start with a tight 3-to-5 creator sprint mixing consistent 50K–100K channels alongside one anchor builder, then reinvest only into the creators driving real clicks and conversions.",
  },
  {
    q: "Why don't you list your creator roster publicly on the website?",
    a: "Privacy and trust. Creators don't appreciate their personal business emails, rates, and sponsor logs scraped across public web pages, and competing brands shouldn't poach your shortlisted pipeline. All campaign lists live privately inside our admin workspace.",
  },
  {
    q: "What budget does a brand need to test a campaign?",
    a: "You don't need a massive $50k upfront commitment. Many tech and travel brands start with a tight 3-to-5 creator test (mixing consistent 50K–100K channels with one bigger anchor channel) so real clicks and sales pay for round two.",
  },
  {
    q: "Do you manage product shipping and scripts too?",
    a: "Yes. We collect shipping addresses cleanly, track sample delivery so creators actually test the gear before filming, and share short, non-robotic briefs that protect their voice while hitting your factual product claims.",
  },
];

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  isoDate: string;
  readTime: string;
  excerpt: string;
  standfirst: string;
  sections: {
    heading?: string;
    paragraphs?: string[];
    list?: string[];
    quote?: string;
  }[];
};

export const articles: Article[] = [
  {
    slug: "what-toasty-bros-pc-audiences-taught-us",
    title: "What Running PC & Tech Campaigns (Like Toasty Bros) Actually Taught Us",
    category: "Brand Proof & Lessons",
    date: "14 December 2026",
    isoDate: "2026-12-14",
    readTime: "4 min read",
    excerpt:
      "Big sub badges don't sell hardware. Buyers watch channels where someone builds, breaks, and compares real gear on a messy workbench.",
    standfirst:
      "When you work around creators like Toasty Bros, you stop caring about slick studio lighting and start caring about one thing: did the audience actually come here to buy?",
    sections: [
      {
        paragraphs: [
          "A lot of marketing teams still buy YouTube ads the way they buy billboards. Pick the prettiest channel thumbnail, send a 14-point script, and hope clicks magically turn into sales.",
          "Working in PC hardware and consumer tech cures you of that fast. Channels like Toasty Bros work because viewers trust the host when something runs hot, bottlenecks, or saves them a hundred bucks on a smart upgrade.",
        ],
      },
      {
        heading: "Stop treating creators like voice actors",
        paragraphs: [
          "The quickest way to tank a 60-second mid-roll is handing a builder a stiff corporate paragraph. Viewers sniff out copied adjectives in two seconds and tap the right arrow key six times.",
          "The integrations that hold attention start with a physical annoyance everyone in that room recognizes — an ugly desk setup, loud fans, dead camera batteries between stops — and drop the product straight into that gap.",
        ],
      },
      {
        heading: "Test the gear before filming a frame",
        list: [
          "Ship the product early with zero pressure on the script.",
          "Tell the creator the two true specs or numbers that actually matter — not ten.",
          "Look at their comments three days after upload to see what buyers genuinely asked.",
        ],
      },
      {
        quote:
          "Nobody clicks a tracking link because you wrote 'industry-leading.' They click because the person holding the product sounded like a friend giving advice.",
      },
    ],
  },
  {
    slug: "why-50k-to-100k-creators-quietly-outperform-1m-channels",
    title: "Why Consistent 50K–100K Channels Quietly Beat 1M-Sub Names",
    category: "Influencer Marketing Strategy",
    date: "4 December 2026",
    isoDate: "2026-12-04",
    readTime: "5 min read",
    excerpt:
      "Everyone bids on the same ten famous creators. Meanwhile, mid-sized weekly uploaders reply faster, charge fairly, and keep tighter trust with buyers.",
    standfirst:
      "Subscriber count is a trophy for work someone did three years ago. Median views across the last ten videos tell you who is alive today.",
    sections: [
      {
        paragraphs: [
          "Open almost any brand's wish list and you see the exact same top 20 names. Every sponsor is already clogging their inbox, booking slots six months out, and pushing CPMs up.",
          "Now look one layer deeper — channels pulling 50,000 to 100,000 real views on every upload, posting once or twice every two weeks without missing.",
        ],
      },
      {
        heading: "Three practical advantages you notice right away",
        list: [
          "Comments aren't background noise: the creator actually replies to viewers asking which cable, chair, or charger to get.",
          "Lower pricing volatility: for the budget of one lukewarm giant video, you can test four hungry mid-tier specialists and find two real winners.",
          "Faster turnarounds: deals close over two plain emails instead of six weeks of talent-manager ping-pong.",
        ],
      },
      {
        paragraphs: [
          "That doesn't mean you skip big channels forever. Once two mid-tier specialists prove your offer and message actually convert, layering a well-known anchor channel pours fuel on something you already know works.",
        ],
      },
      {
        quote:
          "Price the channel on its last ten typical uploads — never on its all-time highlight reel.",
      },
    ],
  },
  {
    slug: "why-we-animate-your-first-two-clips-free",
    title: "Why We Give Creators Their First 2 Animations Free",
    category: "For Creators & Channels",
    date: "26 November 2026",
    isoDate: "2026-11-26",
    readTime: "4 min read",
    excerpt:
      "Telling a YouTuber 'our animations boost retention' means nothing until they watch their own audience stay past minute three.",
    standfirst:
      "Creators get pitched ten editors a day promising viral edits. Nobody believes a portfolio reel anymore — you only trust how your own viewers react.",
    sections: [
      {
        paragraphs: [
          "When we started talking with dozens of creators every week for brand deals, the same bottleneck popped up everywhere. Even good channels with loyal viewers lose half their audience during flat talking-head explanations.",
          "Adding a quick 2D Stickman skit, a 3D documentary map, or a clean frame-by-frame cutaway resets viewers' eyes cleanly — especially right around a mid-roll read or a complex point.",
        ],
      },
      {
        heading: "Twelve styles without locking into a risky retainer",
        paragraphs: [
          "Different channels need totally different energy. A travel documentary needs crisp 3D Documentary maps or Motion Graphics. A storytelling or horror channel wants 3D Horror, 2D Stickman, or Frame-by-Frame scenes. A Shorts-heavy creator wants fast Animated Shorts or AI Animation cutaways.",
          "Instead of asking you to gamble on a monthly bill upfront, we animate your first two pieces free. Drop them straight into your timeline, check YouTube Studio retention, and decide from real numbers.",
        ],
      },
      {
        quote:
          "You shouldn't have to pay just to find out whether an animation team actually understands pacing.",
      },
    ],
  },
  {
    slug: "why-creators-ignore-long-cold-emails",
    title: "Why Creators Delete 90% of Sponsor Emails (And What Gets a Reply in 2 Hours)",
    category: "Outreach Notes",
    date: "12 November 2026",
    isoDate: "2026-11-12",
    readTime: "5 min read",
    excerpt:
      "Most brand emails read like legal memos wrapped in fake compliments. Here is what happens when you cut them down to 60 concrete words.",
    standfirst:
      "A full-time creator checks email on their phone between shooting and editing. If your first two lines look like boilerplate, you're archived before scrolling.",
    sections: [
      {
        paragraphs: [
          "Read a typical outreach email out loud sometime. 'Hi [Name], we love your authentic storytelling and think there's amazing synergy between your audience and our innovative ecosystem.' Nobody talks like that in real life.",
          "Every sentence in a good pitch should pass three simple checks: can I picture what you're saying, is it backed by a real fact, and could a random competitor paste their own logo onto it?",
        ],
      },
      {
        heading: "What actually gets opened on mobile",
        list: [
          "Point to something real in line one — like an exact video or recent sponsor you watched, zero empty flattery.",
          "Keep every paragraph to one or two lines so the eye moves fast.",
          "State what arrives in the box and what kind of paid slot you're booking (for example, a 60-second mid-roll + free sample kit upfront).",
          "End with one simple question they can answer in five seconds from their phone.",
        ],
      },
      {
        quote:
          "If your email takes longer than fifteen seconds to read, most busy creators won't finish it.",
      },
    ],
  },
  {
    slug: "travel-creators-who-test-gear-for-real",
    title: "Picking Travel Creators Who Actually Use Products on the Road",
    category: "Travel & Gear Campaigns",
    date: "30 October 2026",
    isoDate: "2026-10-30",
    readTime: "5 min read",
    excerpt:
      "Pretty drone montages don't sell chargers, backpacks, or outdoor gear. Watch how a creator handles day six when things go wrong.",
    standfirst:
      "Whether someone is living in a van across Utah, hitchhiking rural Canada, or living aboard a boat, viewers know instantly when gear was only unpacked for the ad.",
    sections: [
      {
        paragraphs: [
          "Travel YouTube looks easy from the outside because everything looks scenic. In reality, half the channels in travel are pure entertainment — people watch for the sunset and forget what product showed up at minute four.",
          "The channels that sell travel tech, bags, and camp hardware are problem-solvers. Viewers watch specifically to see what broke, what kept a camera charged in a cafe pitstop, and what saved weight inside a carry-on.",
        ],
      },
      {
        heading: "How we segment our travel lists",
        list: [
          "Separate channels by real long-form view tiers (50K–100K, 100K–250K, 250K–500K, and 500K+) so pricing always matches true reach.",
          "Group by actual format: Vanlife & RV Nomads, Overlanding & Camping, Trains & Flights, Budget & Solo Travel, Sailing, and Travel Guides.",
          "Verify recent uploads in the past 90 days so budgets never get tied up in inactive channels.",
        ],
      },
      {
        quote:
          "Two minutes of someone using your gear in a dusty gas station beats sixty seconds of studio B-roll.",
      },
    ],
  },
  {
    slug: "how-to-spot-dead-views-before-signing",
    title: "How to Spot Inflated Channel Numbers in Five Minutes Before Paying a Deposit",
    category: "Vetting Playbook",
    date: "18 October 2026",
    isoDate: "2026-10-18",
    readTime: "5 min read",
    excerpt:
      "A quick five-minute check we run on every YouTube channel before quoting a rate card to a client.",
    standfirst:
      "You don't need expensive software to avoid a bad sponsor slot. Five quick checks on YouTube itself catch most traps before an invoice ever lands.",
    sections: [
      {
        paragraphs: [
          "A channel pitches you with '500K subscribers and 150K average views!' On the surface it looks like a steal for $3,500. Two minutes of checking can save you all $3,500.",
          "Half the time, those 'average' views include ten viral YouTube Shorts or one outlier upload from eight months ago that pulled 1.8 million views while every regular Tuesday video sits at 14,000.",
        ],
      },
      {
        heading: "The five-minute sanity check",
        list: [
          "Sort by Videos (not Shorts) and look at the last 12 uploads only.",
          "Count the middle number (the median), not the average — toss out the highest and lowest two.",
          "Check upload gaps: did they post consistently every 1–2 weeks over the last 90 days, or disappear for four months?",
          "Open the comments on two recent videos: are real buyers asking real questions, or is it bots?",
          "Scan descriptions for prior brands — if other sponsors keep coming back for round two and three, viewers are converting.",
        ],
      },
      {
        quote:
          "Repeat sponsors in a creator's past 12 months are the cleanest truth signal on YouTube.",
      },
    ],
  },
  {
    slug: "one-page-creator-brief-format",
    title: "Why We Threw Out 8-Page Briefs for a Single Clean Page",
    category: "Campaign Operations",
    date: "5 October 2026",
    isoDate: "2026-10-05",
    readTime: "4 min read",
    excerpt:
      "Nobody on set reads page six of your brand guidelines. Here is everything that actually belongs on the one page creators keep open.",
    standfirst:
      "If you give a filmmaker five pages of rules and twelve mandatory phrases, you don't get a safer ad — you get a stiff one nobody believes.",
    sections: [
      {
        paragraphs: [
          "Every extra sentence in a campaign brief sounds smart in a boardroom and awful on a microphone. Creators get nervous about missing a legal phrase, stop acting natural, and rush through the sponsor read.",
          "When we stripped briefs down to one short page, creator turnaround sped up and rough-cut re-edits almost vanished.",
        ],
      },
      {
        heading: "What stays on page one",
        list: [
          "Who is watching and the one real problem the product fixes for them.",
          "Three plain factual points that must be accurate (never word-for-word scripts).",
          "Where the disclosure line goes, exact tracking link + promo code, and go-live date.",
          "One sentence telling the creator: put this in your own words.",
        ],
      },
      {
        quote:
          "Give the creator clear guardrails, not handcuffs.",
      },
    ],
  },
];

export const animationProcessSteps = [
  {
    index: "01",
    title: "Send a script, voiceover, or timestamp",
    body: "Drop an upcoming video draft, voice memo, or retention drop-off point. Tell us which of the 12 styles matches your channel tone.",
  },
  {
    index: "02",
    title: "Get your first 2 animations free",
    body: "Our studio animates and delivers two custom cuts sized for YouTube 16:9 or Shorts — edited directly to your pacing with zero upfront invoice.",
  },
  {
    index: "03",
    title: "Publish & check audience retention",
    body: "Watch your retention graph hold steady past minute three and read viewer comments. Only scale into a monthly batch if the lift shows up in analytics.",
  },
];

export const animationFaqs = [
  {
    q: "What is included in 'First 2 Animations Free'?",
    a: "You get two custom-produced animation sequences (scene cutaways, explainer inserts, intro hooks, or vertical Shorts) tailored to your channel's voiceover and style — with zero deposit and zero obligation to buy a package afterward.",
  },
  {
    q: "Which animation styles can we pick from?",
    a: "All 12 production styles: 2D Stickman, 2D Cartoon, 2D Explainer, 3D Cinematic, 3D Documentary, 3D Horror, 3D Character, Motion Graphics, AI Animation, Animated Shorts, Long-Form Animation, and Frame-by-Frame Animation.",
  },
  {
    q: "Why offer custom animation alongside brand sponsorships?",
    a: "Higher watch time leads directly to higher average view counts — which earns bigger sponsor rates on future deals. Helping creators retain viewers makes every campaign we broker together stronger.",
  },
  {
    q: "Do you match pacing to my existing editor or channel style?",
    a: "Yes. Share two reference links showing how your channel cuts and grades, and we deliver clean transparent-alpha overlays or ready-to-drop 16:9 / 9:16 renders matched to your timeline frame rate.",
  },
  {
    q: "Do you showcase other creators' animations before signing?",
    a: "We never attach our logo to channels we haven't worked with. That's why we let you test two animations straight on your own channel instead of asking you to trust stock mockups.",
  },
];

export const platforms = [
  "YouTube Long-Form",
  "YouTube Shorts",
  "Instagram Reels",
  "TikTok",
  "Creator Animation",
];

export const contactEmail = "hello@hiqfluence.com";

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string, count = 3) {
  return articles.filter((article) => article.slug !== slug).slice(0, count);
}
