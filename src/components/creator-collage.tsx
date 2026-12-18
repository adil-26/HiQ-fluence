import { Check, Play } from "@/components/icons";

export function CreatorCollage() {
  return (
    <figure className="relative mx-auto w-full max-w-[34rem] lg:mr-0">
      <figcaption className="sr-only">
        Campaign highlights from HiQfluence: Toasty Bros hardware sponsorship,
        multi-genre travel &amp; desk campaigns, and our 12-style creator animation studio.
      </figcaption>

      {/* Floating proof tag */}
      <div className="absolute -left-1 top-6 z-20 flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-3.5 py-2 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-ink shadow-[0_10px_30px_-12px_rgba(10,15,36,0.5)] sm:-left-4">
        <span className="flex size-5 items-center justify-center rounded-full bg-lime text-ink">
          <Check className="size-3" />
        </span>
        Toasty Bros &amp; multi-genre proof
      </div>

      {/* PC Hardware / Toasty Bros card */}
      <div className="drift relative ml-auto w-[86%] rotate-[1.4deg] rounded-xl border border-white/15 bg-ink-2 p-2 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.75)]">
        <div className="overflow-hidden rounded-lg bg-ink-3">
          <div className="relative aspect-[16/10] bg-[radial-gradient(circle_at_28%_20%,#33407a_0%,#1b2350_45%,#0a0f24_100%)]">
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
              <span className="rounded bg-signal px-2 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-ink">
                Partner Campaign
              </span>
              <span className="rounded bg-black/45 px-2 py-1 text-[0.6rem] font-medium text-paper/85">
                Median Views Verified
              </span>
            </div>

            <div className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/95 text-ink shadow-lg">
              <Play className="ml-0.5 size-4" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-3">
              <div className="h-0.5 w-full overflow-hidden rounded bg-white/20">
                <div className="h-full w-[72%] rounded bg-lime" />
              </div>
            </div>
          </div>

          <div className="flex gap-3 p-3">
            <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-lime font-display text-[0.7rem] font-semibold text-ink">
              TB
            </div>
            <div className="min-w-0">
              <p className="truncate text-[0.82rem] font-medium leading-snug text-paper">
                Worked with Toasty Bros · PC Builds, Tech &amp; Consumer Gear
              </p>
              <p className="mt-1 truncate text-[0.68rem] text-paper/55">
                Real hardware tests · Multi-brand &amp; multi-genre reach
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-vertical / Travel & Desk card */}
      <div className="drift-slow relative -mt-4 mr-auto w-[78%] -rotate-[1.8deg] rounded-xl border border-ink/10 bg-paper p-4 text-ink shadow-[0_24px_50px_-24px_rgba(10,15,36,0.55)] sm:-mt-5">
        <div className="flex items-start gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-[0.68rem] font-semibold text-paper">
            HQ
          </div>
          <div className="min-w-0">
            <p className="text-[0.76rem] font-semibold leading-tight">
              For Brands &amp; Creators
            </p>
            <p className="truncate text-[0.62rem] text-slate">
              Tech · Travel · Vanlife · Desk Setup · SaaS
            </p>
          </div>
          <span className="ml-auto rounded border border-ink/15 px-1.5 py-0.5 text-[0.52rem] font-semibold uppercase tracking-[0.1em] text-slate">
            48h Roster
          </span>
        </div>
        <p className="mt-3 text-[0.8rem] leading-snug">
          We book brand sponsorships across multiple niches and help creators grow faster.
        </p>
        <div className="mt-3 flex items-center gap-4 border-t border-ink/10 pt-2.5 text-[0.6rem] text-slate">
          <span>50K–500K+ bands</span>
          <span>12-mo sponsor vetted</span>
        </div>
      </div>

      {/* Creator Animation Studio Offer badge */}
      <div className="drift absolute -bottom-6 right-0 z-20 w-[64%] rotate-[2.2deg] rounded-xl border border-ink/10 bg-lime p-3.5 text-ink shadow-[0_18px_40px_-18px_rgba(10,15,36,0.5)]">
        <p className="text-[0.58rem] font-semibold uppercase tracking-[0.12em] opacity-75">
          For Influencers &amp; Creators
        </p>
        <p className="mt-1 text-[0.82rem] font-semibold leading-snug">
          12 Animation Styles · First 2 Free
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1 text-[0.6rem] font-medium">
          <span className="rounded-full bg-ink px-2 py-1 text-paper">2D Stickman</span>
          <span className="rounded-full bg-ink/12 px-2 py-1">3D Cinematic</span>
          <span className="rounded-full bg-ink/12 px-2 py-1">Frame-by-Frame</span>
        </div>
      </div>

      <p className="absolute -left-2 bottom-10 hidden max-w-[11rem] -rotate-2 font-serif text-[0.78rem] italic leading-snug text-paper/55 sm:block">
        “Brands get real buyers. Creators keep their audience.”
      </p>
    </figure>
  );
}
