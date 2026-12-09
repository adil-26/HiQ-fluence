import { Check, Play } from "@/components/icons";

export function CreatorCollage() {
  return (
    <figure className="relative mx-auto w-full max-w-[34rem] lg:mr-0">
      <figcaption className="sr-only">
        An illustrative collage of creator content: a YouTube sponsored video, a
        LinkedIn partner post and a social poll, with an audience-vetted label.
      </figcaption>

      {/* Floating verification tag */}
      <div className="absolute -left-1 top-6 z-20 flex items-center gap-2 rounded-full border border-ink/10 bg-paper px-3.5 py-2 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-ink shadow-[0_10px_30px_-12px_rgba(10,15,36,0.5)] sm:-left-4">
        <span className="flex size-5 items-center justify-center rounded-full bg-lime text-ink">
          <Check className="size-3" />
        </span>
        Audience vetted
      </div>

      {/* YouTube card */}
      <div className="drift relative ml-auto w-[86%] rotate-[1.6deg] rounded-xl border border-white/15 bg-ink-2 p-2 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.75)]">
        <div className="overflow-hidden rounded-lg bg-ink-3">
          <div className="relative aspect-[16/10] bg-[radial-gradient(circle_at_28%_20%,#33407a_0%,#1b2350_45%,#0a0f24_100%)]">
            <div className="absolute inset-x-0 top-0 flex items-center justify-between p-3">
              <span className="rounded bg-signal px-1.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.12em] text-ink">
                Paid partnership
              </span>
              <span className="rounded bg-black/40 px-1.5 py-1 text-[0.6rem] font-medium text-paper/80">
                12:04
              </span>
            </div>

            <div className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/95 text-ink shadow-lg">
              <Play className="ml-0.5 size-4" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-3">
              <div className="h-0.5 w-full overflow-hidden rounded bg-white/20">
                <div className="h-full w-[62%] rounded bg-lime" />
              </div>
            </div>
          </div>

          <div className="flex gap-3 p-3">
            <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full bg-lime font-display text-[0.7rem] font-semibold text-ink">
              MO
            </div>
            <div className="min-w-0">
              <p className="truncate text-[0.82rem] font-medium leading-snug text-paper">
                I flew to Osaka to test the new travel adapter
              </p>
              <p className="mt-1 truncate text-[0.68rem] text-paper/45">
                Mina Okada · 412K views · 2 days ago
              </p>
            </div>
          </div>
        </div>
        <p className="px-1 pb-1 pt-1.5 text-right text-[0.55rem] uppercase tracking-[0.16em] text-paper/25">
          Illustrative
        </p>
      </div>

      {/* LinkedIn card */}
      <div className="drift-slow relative -mt-4 mr-auto w-[78%] -rotate-[2deg] rounded-xl border border-ink/10 bg-paper p-3.5 text-ink shadow-[0_24px_50px_-24px_rgba(10,15,36,0.55)] sm:-mt-5">
        <div className="flex items-start gap-2.5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ink font-display text-[0.68rem] font-semibold text-paper">
            DR
          </div>
          <div className="min-w-0">
            <p className="text-[0.76rem] font-semibold leading-tight">
              Daniel Reyes
            </p>
            <p className="truncate text-[0.62rem] text-slate">
              Engineering lead · B2B SaaS
            </p>
          </div>
          <span className="ml-auto rounded border border-ink/15 px-1.5 py-0.5 text-[0.5rem] font-semibold uppercase tracking-[0.1em] text-slate">
            Partner
          </span>
        </div>
        <p className="mt-3 text-[0.8rem] leading-snug">
          Three workflows I handed to an agent this quarter — and the one I took
          back.
        </p>
        <div className="mt-3 flex items-center gap-4 border-t border-ink/10 pt-2.5 text-[0.6rem] text-slate">
          <span>1,248 reactions</span>
          <span>96 comments</span>
        </div>
      </div>

      {/* Small poll card */}
      <div className="drift absolute -bottom-6 right-0 z-20 w-[58%] rotate-[2.5deg] rounded-xl border border-ink/10 bg-lime p-3.5 text-ink shadow-[0_18px_40px_-18px_rgba(10,15,36,0.5)]">
        <p className="text-[0.58rem] font-semibold uppercase tracking-[0.12em] opacity-70">
          Story poll
        </p>
        <p className="mt-1.5 text-[0.78rem] font-medium leading-snug">
          Which adapter for Japan?
        </p>
        <div className="mt-2.5 space-y-1.5 text-[0.65rem]">
          <div className="flex items-center justify-between rounded-full bg-ink px-2.5 py-1.5 text-paper">
            <span>Type A</span>
            <span className="tabular-nums opacity-60">68%</span>
          </div>
          <div className="flex items-center justify-between rounded-full bg-ink/10 px-2.5 py-1.5">
            <span>Type B</span>
            <span className="tabular-nums opacity-60">32%</span>
          </div>
        </div>
      </div>

      {/* Measurement note */}
      <p className="absolute -left-2 bottom-10 hidden max-w-[10rem] -rotate-2 font-serif text-[0.78rem] italic leading-snug text-paper/55 sm:block">
        “Match the audience, then argue about the rate.”
      </p>
    </figure>
  );
}
