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

export const services: Service[] = [
  {
    slug: "creator-discovery",
    index: "01",
    title: "Creator Discovery & Audience Vetting",
    short:
      "Creators whose audience matches your customers, not just your category.",
    description:
      "We start with your buyer, not a list of familiar channel names. Every shortlist is built by hand, then checked against the numbers that actually predict whether a partnership can work.",
    includes: [
      "Research across YouTube, Instagram, TikTok and other social platforms",
      "Audience geography, roles and demographics",
      "Engagement quality and authenticity checks",
      "Content quality and brand-safety review",
    ],
    why: "Follower counts are easy to inflate. Audience fit decides whether a partnership reaches anyone who can buy.",
    signal: "A shortlist you can defend in a room.",
  },
  {
    slug: "campaign-strategy",
    index: "02",
    title: "Campaign Strategy & Planning",
    short:
      "A business goal turned into a plan, with a reason behind every creator and every dollar.",
    description:
      "A creator campaign is a media plan with a personality. We agree what success looks like before anyone is approached, so the brief is not quietly rewritten around whoever said yes.",
    includes: [
      "Objectives and success measures",
      "Creator mix and selection criteria",
      "Formats, deliverables and timing",
      "Budget allocation",
    ],
    why: "Without a plan, budgets drift towards whoever is easiest to book.",
    signal: "One page everyone actually reads.",
  },
  {
    slug: "creator-partnerships",
    index: "03",
    title: "Creator Outreach & Partnerships",
    short:
      "We approach creators, negotiate terms and secure the partnerships.",
    description:
      "We write the first email, handle the back-and-forth and put fair terms in writing. Creators remember how they were treated, which matters the second time you want to work with them.",
    includes: [
      "Direct creator outreach",
      "Rates and deliverables negotiation",
      "Usage rights and exclusivity",
      "Agreements and coordination",
    ],
    why: "Clear, fair terms protect your budget and make good creators want to work with you again.",
    signal: "Fewer surprises, on both sides.",
  },
  {
    slug: "campaign-management",
    index: "04",
    title: "Influencer Campaign Management",
    short:
      "Briefs, reviews and timelines handled, so content goes live on schedule.",
    description:
      "The unglamorous part is where campaigns fall apart: version control, claims review, disclosure, approvals. We run that layer so your team only sees the decisions that need a human.",
    includes: [
      "Creative briefs",
      "Content and claims review",
      "Disclosure compliance",
      "Approvals and publishing schedule",
    ],
    why: "Your team signs off on the work. We run everything around it.",
    signal: "Live on the date you planned.",
  },
  {
    slug: "performance-reporting",
    index: "05",
    title: "Performance Tracking & Reporting",
    short: "What each creator delivered, and what to do next.",
    description:
      "Reporting should make the next decision easier. We show delivery, reach and the outcomes your tracking can honestly support, then say plainly what we would repeat and what we would cut.",
    includes: [
      "Tracking links and codes set up before launch",
      "Reach, views and engagement",
      "Clicks, sign-ups and other available outcomes",
      "Recommendations for the next campaign",
    ],
    why: "Honest reporting shows where to scale and where to stop.",
    signal: "A report with an opinion in it.",
  },
];

export const industries = [
  {
    index: "01",
    title: "AI",
    body: "Buyers have heard every claim. A creator showing your product doing real work is what cuts through.",
    note: "Demo over deck.",
  },
  {
    index: "02",
    title: "SaaS & Software",
    body: "Software is easier to show than describe. Creators turn features into workflows your buyers recognise.",
    note: "Workflow over feature list.",
  },
  {
    index: "03",
    title: "B2B Technology",
    body: "Long cycles, many decision-makers. Practitioner voices reach the buying committee before sales does.",
    note: "Practitioner over pundit.",
  },
];

export const steps = [
  {
    index: "01",
    title: "Discover",
    short: "Map who your customers already follow, on every channel they use.",
    detail:
      "We interview your sales and support teams, read the reviews you already have and map the creators your buyers mention without being prompted. The output is a longlist, not a pitch deck.",
    outputs: ["Buyer notes", "Longlist of 30–60 creators", "Channel map"],
  },
  {
    index: "02",
    title: "Evaluate",
    short: "Verify audiences and authenticity before any rate is discussed.",
    detail:
      "We read the last uploads, not the subscriber badge. Median views, audience geography, comment quality, sponsorship density and brand safety all get checked. Creators who fail here do not get a rate card.",
    outputs: ["Vetted shortlist", "View and audience data", "Risk notes"],
  },
  {
    index: "03",
    title: "Activate",
    short: "Agree terms, brief creators and manage content to publication.",
    detail:
      "Outreach, negotiation, contracts, briefs, drafts, claims review and scheduling. One accountable person on our side, one clear timeline on yours.",
    outputs: ["Signed agreements", "Approved briefs", "Publishing calendar"],
  },
  {
    index: "04",
    title: "Measure",
    short: "Track delivery and outcomes, then sharpen the next round.",
    detail:
      "We report what was delivered, what it cost and what moved — then tell you which creators earned a second round and which ones did not. No dashboards you have to interpret alone.",
    outputs: ["Delivery report", "Outcome review", "Next-round recommendation"],
  },
];

export const principles = [
  {
    title: "Audience before reach",
    body: "A 60K channel with the right buyers beats a 2M channel with the wrong ones. We will say so even when the bigger number is more exciting.",
  },
  {
    title: "Median, not average",
    body: "One viral video can make an average look healthy. We price on the typical upload, and we show you both numbers.",
  },
  {
    title: "One accountable team",
    body: "The person who takes your brief is the person who runs the campaign. No handoff to a junior you have never met.",
  },
  {
    title: "Disclosure is not optional",
    body: "Paid means labelled. Every brief includes the disclosure line, and every draft gets checked before it goes live.",
  },
  {
    title: "No filler roster",
    body: "We do not maintain a bench of creators we have never spoken to. If you see a name, we have vetted it for this brief.",
  },
  {
    title: "Say the uncomfortable part",
    body: "If a campaign should not run, or a creator is wrong for the budget, you will hear it before you spend the money.",
  },
];

export const faqs = [
  {
    q: "How long does a campaign take?",
    a: "Most campaigns go from brief to first publication in four to six weeks. Discovery and vetting take about a week, outreach and negotiation one to two weeks, and production depends on the creators' schedules. We build the timeline backwards from your launch date.",
  },
  {
    q: "What budget do we need?",
    a: "It depends on the channels and formats, but we are honest about the floor. A credible test with two or three mid-sized creators usually starts in the low five figures including production. We will tell you if your budget is better spent elsewhere.",
  },
  {
    q: "Do you only work with YouTube creators?",
    a: "No. YouTube is often the best place to demonstrate a product, but we also work with Instagram, TikTok, LinkedIn, podcasts and newsletters. The channel follows the audience and the job to be done.",
  },
  {
    q: "Can you work with our existing agency or in-house team?",
    a: "Yes. Some clients bring us in for discovery and vetting only; others hand us the whole campaign. We are comfortable working alongside an in-house social team or a PR agency, as long as one person owns the final call.",
  },
  {
    q: "How do you measure success?",
    a: "Before the brief, we agree on one primary measure and two supporting ones. That might be demo requests, trial activations, branded search lift or qualified traffic. Views are reported, but they are not allowed to masquerade as the outcome.",
  },
  {
    q: "Do you guarantee views or sales?",
    a: "No, and be careful with anyone who does. We guarantee the vetting, the process and the reporting. Creator content is a media investment, not a vending machine.",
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
    slug: "specialist-creators-vs-big-channels",
    title: "Specialist Creators vs. Big Channels: Where Tech Brands Should Spend",
    category: "Influencer Marketing Strategy",
    date: "20 October 2026",
    isoDate: "2026-10-20",
    readTime: "6 min read",
    excerpt:
      "Large technology channels deliver reach. Specialist creators deliver relevance. How to balance a creator mix for technology products with a defined buyer.",
    standfirst:
      "The biggest channel in your category is rarely the best first buy. Here is how we think about reach, relevance and the awkward middle.",
    sections: [
      {
        paragraphs: [
          "There is a comfortable way to plan a technology campaign: pick the three biggest channels that will take the brief, ask for a dedicated video and put the logos on a slide. It is easy to approve because everyone has heard of the channels. It is also how a lot of money gets spent reaching people who will never buy.",
          "The uncomfortable question is not “who is big in tech?” It is “who does our buyer already watch when they are trying to solve this problem?” Those are different lists, and the second one is usually smaller, stranger and more effective.",
        ],
      },
      {
        heading: "Reach is not the same as relevance",
        paragraphs: [
          "A general technology channel can deliver a million views and still send you nothing but curiosity. A specialist creator with 80,000 views might reach 400 people who own the exact stack you integrate with. If your product has a defined buyer, the second number is the one that belongs in the plan.",
          "This is not an argument against big channels. It is an argument against buying them first, before you know which smaller channels actually convert. Reach tells you how many people saw something. Relevance tells you how many of them could have acted.",
        ],
      },
      {
        heading: "When a big channel earns its place",
        paragraphs: [
          "There are two good reasons to pay for scale. The first is awareness in a category where nobody knows your name yet. The second is social proof: a well-known creator saying the product is real can shorten the hesitation that smaller creators cannot. Both are legitimate. Neither replaces a specialist test.",
          "The mistake is using a big channel to answer a question only a specialist can answer. A broad tech audience will tell you whether the message is legible. It will not tell you whether the product fits a specific workflow.",
        ],
      },
      {
        heading: "A mix that actually works",
        list: [
          "Start with two or three specialist creators who serve the buyer you already know. Measure activation, not applause.",
          "Add one mid-sized channel adjacent to the category to test whether the message travels beyond the core.",
          "Only then consider a large channel, and give it a job that scale can actually do: awareness or credibility, not proof of conversion.",
        ],
      },
      {
        quote:
          "Buy the audience you need, not the audience that makes the slide look impressive.",
      },
      {
        paragraphs: [
          "The mix will look lopsided on a media plan. Good. It should look like your buyer's viewing habits, not like a ranking of subscriber counts.",
        ],
      },
    ],
  },
  {
    slug: "measure-influencer-campaign-beyond-views",
    title: "How to Measure an Influencer Campaign Beyond Views",
    category: "Creator Partnerships & Campaign Performance",
    date: "8 October 2026",
    isoDate: "2026-10-08",
    readTime: "7 min read",
    excerpt:
      "Views are easy to report and easy to misread. A framework for measuring creator campaigns against the business outcomes they were meant to deliver.",
    standfirst:
      "If the report starts and ends with views, it is not a measurement plan. It is a receipt for production.",
    sections: [
      {
        paragraphs: [
          "Views are the first number every creator platform gives you, which is exactly why they dominate reporting. They are also the least useful number on their own. A video can be watched by the wrong audience, for the wrong reason, and still look like a success in a screenshot.",
          "Measurement starts before the brief. Decide what the campaign is supposed to change — trial starts, demo requests, branded search, pipeline — and then agree how you will see it. If you cannot instrument it, say so up front instead of pretending a view was a conversion.",
        ],
      },
      {
        heading: "Three numbers teams usually miss",
        list: [
          "Assisted conversions: people who saw the creator content and converted later through another channel. Last-click attribution will hide these.",
          "Branded search lift: a rise in people searching your name or product in the days after publication. Crude, but often the clearest signal that a creator moved someone.",
          "Qualified traffic: sessions from the creator's link that match your ICP, not just the raw click count. A hundred wrong clicks is not a win.",
        ],
      },
      {
        heading: "Set the scorecard before the brief",
        paragraphs: [
          "One primary measure, two supporting measures, one guardrail. The primary measure is what the campaign is for. The supporting measures explain how it happened. The guardrail is what must not get worse — usually brand safety, customer support volume or cost per acquisition.",
          "Write it down and send it to the creator. A brief that says “drive awareness” will produce awareness-shaped content. A brief that says “we want trial sign-ups from operations leads at mid-market logistics companies” gives everyone something to aim at.",
        ],
      },
      {
        heading: "Report the misses, too",
        paragraphs: [
          "The most useful line in a campaign report is often “this creator did not work, and here is what we think we learned.” Teams that only report wins stop being trusted by the people who approve the next budget.",
          "We would rather hand you a smaller, honest number than a large one you cannot explain to finance.",
        ],
      },
      {
        quote:
          "A view is an impression. A measurement plan is a decision. Do not confuse the two.",
      },
    ],
  },
  {
    slug: "marketing-ai-products-without-hype",
    title: "Marketing AI Products With Creators Without Adding to the Hype",
    category: "AI, SaaS & Technology Marketing",
    date: "29 September 2026",
    isoDate: "2026-09-29",
    readTime: "6 min read",
    excerpt:
      "Audiences are tired of AI superlatives. How AI companies can use creator partnerships to demonstrate real value and earn trust in a sceptical market.",
    standfirst:
      "The fastest way to lose a sceptical audience is to sound like every other AI company. Show the work instead.",
    sections: [
      {
        paragraphs: [
          "AI buyers have developed a healthy allergy to the word “revolutionary.” They have seen the demos, read the threads and watched at least one product fail to survive contact with real data. A creator who repeats the same superlatives will be tuned out before the sponsored segment ends.",
          "The opportunity is not to out-claim the competition. It is to show a real person doing a real task, including the parts that are awkward. That is what earns the right to be considered.",
        ],
      },
      {
        heading: "Show the work, not the magic",
        paragraphs: [
          "A convincing integration shows the input, the messy middle and the output. It lets the creator hit a limitation and explain what they did about it. It resists the urge to cut straight from prompt to perfect result.",
          "This is harder to brief than “show how easy it is.” It is also the only version a technical audience believes.",
        ],
      },
      {
        heading: "Let the creator be sceptical",
        paragraphs: [
          "The strongest AI creator content often sounds like a review, not an advert. The creator tries the product, finds something they do not like, and says so. If the product survives that, the endorsement means more than a scripted list of features.",
          "That requires a client who is confident enough to allow it. If every sentence needs approval, you are buying a puppet, and the audience can tell.",
        ],
      },
      {
        heading: "What to brief instead of features",
        list: [
          "The task the creator already does, and the moment your product changes it.",
          "One measurable before-and-after, not a tour of the interface.",
          "The limitation you are comfortable acknowledging, and why it does not matter for this audience.",
          "A clear call to action that matches where the viewer actually is.",
        ],
      },
      {
        quote:
          "Scepticism is not the enemy of an AI campaign. Slickness is.",
      },
    ],
  },
  {
    slug: "creator-brief-that-produces-better-content",
    title: "How to Write a Creator Brief That Produces Better Content",
    category: "Influencer Marketing Strategy",
    date: "17 September 2026",
    isoDate: "2026-09-17",
    readTime: "6 min read",
    excerpt:
      "A good brief gives creators everything they need and leaves room for their voice. What to include, what to leave out, and how to avoid scripted-sounding integrations.",
    standfirst:
      "The best brief is short enough to read twice. Everything else is a script in disguise.",
    sections: [
      {
        paragraphs: [
          "Most bad creator content starts with a bad brief. Not because the client is careless, but because a brief written by committee accumulates mandates until the creator has no room left to be themselves. The result is technically compliant and completely unwatchable.",
          "A useful brief answers three questions: who is watching, what should change after they watch, and what must be true for the video to be honest. Everything else is optional.",
        ],
      },
      {
        heading: "What to include",
        list: [
          "The audience, in plain language: role, context and what they already believe.",
          "The one thing the viewer should understand or do. One.",
          "Three to five must-say points, written as ideas rather than sentences.",
          "The disclosure line and any legal requirements.",
          "Deliverables, deadlines, approval steps and who has final sign-off.",
        ],
      },
      {
        heading: "What to leave out",
        paragraphs: [
          "Leave out the script, the shot list and the twelve mandatory phrases. Leave out the competitor mention you are not legally allowed to ask for. Leave out the inside-out approval chain that turns a two-day edit into a two-week negotiation.",
          "If the creator cannot explain the product in their own words after reading the brief, the brief has failed. Add context, not more bullets.",
        ],
      },
      {
        heading: "The one-page test",
        paragraphs: [
          "If the brief does not fit on one page, it is probably trying to do too much. We keep a longer appendix for reference and give the creator a one-page version that they will actually use on set.",
          "The appendix is where the brand guidelines, product details and legal notes live. The one-pager is where the job lives.",
        ],
      },
      {
        quote:
          "A brief should make the creator more themselves, not less. If it does the opposite, it is a script.",
      },
    ],
  },
  {
    slug: "influencer-marketing-for-saas-trials",
    title: "Influencer Marketing for SaaS: A Practical Guide to Driving Trials",
    category: "AI, SaaS & Technology Marketing",
    date: "8 September 2026",
    isoDate: "2026-09-08",
    readTime: "7 min read",
    excerpt:
      "Software buyers want to see the product working before they sign up. How SaaS companies can use creator partnerships to drive trials, activation and pipeline.",
    standfirst:
      "Trials are not a reach problem. They are a relevance and trust problem. Creator campaigns can help with both, if you measure the right step.",
    sections: [
      {
        paragraphs: [
          "SaaS companies often come to creators with the same request: drive sign-ups. The request is understandable and slightly wrong. A trial is not a purchase; it is a small act of trust. The creator's job is to make that trust feel reasonable, not to shove people through a form.",
          "The campaigns that work treat the creator as a guide to a specific problem. The viewer should finish the video thinking “I know exactly when I would use this,” not “I have seen another software advert.”",
        ],
      },
      {
        heading: "Pick creators who already live in the workflow",
        paragraphs: [
          "A creator who uses your category every day does not need to be taught the problem. They can show the before-and-after without sounding like a brochure. That usually means smaller channels with a defined audience, not the biggest names in technology.",
          "Look for people who already talk about the job your product does — operations, design, finance, support, engineering management. Their audience is narrower, and that is the point.",
        ],
      },
      {
        heading: "Give the viewer a real entry point",
        list: [
          "A template, calculator or checklist the creator can offer, not just a discount code.",
          "A trial that starts with the creator's actual workflow already set up.",
          "A clear next step for people who are not ready to buy: a newsletter, a comparison page, a recorded teardown.",
        ],
      },
      {
        heading: "Measure activation, not clicks",
        paragraphs: [
          "Clicks are a proxy for curiosity. Activation is a proxy for fit. If your trial requires a credit card and a 20-minute setup, a high click count can still hide a terrible campaign.",
          "Agree on the activation event before launch — first project created, first integration connected, first report exported — and give the creator a link that lets you see it. Then report honestly, including the drop-off.",
        ],
      },
      {
        quote:
          "A creator can open the door to a trial. Only the product can keep someone inside.",
      },
    ],
  },
  {
    slug: "choosing-the-right-creator-format",
    title: "LinkedIn Post, YouTube Video or Podcast Read? Choosing the Right Creator Format",
    category: "Influencer Marketing Strategy",
    date: "27 August 2026",
    isoDate: "2026-08-27",
    readTime: "5 min read",
    excerpt:
      "The format of a creator partnership shapes what it can achieve. How to match LinkedIn posts, videos, podcast reads and newsletter placements to your campaign goal.",
    standfirst:
      "Format is not a production detail. It decides what the audience can do with the message.",
    sections: [
      {
        paragraphs: [
          "Teams often choose a format because it is familiar or because a creator offers it. That is backwards. The format should follow the job: a demonstration, a credibility play and a demand-capture play need different containers.",
        ],
      },
      {
        heading: "Match the format to the job",
        list: [
          "YouTube video: best for demonstration, search and a long shelf life. Use it when the viewer needs to see the product working.",
          "LinkedIn post: best for role-targeted credibility. Use it when the buyer is reachable by job title and the message needs to look like a peer recommendation.",
          "Podcast read: best for trust and attention. Use it when the problem needs context and the host's audience already listens for 40 minutes.",
          "Newsletter placement: best for consideration and comparison. Use it when the buyer is researching and needs a reason to shortlist you.",
        ],
      },
      {
        heading: "Do not repurpose one asset everywhere",
        paragraphs: [
          "A vertical video cut from a YouTube segment rarely works on LinkedIn. A podcast read turned into a blog post loses the voice that made it credible. Each format has its own grammar, and audiences are quick to notice when they are being served a leftover.",
          "If the budget is tight, choose one format and do it properly rather than three formats badly.",
        ],
      },
      {
        heading: "Ask what the creator is actually good at",
        paragraphs: [
          "Some creators can demonstrate software beautifully and cannot write a persuasive post. Others have a newsletter that converts and a video channel that does not. The best plan uses the creator's native format, not the one that is easiest to report.",
        ],
      },
      {
        quote:
          "The right format is the one the audience already trusts the creator to use.",
      },
    ],
  },
  {
    slug: "how-to-vet-a-creator",
    title: "How to Vet a Creator Before You Sponsor Them",
    category: "Creator Partnerships & Campaign Performance",
    date: "18 August 2026",
    isoDate: "2026-08-18",
    readTime: "7 min read",
    excerpt:
      "Follower counts tell you very little. The checks that show whether a creator can reach your buyers before any budget is committed.",
    standfirst:
      "Vetting is not a vibe check. It is a short list of questions with uncomfortable answers.",
    sections: [
      {
        paragraphs: [
          "The first thing most people look at is the subscriber count. It is also the easiest number to fake, buy or inflate with a single viral video. Vetting starts when you stop looking at the badge and start looking at the audience.",
        ],
      },
      {
        heading: "The checks that matter",
        list: [
          "Audience geography: are the viewers in the markets you can actually sell to?",
          "View distribution: what does a typical upload do? If the median is far below the average, one video is carrying the channel.",
          "Comment quality: are people asking real questions, or is it a wall of emojis and spam?",
          "Sponsorship density: how many paid integrations run in a month? A channel that advertises everything advertises nothing.",
          "Brand safety: what else does the creator talk about, and would your legal team be comfortable beside it?",
          "Cadence: are they still publishing consistently, or is the channel winding down?",
        ],
      },
      {
        heading: "Red flags worth taking seriously",
        paragraphs: [
          "A sudden spike in subscribers with no corresponding view growth. Comment sections that all sound the same. A rate card that is wildly out of line with the channel's typical performance. A creator who will not share audience data or past campaign results.",
          "None of these is automatically disqualifying. Together, they are a reason to slow down.",
        ],
      },
      {
        heading: "Ask for the last three campaigns",
        paragraphs: [
          "A creator who has run brand work before should be able to tell you what the brand wanted, what was delivered and what happened next. If they cannot, you are not necessarily dealing with a bad creator — but you are taking on more risk than you need to.",
          "We ask. We also check the public record: the videos are still there, the disclosures are visible, and the comments tell you whether the audience believed it.",
        ],
      },
      {
        quote:
          "Vet the audience, the typical upload and the last three campaigns. The subscriber count can wait.",
      },
    ],
  },
];

export const platforms = ["YouTube", "Instagram", "TikTok", "X", "LinkedIn"];

export const contactEmail = "hello@hiqfluence.com";

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string, count = 3) {
  return articles.filter((article) => article.slug !== slug).slice(0, count);
}
