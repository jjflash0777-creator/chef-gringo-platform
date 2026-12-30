import { newYorkDayNumber } from "./recipe-registry.ts";
import { elderberrySyrup } from "../content/articles/elderberry-syrup.ts";
import { fixMySauceHollandaise } from "../content/articles/fix-my-sauce-hollandaise.ts";
import { fireCider } from "../content/articles/fire-cider.ts";
import { holidayRoastTemps } from "../content/articles/holiday-roast-temps.ts";
import { gingerTea } from "../content/articles/ginger-tea.ts";
import { searingMyth } from "../content/articles/searing-myth.ts";
import { thymeSteam } from "../content/articles/thyme-steam.ts";
import { pinchGrip } from "../content/articles/pinch-grip.ts";
import { garlicHoney } from "../content/articles/garlic-honey.ts";
import { primeRib } from "../content/articles/prime-rib.ts";
import { dandelionRoot } from "../content/articles/dandelion-root.ts";
import { milkThistle } from "../content/articles/milk-thistle.ts";

/**
 * The articles desk: short-form Chef Gringo writing (The Home
 * Apothecary, technique, rescues, reference charts) published on a
 * daily cadence. Each article is ONE content file under
 * app/content/articles/ — to publish a new one, add the file and one
 * import line here. Nothing else changes: the index, the article
 * route, the homepage Latest section and the sitemap all read this
 * registry.
 *
 * DATE GATING is the publishing mechanism. An article is visible only
 * once its publishDate has arrived in America/New_York — the same
 * midnight-Eastern flip the Recipe of the Day uses. A single deploy
 * can therefore carry weeks of daily drops: each one appears on its
 * date, everywhere, with no redeploy.
 */
export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; ordered?: boolean; items: readonly string[] }
  | { type: "card"; title: string; items: readonly string[] }
  | { type: "note"; title: string; text: string };

export type Article = {
  slug: string;
  title: string;
  dek: string;
  category: string;
  heroImage: string;
  heroImageAlt: string;
  /** Calendar date in America/New_York, "YYYY-MM-DD". */
  publishDate: string;
  body: readonly ArticleBlock[];
};

export const ARTICLES: readonly Article[] = [
  elderberrySyrup,
  fixMySauceHollandaise,
  fireCider,
  holidayRoastTemps,
  gingerTea,
  searingMyth,
  thymeSteam,
  pinchGrip,
  garlicHoney,
  primeRib,
  dandelionRoot,
  milkThistle,
];

/** Whole days since the Unix epoch for a "YYYY-MM-DD" calendar date. */
export function articleDayNumber(publishDate: string): number {
  const [year, month, day] = publishDate.split("-").map(Number);
  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

/** True once the article's publishDate has arrived in New York. */
export function isArticlePublished(article: Article, instant: Date): boolean {
  return articleDayNumber(article.publishDate) <= newYorkDayNumber(instant);
}

/** Published articles only, newest first. */
export function publishedArticles(instant: Date): Article[] {
  return ARTICLES.filter((article) => isArticlePublished(article, instant)).sort((a, b) =>
    a.publishDate === b.publishDate ? a.slug.localeCompare(b.slug) : b.publishDate.localeCompare(a.publishDate),
  );
}

/** The published article for a slug, or undefined while it is gated. */
export function publishedArticleBySlug(slug: string, instant: Date): Article | undefined {
  const article = ARTICLES.find((candidate) => candidate.slug === slug);
  return article && isArticlePublished(article, instant) ? article : undefined;
}

/** Long-form label for a publishDate, e.g. "December 31, 2026". */
export function articleDateLabel(publishDate: string): string {
  const [year, month, day] = publishDate.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
