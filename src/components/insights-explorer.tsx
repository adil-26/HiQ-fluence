"use client";

import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/article-card";
import type { Article } from "@/lib/content";

export function InsightsExplorer({ articles }: { articles: Article[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles],
  );
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () =>
      active === "All"
        ? articles
        : articles.filter((article) => article.category === active),
    [active, articles],
  );

  return (
    <div>
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter insights by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const isActive = category === active;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={isActive}
                className={`rounded-full border px-3.5 py-2 font-mono text-[0.7rem] font-medium transition-colors duration-200 ${
                  isActive
                    ? "border-[#6ee7b7] bg-[#6ee7b7] text-[#050a08]"
                    : "border-white/15 bg-white/[0.03] text-paper/65 hover:border-emerald-400/40 hover:text-paper"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/45">
          {filtered.length} {filtered.length === 1 ? "article" : "articles"}
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <div key={article.slug} className="h-full">
            <ArticleCard article={article} />
          </div>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {filtered.length} articles in {active}.
      </p>
    </div>
  );
}
