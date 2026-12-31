import { publishedArticles } from "./articles.ts";
import { latestEditorial } from "./editorial-registry.ts";

export type LatestPost = {
  title: string;
  section: string;
  summary: string;
  href: string;
  publishedAt: string;
};

/**
 * The site's newest published piece at a given instant: the newest
 * date-gated article once one has published, otherwise the newest
 * editorial feature. Every "Latest post" surface (homepage hero,
 * /links) resolves through here so they can never disagree — or go
 * stale while the articles desk publishes daily.
 */
export function latestPost(instant: Date): LatestPost {
  const [newestArticle] = publishedArticles(instant);
  if (newestArticle && newestArticle.publishDate >= latestEditorial.publishedAt) {
    return {
      title: newestArticle.title,
      section: newestArticle.category,
      summary: newestArticle.dek,
      href: `/articles/${newestArticle.slug}`,
      publishedAt: newestArticle.publishDate,
    };
  }
  return {
    title: latestEditorial.title,
    section: latestEditorial.section,
    summary: latestEditorial.summary,
    href: latestEditorial.href,
    publishedAt: latestEditorial.publishedAt,
  };
}
