import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "../../components/ArticleBody";
import { FieldNotesCapture } from "../../components/FieldNotesCapture";
import { RelatedPosts } from "../../components/RelatedPosts";
import { articleDateLabel, publishedArticleBySlug, publishedArticles } from "../../lib/articles";

// Date gating is evaluated per request: an article appears the
// moment its publishDate arrives in America/New_York, with no
// redeploy. Never let this route prerender into a stale answer.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = publishedArticleBySlug(slug, new Date());
  if (!article) return {};
  return {
    title: article.title,
    description: article.dek,
    openGraph: {
      title: article.title,
      description: article.dek,
      images: [article.heroImage],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const now = new Date();
  const article = publishedArticleBySlug(slug, now);
  if (!article) notFound();

  const more = publishedArticles(now)
    .filter((candidate) => candidate.slug !== article.slug)
    .slice(0, 3);

  return (
    <main className="editorial-article">
      <header className="editorial-hero">
        <div className="editorial-hero-copy">
          <p className="breadcrumbs">
            <Link href="/">Home</Link> / <Link href="/articles">Articles</Link> / {article.category}
          </p>
          <p className="eyebrow">{article.category}</p>
          <h1>{article.title}</h1>
          <p className="editorial-deck">{article.dek}</p>
          <div className="editorial-meta">
            <span>Chef Gringo</span>
            <span>
              <time dateTime={article.publishDate}>{articleDateLabel(article.publishDate)}</time>
            </span>
          </div>
        </div>
        <figure className="editorial-hero-image">
          <img src={article.heroImage} alt={article.heroImageAlt} />
        </figure>
      </header>

      <div className="editorial-body">
        <ArticleBody blocks={article.body} />
        <FieldNotesCapture
          heading="One useful thing, every week."
          copy="Field Notes is my weekly letter — a technique, a chart, or a mistake worth not repeating. No fluff, no spam, unsubscribe whenever."
        />
        {more.length > 0 ? (
          <RelatedPosts
            heading="More from the articles desk"
            links={more.map((candidate) => ({
              href: `/articles/${candidate.slug}`,
              label: candidate.title,
              detail: candidate.dek,
            }))}
          />
        ) : null}
      </div>
    </main>
  );
}
