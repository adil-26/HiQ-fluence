import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/button-link";
import { HormoziOfferTabs } from "@/components/hormozi-offer-tabs";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { ArticleCard } from "@/components/article-card";
import { ArrowUpRight, Check } from "@/components/icons";
import {
  animationStyles,
  articles,
  clientProofStats,
  faqs,
  industries,
  steps,
} from "@/lib/content";

const creatorShowcase = [
  {
    name: "Toasty Bros",
    badge: "Worked Together · USA",
    genre: "PC Hardware & Custom Builds",
    subs: "956K subs",
    videoTitle: "We Bought Five Legendary GPUs for $269…Bad Idea?",
    videoUrl: "https://www.youtube.com/watch?v=1Iy3KB3L0yw",
    thumb: "/creators/toasty-bros.jpg",
    avatar: "/creators/toasty-bros-avatar.jpg",
  },
  {
    name: "Matt Talks Tech",
    badge: "UK Tech Roster · UK",
    genre: "UK Laptops, PC & Consumer Tech",
    subs: "822K subs",
    videoTitle: "Mac Neo: The $399 Windows KILLER Device We've Been Waiting For!",
    videoUrl: "https://www.youtube.com/watch?v=jz8M8D2wewg",
    thumb: "/creators/matt-talks-tech.jpg",
    avatar: "/creators/matt-talks-tech-avatar.jpg",
  },
  {
    name: "ScatterVolt",
    badge: "US Hardware · USA",
    genre: "Gaming PCs & Components",
    subs: "577K subs",
    videoTitle: "Last Minute Cyber Monday PC Deals! (2026)",
    videoUrl: "https://www.youtube.com/watch?v=dL2xyMg0WK0",
    thumb: "/creators/scattervolt.jpg",
    avatar: "/creators/scattervolt-avatar.jpg",
  },
  {
    name: "Andrew Clare",
    badge: "US Desk Gear · USA",
    genre: "Desk Setups & Home Office",
    subs: "120K subs",
    videoTitle: "iPhone Duo Honest Review | A Long Term User Perspective",
    videoUrl: "https://www.youtube.com/watch?v=97i_jghjxFQ",
    thumb: "/creators/andrew-clare.jpg",
    avatar: "/creators/andrew-clare-avatar.jpg",
  },
  {
    name: "Discover Connection",
    badge: "Travel Roster · N. America",
    genre: "Hitchhiking & Travel Films",
    subs: "1.63M subs",
    videoTitle: "I Made a Friend in Every Country - San Marino",
    videoUrl: "https://www.youtube.com/watch?v=OT0no-a5xgE",
    thumb: "/creators/discover-connection.jpg",
    avatar: "/creators/discover-connection-avatar.jpg",
  },
  {
    name: "Kraig Adams",
    badge: "Outdoor Film · USA",
    genre: "Solo Hiking & Minimalist Gear",
    subs: "851K subs",
    videoTitle: "A Stray Dog Followed Me Into the Himalayas",
    videoUrl: "https://www.youtube.com/watch?v=S03wUl1sz0k",
    thumb: "/creators/kraig-adams.jpg",
    avatar: "/creators/kraig-adams-avatar.jpg",
  },
];

const usUkGenres = [
  "AI Labs & Software",
  "PC Hardware (Toasty Bros)",
  "UK Tech & Laptops",
  "Travel Chargers & Adapters",
  "Ergonomic Desk Gear",
  "Vanlife & Overlanding",
  "Gaming & Peripherals",
  "Creator Storytelling",
];

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* 1. CLEAN CONVERSION HERO (BLUE + GREEN + WHITE) */}
      <section className="bg-ink text-paper">
        <div className="shell pb-14 pt-10 md:pb-20 md:pt-14">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="min-w-0 lg:col-span-6">
              <Reveal>
                <p className="font-mono text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-lime">
                  US &amp; UK Brand Campaigns · Multi-Genre Creators
                </p>
              </Reveal>

              <Reveal delay={60}>
                <h1 className="display mt-4 text-[clamp(2.2rem,5.2vw,4.25rem)] leading-[0.98] text-paper">
                  Real YouTube sponsorships across{" "}
                  <span className="serif-accent text-lime">US &amp; UK channels</span>{" "}
                  that convert.
                </h1>
              </Reveal>

              <Reveal delay={120}>
                <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-paper/75 md:text-[1.08rem]">
                  We run influencer campaigns for multiple US &amp; UK brands across
                  different genres — from software teams like{" "}
                  <strong className="font-semibold text-paper">AI Labs</strong> to
                  hardware creators like{" "}
                  <strong className="font-semibold text-paper">Toasty Bros</strong>,
                  travel, and desk tech. For creators, we also produce{" "}
                  <strong className="font-semibold text-lime">
                    12 animation styles (first 2 free)
                  </strong>
                  .
                </p>
              </Reveal>

              <Reveal delay={180}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <ButtonLink
                    href="/contact"
                    variant="lime"
                    className="w-full justify-center sm:w-auto"
                  >
                    Book US / UK Creator Shortlist
                  </ButtonLink>
                  <ButtonLink
                    href="/#animation-studio"
                    variant="outline"
                    className="w-full justify-center sm:w-auto"
                  >
                    Creators: 2 Free Animations
                  </ButtonLink>
                </div>

                <ul className="mt-6 grid gap-2 text-xs text-paper/65 sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 shrink-0 text-lime" /> Multi-genre US &amp; UK brand rosters
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 shrink-0 text-lime" /> Vetted on median long-form views
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 shrink-0 text-lime" /> Shortlists ready in 48 hours
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="size-3.5 shrink-0 text-lime" /> First 2 creator animations free
                  </li>
                </ul>
              </Reveal>
            </div>

            {/* Right Real YouTube Proof Frame */}
            <div className="min-w-0 lg:col-span-6">
              <Reveal delay={160}>
                <div className="rounded-2xl border border-white/15 bg-ink-2 p-3 sm:p-4">
                  <a
                    href="https://www.youtube.com/watch?v=1Iy3KB3L0yw"
                    target="_blank"
                    rel="noreferrer"
                    className="group block overflow-hidden rounded-xl border border-white/10 bg-ink"
                  >
                    <div className="relative aspect-video w-full overflow-hidden">
                      <Image
                        src="/creators/toasty-bros.jpg"
                        alt="Toasty Bros YouTube PC hardware video frame"
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="absolute left-3 top-3 rounded bg-lime px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.08em] text-ink">
                        Worked With · Toasty Bros (USA)
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-3.5">
                      <Image
                        src="/creators/toasty-bros-avatar.jpg"
                        alt="Toasty Bros avatar"
                        width={36}
                        height={36}
                        className="size-9 rounded-full border border-white/20 object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-paper">
                          Toasty Bros · 956K Subscribers
                        </p>
                        <p className="truncate text-xs text-paper/55">
                          US PC Hardware &amp; Custom Builds · 52K+ views on featured build
                        </p>
                      </div>
                      <ArrowUpRight className="size-4 shrink-0 text-lime transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </a>

                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div className="card-lift flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-lime font-display text-xs font-bold text-ink">
                        AI
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-paper">
                          AI Labs · Software Partner
                        </p>
                        <p className="truncate text-[0.68rem] text-paper/55">
                          Live creator workflow integrations
                        </p>
                      </div>
                    </div>

                    <a
                      href="https://www.youtube.com/watch?v=jz8M8D2wewg"
                      target="_blank"
                      rel="noreferrer"
                      className="card-lift flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-3 transition-colors hover:bg-white/[0.08]"
                    >
                      <Image
                        src="/creators/matt-talks-tech-avatar.jpg"
                        alt="Matt Talks Tech UK avatar"
                        width={36}
                        height={36}
                        className="size-9 shrink-0 rounded-full border border-white/20 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-paper">
                          UK &amp; US Tech · Travel · Desk
                        </p>
                        <p className="truncate text-[0.68rem] text-paper/55">
                          822K+ UK tech &amp; niche rosters
                        </p>
                      </div>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Marquee
        items={[
          "US & UK Brand Partnerships",
          "Worked with AI Labs & Toasty Bros",
          "Median long-form views verified",
          "48-hour creator shortlists",
          "12 in-house animation styles",
          "First 2 creator animations free",
        ]}
      />

      {/* 2. US & UK BRAND GENRES + REAL CREATOR SHOWCASE (CRISP WHITE) */}
      <section className="border-b border-ink/10 bg-white py-14 text-ink md:py-20">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col gap-4 border-b border-ink/10 pb-8 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow text-slate">US &amp; UK Markets · Multiple Genres</p>
                <h2 className="display mt-3 text-[clamp(1.8rem,4vw,2.8rem)] text-ink">
                  Built for brands across every buying category.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-slate">
                Beyond{" "}
                <strong className="font-semibold text-ink">AI Labs</strong> and{" "}
                <strong className="font-semibold text-ink">Toasty Bros</strong>,
                we run campaigns for multiple US &amp; UK brands spanning consumer tech,
                charging gear, ergonomic setups, SaaS, and travel.
              </p>
            </div>
          </Reveal>

          <Reveal delay={60}>
            <div className="mt-6 flex flex-wrap gap-2">
              {usUkGenres.map((genre) => (
                <span
                  key={genre}
                  className="card-lift rounded-full border border-ink/15 bg-paper px-3.5 py-1.5 text-xs font-medium text-ink"
                >
                  {genre}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {creatorShowcase.map((c, i) => (
              <Reveal key={c.name} delay={(i % 3) * 65}>
                <a
                  href={c.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="card-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/15 bg-paper/40 hover:border-ink hover:shadow-md"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-ink">
                    <Image
                      src={c.thumb}
                      alt={`${c.name} YouTube thumbnail`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span
                      className={`absolute left-3 top-3 rounded px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.08em] ${
                        c.badge.startsWith("Worked")
                          ? "bg-lime text-ink"
                          : "bg-ink/90 text-paper"
                      }`}
                    >
                      {c.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div className="flex items-center gap-3">
                      <Image
                        src={c.avatar}
                        alt={`${c.name} avatar`}
                        width={36}
                        height={36}
                        className="size-9 shrink-0 rounded-full border border-ink/15 object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-display text-base font-semibold text-ink">
                          {c.name}
                        </p>
                        <p className="truncate text-xs text-slate">
                          {c.genre} · {c.subs}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 line-clamp-1 text-xs text-slate">
                      {c.videoTitle}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {clientProofStats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 50}>
                <div className="card-lift h-full rounded-xl border border-ink/12 bg-paper/50 p-5">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-slate">
                    {stat.label}
                  </p>
                  <p className="display mt-1.5 text-xl text-ink">{stat.value}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate">
                    {stat.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE HORMOZI VALUE STACK & COMPARISON */}
      <HormoziOfferTabs />

      {/* 4. CREATOR ANIMATION STUDIO + LIVE ANIMATED TIMELINE */}
      <section id="animation-studio" className="scroll-mt-20 bg-ink-2 py-16 text-paper md:py-24">
        <div className="shell">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <Reveal>
                <p className="font-mono text-[0.68rem] font-bold uppercase tracking-[0.14em] text-lime">
                  For Influencers &amp; YouTube Channels
                </p>
                <h2 className="display mt-3 text-[clamp(1.9rem,4.4vw,3.3rem)] text-paper">
                  12 animation styles that hold retention.{" "}
                  <span className="serif-accent text-lime">
                    First 2 animations free.
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-relaxed text-paper/75 md:text-base">
                  Send two timestamps from your next script or Shorts idea. We animate
                  both free so you check the pacing and retention curve inside YouTube
                  Studio before paying for anything.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <ButtonLink
                    href="/contact"
                    variant="lime"
                    className="w-full justify-center sm:w-auto"
                  >
                    Claim My 2 Free Animations
                  </ButtonLink>
                  <span className="text-xs text-paper/60">
                    Zero card required · You keep both clips
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Animated Production Timeline Visual */}
            <div className="min-w-0 lg:col-span-6">
              <Reveal delay={120}>
                <div className="relative rounded-2xl border border-white/15 bg-ink p-5 sm:p-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 text-xs">
                    <span className="font-mono text-paper/70">TIMELINE · TRIAL_CLIP_01.MP4</span>
                    <span className="rounded bg-lime px-2 py-0.5 text-[0.62rem] font-bold text-ink">
                      $0 First 2 Clips
                    </span>
                  </div>

                  <div className="relative mt-4 space-y-3 overflow-hidden text-xs">
                    {/* Moving Lime Playhead */}
                    <div
                      aria-hidden="true"
                      className="timeline-playhead pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-lime shadow-[0_0_12px_rgba(200,245,60,0.8)]"
                    >
                      <span className="absolute -left-[3px] top-0 size-2 rounded-full bg-lime" />
                    </div>

                    <div>
                      <div className="mb-1 flex justify-between text-[0.68rem] text-paper/55">
                        <span>V3 · 3D Camera / Horror / Cinematic</span>
                        <span>00:00 – 00:45</span>
                      </div>
                      <div className="h-7 rounded-md border border-lime/40 bg-lime/20 px-3 py-1.5 font-medium text-lime">
                        Intro Hook + Dynamic Scene
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-[0.68rem] text-paper/55">
                        <span>V2 · 2D Stickman / Cartoon / Frame-by-Frame</span>
                        <span>00:45 – 02:10</span>
                      </div>
                      <div className="h-7 w-[82%] rounded-md border border-white/20 bg-white/10 px-3 py-1.5 font-medium text-paper">
                        Story Cutaway (Retention Reset)
                      </div>
                    </div>
                    <div>
                      <div className="mb-1 flex justify-between text-[0.68rem] text-paper/55">
                        <span>V1 · Motion Graphics / 2D Explainer</span>
                        <span>02:10 – 03:00</span>
                      </div>
                      <div className="h-7 w-[68%] rounded-md border border-white/15 bg-ink-3 px-3 py-1.5 text-paper/80">
                        Sponsor Read Callout + Charts
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {animationStyles.map((style, i) => (
              <Reveal key={style.name} delay={(i % 4) * 45}>
                <div className="card-lift flex h-full flex-col justify-between rounded-xl border border-white/15 bg-white p-5 text-ink hover:shadow-md">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-slate">
                        {style.index}
                      </span>
                      <span className="rounded-full bg-lime px-2.5 py-0.5 text-[0.62rem] font-bold text-ink">
                        2 Free Trial
                      </span>
                    </div>
                    <h3 className="display mt-2.5 text-lg text-ink">{style.name}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate">
                      {style.bestFor}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MULTI-GENRE VERTICALS + 4-STEP PROCESS */}
      <section className="bg-white py-16 text-ink md:py-24">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow text-slate">How Campaigns Ship Across US &amp; UK</p>
              <h2 className="display mt-3 text-[clamp(1.85rem,4.2vw,3rem)] text-ink">
                Multiple genres. One plain workflow.
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry, i) => (
              <Reveal key={industry.index} delay={i * 55}>
                <div className="card-lift flex h-full flex-col justify-between rounded-xl border border-ink/15 bg-paper/60 p-6 hover:border-ink">
                  <div>
                    <span className="font-mono text-xs font-semibold text-slate">
                      {industry.index} · {industry.note}
                    </span>
                    <h3 className="display mt-3 text-xl text-ink">
                      {industry.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate">
                      {industry.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={80}>
            <div className="mt-12 rounded-2xl bg-ink p-6 text-paper sm:p-8 md:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
                <div>
                  <p className="eyebrow text-lime">4-Step Process</p>
                  <h3 className="display mt-2 text-xl text-paper sm:text-2xl">
                    From brief to live YouTube upload cleanly
                  </h3>
                </div>
                <Link
                  href="/approach"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-paper transition-colors hover:bg-white/10"
                >
                  Full Process Breakdown <ArrowUpRight className="size-3.5" />
                </Link>
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {steps.map((step) => (
                  <div key={step.index} className="space-y-2">
                    <span className="inline-block rounded bg-lime px-2 py-0.5 font-mono text-[0.68rem] font-bold text-ink">
                      STEP {step.index}
                    </span>
                    <h4 className="display text-lg text-paper">{step.title}</h4>
                    <p className="text-xs leading-relaxed text-paper/65">
                      {step.short}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. OBJECTION-KILLER FAQ + FIELD NOTES */}
      <section className="border-t border-ink/10 bg-paper py-16 md:py-24">
        <div className="shell">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-slate">Questions Answered Honestly</p>
              <h2 className="display mt-3 text-[clamp(1.85rem,4vw,2.9rem)] text-ink">
                Straight answers before you reach out
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {faqs.map((item, i) => (
              <Reveal key={item.q} delay={(i % 3) * 50}>
                <div className="card-lift h-full rounded-xl border border-ink/12 bg-white p-6">
                  <h3 className="font-display text-base font-semibold text-ink">
                    {item.q}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate">
                    {item.a}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 border-t border-ink/15 pt-14">
            <Reveal>
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <p className="eyebrow text-slate">Field Notes</p>
                  <h2 className="display mt-3 text-2xl text-ink sm:text-3xl">
                    Notes from real US &amp; UK creator campaigns
                  </h2>
                </div>
                <ButtonLink href="/insights" variant="ghost">
                  Read all field notes
                </ButtonLink>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {articles.slice(0, 3).map((article, i) => (
                <Reveal key={article.slug} delay={i * 65} className="h-full">
                  <ArticleCard article={article} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL HIGH-CONTRAST GREEN CTA */}
      <section className="bg-lime py-16 text-ink md:py-20">
        <Reveal>
          <div className="shell mx-auto max-w-4xl text-center">
            <p className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink/70">
              US &amp; UK Campaigns · Creator Animation
            </p>
            <h2 className="display mt-3 text-[clamp(2rem,5vw,4rem)] text-ink">
              Brands get a 48h creator shortlist. Creators get 2 free animations.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink/80">
              Tell us what your US or UK brand is launching, or send your channel
              to test two animations free.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink
                href="/contact"
                variant="ink"
                className="w-full justify-center sm:w-auto"
              >
                Start a Conversation
              </ButtonLink>
              <ButtonLink
                href="/services"
                variant="ghost"
                className="w-full justify-center sm:w-auto"
              >
                Explore All Services
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
