import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articleDateLabel, publishedArticles } from "../lib/articles";

// The index is date-gated per request (see app/lib/articles.ts): a
// new article joins the list the moment its date arrives in
// America/New_York, with no redeploy.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Articles | Chef Gringo",
  description:
    "Chef Gringo articles: The Home Apothecary series, technique, kitchen rescues, and reference charts — a new one every day, published on the date stamped on it.",
};

export default function ArticlesPage() {
  const articles = publishedArticles(new Date());
  return (
    <div className="page-shell container">
      <p className="breadcrumbs">
        <Link href="/">Home</Link> / Articles
      </p>
      <p className="eyebrow">The articles desk</p>
      <h1>Short reads, one a day.</h1>
      <p className="lede">
        The Home Apothecary series, technique fixes, kitchen rescues, and the charts worth saving —
        the daily writing that used to live only on social, published here on the date stamped on
        each piece. Newest first.
      </p>

      {articles.length === 0 ? (
        <p>
          The first article lands December 31, 2026 — one a day from there. Until then, the{" "}
          <Link href="/learn">guides</Link> and the <Link href="/recipes">recipes</Link> are the
          shelf to read.
        </p>
      ) : (
        <div className="cg-food-note-rail" aria-label="Published articles">
          {articles.map((article) => (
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
      )}
    </div>
  );
}
