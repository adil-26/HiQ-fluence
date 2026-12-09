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
    <article className="group relative flex h-full flex-col border-t border-ink/15 pt-5">
      <Link
        href={`/insights/${article.slug}`}
        className="flex h-full flex-col focus-visible:outline-none"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-slate">
          <span>{article.category}</span>
          <span aria-hidden="true" className="size-1 rounded-full bg-signal" />
          <span className="text-slate/70">{article.readTime}</span>
        </div>

        <h3
          className={`mt-4 font-display font-semibold tracking-[-0.03em] leading-[1.1] text-ink transition-colors group-hover:text-ink-2 ${
            compact ? "text-[1.3rem]" : "text-[1.5rem] md:text-[1.65rem]"
          }`}
        >
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
            {article.title}
          </span>
        </h3>

        <p className="mt-3 line-clamp-3 text-[0.92rem] leading-relaxed text-slate">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-6 text-[0.72rem] text-slate/80">
          <time dateTime={article.isoDate}>{article.date}</time>
          <span className="flex size-8 items-center justify-center rounded-full border border-ink/15 transition-all duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>
      </Link>
    </article>
  );
}
