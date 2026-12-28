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
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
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
    <article>
      <header className="grain spotlight relative overflow-hidden bg-ink text-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines opacity-[0.14]" />
        <div className="shell relative pb-14 pt-10 md:pb-20 md:pt-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[0.72rem] text-paper/45">
            <Link href="/" className="transition-colors hover:text-paper">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/insights" className="transition-colors hover:text-paper">Insights</Link>
            <span aria-hidden="true">/</span>
            <span className="truncate text-paper/65">{article.category}</span>
          </nav>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.64rem] font-medium uppercase tracking-[0.14em] text-paper/50">
            <span className="rounded-full bg-lime px-2.5 py-1 text-ink">{article.category}</span>
            <time dateTime={article.isoDate}>{article.date}</time>
            <span aria-hidden="true" className="size-1 rounded-full bg-paper/30" />
            <span>{article.readTime}</span>
          </div>

          <h1 className="display mt-6 max-w-[18ch] text-[clamp(2.3rem,5.5vw,4.8rem)] text-paper">
            {article.title}
          </h1>

          <p className="mt-6 max-w-[50ch] font-serif text-[clamp(1.15rem,2.2vw,1.55rem)] italic leading-snug text-paper/68">
            {article.standfirst}
          </p>
        </div>
        <div aria-hidden="true" className="h-px w-full bg-gradient-to-r from-transparent via-lime/40 to-transparent" />
      </header>

      <div className="shell grid gap-12 bg-paper py-14 md:grid-cols-12 md:py-20">
        <aside className="hidden md:col-span-3 md:block">
          <div className="sticky top-28">
            <p className="text-[0.6rem] font-medium uppercase tracking-[0.16em] text-slate/55">
              In this piece
            </p>
            <ul className="mt-4 space-y-2.5 border-l border-ink/15">
              {headings.length > 0 ? (
                headings.map((heading) => (
                  <li key={heading}>
                    <a
                      href={`#${headingId(heading)}`}
                      className="block border-l border-transparent pl-4 text-[0.8rem] leading-snug text-slate transition-colors hover:border-ink hover:text-ink"
                    >
                      {heading}
                    </a>
                  </li>
                ))
              ) : (
                <li className="pl-4 text-[0.8rem] text-slate">A short read.</li>
              )}
            </ul>

            <div className="mt-8 rounded-xl border border-ink/10 bg-paper-2/60 p-4">
              <p className="font-serif text-[1rem] italic leading-snug text-ink/80">
                Written from real campaign work. Names and numbers removed; the lesson stays.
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
                    className="mt-12 scroll-mt-28 font-display text-[1.55rem] font-semibold tracking-[-0.03em] text-ink md:text-[1.8rem]"
                  >
                    {section.heading}
                  </h2>
                ) : null}

                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="mt-4 text-[1.02rem] leading-[1.8] text-ink/78">
                    {paragraph}
                  </p>
                ))}

                {section.list ? (
                  <ul className="mt-5 space-y-3 border-l border-ink/15 pl-5">
                    {section.list.map((item) => (
                      <li
                        key={item.slice(0, 40)}
                        className="relative text-[0.96rem] leading-relaxed text-ink/75 before:absolute before:-left-5 before:top-[0.62em] before:size-1.5 before:rounded-full before:bg-signal"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}

                {section.quote ? (
                  <figure className="my-9 border-y border-ink/15 py-7">
                    <blockquote className="font-serif text-[clamp(1.3rem,2.6vw,1.8rem)] italic leading-snug text-ink">
                      “{section.quote}”
                    </blockquote>
                  </figure>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6">
            <p className="text-[0.72rem] uppercase tracking-[0.14em] text-slate/60">
              Filed under · {article.category}
            </p>
            <Link href="/insights" className="link-mark inline-flex text-[0.8rem] font-medium text-ink">
              Back to all insights
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <section className="border-t border-ink/10 bg-paper-2 py-16 md:py-20">
        <div className="shell">
          <div className="flex items-end justify-between gap-6 border-b border-ink/15 pb-6">
            <h2 className="font-display text-[1.6rem] font-semibold tracking-[-0.03em] text-ink md:text-[2rem]">
              Keep reading
            </h2>
            <Link href="/insights" className="link-mark hidden text-[0.8rem] font-medium text-ink sm:inline-flex">
              All insights
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-3">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} compact />
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

function ArticleSkeleton() {
  return (
    <div className="bg-paper">
      <div className="bg-ink py-16">
        <div className="shell">
          <div className="h-4 w-36 rounded bg-white/10" />
          <div className="mt-8 h-12 max-w-2xl rounded bg-white/10" />
          <div className="mt-4 h-6 max-w-xl rounded bg-white/10" />
        </div>
      </div>
      <div className="shell py-14">
        <div className="h-4 max-w-3xl rounded bg-ink/10" />
        <div className="mt-3 h-4 max-w-2xl rounded bg-ink/10" />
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
