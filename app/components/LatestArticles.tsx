"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { articleDateLabel, publishedArticles, type Article } from "../lib/articles";

type ArticleCard = Pick<Article, "slug" | "title" | "dek" | "category" | "heroImage" | "heroImageAlt" | "publishDate">;

const toCard = (article: Article): ArticleCard => ({
  slug: article.slug,
  title: article.title,
  dek: article.dek,
  category: article.category,
  heroImage: article.heroImage,
  heroImageAlt: article.heroImageAlt,
  publishDate: article.publishDate,
});

const latestCards = (instant: Date): ArticleCard[] => publishedArticles(instant).slice(0, 3).map(toCard);

/**
 * Latest articles on the homepage: the newest published pieces from
 * the articles desk, newest first. Articles are date-gated in
 * America/New_York (see app/lib/articles.ts), so — like the Recipe
 * of the Day — the server seeds the list with its render instant and
 * the component recomputes it against the visitor's clock on mount
 * and every minute: a page rendered or cached before midnight
 * Eastern still flips to the new day's article on its own, with no
 * redeploy. Renders nothing until the first article publishes.
 */
export function LatestArticles({ initialInstant }: { initialInstant: string }) {
  const [cards, setCards] = useState<ArticleCard[]>(() => latestCards(new Date(initialInstant)));

  useEffect(() => {
    const refresh = () => setCards(latestCards(new Date()));
    const initial = setTimeout(refresh, 0);
    const timer = setInterval(refresh, 60_000);
    return () => {
      clearTimeout(initial);
      clearInterval(timer);
    };
  }, []);

  if (cards.length === 0) return null;

  return (
    <div style={{ marginTop: "2.5rem" }}>
      <div className="cg-food-intelligence-head">
        <div>
          <p className="cg-type-operational">New every day</p>
          <h3 style={{ margin: 0 }}>Latest articles</h3>
        </div>
        <Link href="/articles">All articles →</Link>
      </div>
      <div className="cg-food-note-rail" aria-label="Latest Chef Gringo articles">
        {cards.map((article) => (
          <article key={article.slug}>
            <div className="cg-card-media">
              <Image
                src={article.heroImage}
                alt={article.heroImageAlt}
                width={640}
                height={400}
                sizes="(max-width: 64rem) 100vw, 33vw"
              />
            </div>
            <span>
              {article.category} ·{" "}
              <time dateTime={article.publishDate}>{articleDateLabel(article.publishDate)}</time>
            </span>
            <h3>{article.title}</h3>
            <p>{article.dek}</p>
            <Link href={`/articles/${article.slug}`}>Read →</Link>
          </article>
        ))}
      </div>
    </div>
  );
}
