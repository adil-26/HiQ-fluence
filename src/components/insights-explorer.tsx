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
      <div className="flex flex-col gap-4 border-b border-ink/15 pb-6 sm:flex-row sm:items-center sm:justify-between">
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
                className={`rounded-full border px-3.5 py-2 text-[0.75rem] font-medium transition-colors duration-200 ${
                  isActive
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/20 bg-transparent text-slate hover:border-ink/50 hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <p className="text-[0.7rem] uppercase tracking-[0.14em] text-slate/60">
          {filtered.length} {filtered.length === 1 ? "article" : "articles"}
        </p>
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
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
