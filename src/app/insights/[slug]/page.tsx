import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleCard } from "@/components/article-card";
import { CtaBand } from "@/components/cta-band";
import { ArrowUpRight } from "@/components/icons";
import { articles, getArticle, getRelatedArticles } from "@/lib/content";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.isoDate,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

function headingId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function ArticleContent({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article.slug);
  const headings = article.sections
    .filter((section) => section.heading)
    .map((section) => section.heading as string);

  return (
    <div className="silk-emerald-canvas text-paper">
      <article>
        <header className="relative overflow-hidden border-b border-white/[0.08]">
          <div className="shell relative pb-14 pt-10 md:pb-20 md:pt-14">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-mono text-[0.68rem] text-paper/45"
            >
              <Link href="/" className="transition-colors hover:text-[#6ee7b7]">
                HOME
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href="/insights"
                className="transition-colors hover:text-[#6ee7b7]"
              >
                INSIGHTS
              </Link>
              <span aria-hidden="true">/</span>
              <span className="truncate text-paper/70">{article.category}</span>
            </nav>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-paper/55">
              <span className="rounded bg-[#6ee7b7] px-2.5 py-0.5 font-semibold text-[#050a08]">
                {article.category}
              </span>
              <time dateTime={article.isoDate}>{article.date}</time>
              <span aria-hidden="true" className="size-1 rounded-full bg-white/30" />
              <span>{article.readTime}</span>
            </div>

            <h1 className="display mt-6 max-w-[20ch] text-[clamp(2.2rem,5vw,4.2rem)] text-paper">
              {article.title}
            </h1>

            <p className="mt-6 max-w-[52ch] font-serif text-[clamp(1.15rem,2.2vw,1.5rem)] italic leading-snug text-paper/65">
              {article.standfirst}
            </p>
          </div>
        </header>

        <div className="shell grid gap-12 py-14 md:grid-cols-12 md:py-20">
          <aside className="hidden md:col-span-3 md:block">
            <div className="sticky top-28">
              <p className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#6ee7b7]">
                IN THIS PIECE
              </p>
              <ul className="mt-4 space-y-2.5 border-l border-white/10">
                {headings.length > 0 ? (
                  headings.map((heading) => (
                    <li key={heading}>
                      <a
                        href={`#${headingId(heading)}`}
                        className="block border-l border-transparent pl-4 text-[0.8rem] leading-snug text-paper/60 transition-colors hover:border-[#6ee7b7] hover:text-paper"
                      >
                        {heading}
                      </a>
                    </li>
                  ))
                ) : (
                  <li className="pl-4 text-[0.8rem] text-paper/55">A short read.</li>
                )}
              </ul>

              <div className="telemetry-card mt-8 rounded-xl p-4">
                <p className="font-serif text-[0.95rem] italic leading-snug text-paper/75">
                  Written by the HiQfluence team from live creator and brand
                  execution.
                </p>
              </div>
            </div>
          </aside>

          <div className="md:col-span-7 md:col-start-5">
            <div className="max-w-[62ch]">
              {article.sections.map((section, index) => (
                <section key={index} className={index === 0 ? "" : "mt-10"}>
                  {section.heading ? (
                    <h2
                      id={headingId(section.heading)}
                      className="mt-12 scroll-mt-28 font-display text-[1.45rem] font-semibold tracking-[-0.02em] text-paper md:text-[1.7rem]"
                    >
                      {section.heading}
                    </h2>
                  ) : null}

                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="mt-4 text-[1rem] leading-[1.75] text-paper/75"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.list ? (
                    <ul className="mt-5 space-y-3 border-l border-white/15 pl-5">
                      {section.list.map((item) => (
                        <li
                          key={item.slice(0, 40)}
                          className="relative text-[0.96rem] leading-relaxed text-paper/75 before:absolute before:-left-5 before:top-[0.62em] before:size-1.5 before:rounded-full before:bg-[#6ee7b7]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {section.quote ? (
                    <figure className="telemetry-card my-9 rounded-xl p-6">
                      <blockquote className="font-serif text-[clamp(1.25rem,2.6vw,1.65rem)] italic leading-snug text-[#6ee7b7]">
                        “{section.quote}”
                      </blockquote>
                    </figure>
                  ) : null}
                </section>
              ))}
            </div>

            <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper/45">
                Filed under · {article.category}
              </p>
              <Link
                href="/insights"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#6ee7b7] hover:underline"
              >
                BACK TO INSIGHTS
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-white/[0.08] py-16 md:py-20">
        <div className="shell">
          <div className="flex items-end justify-between gap-6 border-b border-white/10 pb-6">
            <h2 className="font-display text-[1.6rem] font-semibold tracking-[-0.02em] text-paper md:text-[2rem]">
              Keep reading
            </h2>
            <Link
              href="/insights"
              className="hidden items-center gap-1.5 font-mono text-xs font-semibold text-[#6ee7b7] hover:underline sm:inline-flex"
            >
              ALL INSIGHTS
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} compact />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ArticleSkeleton() {
  return (
    <div className="silk-emerald-canvas text-paper">
      <div className="shell pb-14 pt-14 md:pb-20 md:pt-20">
        <div className="h-4 w-36 rounded bg-white/10" />
        <div className="mt-8 h-12 max-w-2xl rounded bg-white/10" />
        <div className="mt-4 h-6 max-w-xl rounded bg-white/10" />
      </div>
    </div>
  );
}

export default function ArticlePage({ params }: Props) {
  return (
    <>
      <Suspense fallback={<ArticleSkeleton />}>
        <ArticleContent params={params} />
      </Suspense>
      <CtaBand />
    </>
  );
}
