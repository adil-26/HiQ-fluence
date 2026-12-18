import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import type { Article } from "@/lib/content";

export function ArticleCard({
  article,
  compact = false,
}: {
  article: Article;
  compact?: boolean;
}) {
  return (
    <article className="telemetry-card group relative flex h-full flex-col rounded-2xl p-6 transition hover:border-emerald-400/40">
      <Link
        href={`/insights/${article.slug}`}
        className="flex h-full flex-col focus-visible:outline-none"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.62rem] font-medium uppercase tracking-[0.14em] text-[#6ee7b7]">
          <span>{article.category}</span>
          <span aria-hidden="true" className="size-1 rounded-full bg-white/30" />
          <span className="text-paper/50">{article.readTime}</span>
        </div>

        <h3
          className={`mt-4 font-display font-semibold tracking-[-0.02em] leading-[1.15] text-paper transition-colors group-hover:text-[#6ee7b7] ${
            compact ? "text-[1.2rem]" : "text-[1.35rem] md:text-[1.45rem]"
          }`}
        >
          {article.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-[0.88rem] leading-relaxed text-paper/60">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-6 font-mono text-[0.68rem] text-paper/45">
          <time dateTime={article.isoDate}>{article.date}</time>
          <span className="flex size-8 items-center justify-center rounded-full border border-white/15 text-paper transition-all duration-300 group-hover:border-emerald-400/50 group-hover:bg-[#6ee7b7] group-hover:text-[#050a08]">
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
