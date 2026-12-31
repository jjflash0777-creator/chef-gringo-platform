import assert from "node:assert/strict";
import test from "node:test";
import {
  ARTICLES,
  articleDateLabel,
  isArticlePublished,
  publishedArticleBySlug,
  publishedArticles,
} from "../app/lib/articles.ts";

const elderberry = ARTICLES.find((article) => article.slug === "elderberry-syrup");

test("the desk is seeded with twelve articles on a daily cadence from 2026-12-31", () => {
  assert.equal(ARTICLES.length, 12);
  const dates = ARTICLES.map((article) => article.publishDate).sort();
  assert.equal(dates[0], "2026-12-31");
  assert.equal(dates[dates.length - 1], "2027-01-11");
  assert.equal(new Set(dates).size, 12, "one article per day, no shared dates");
  assert.equal(new Set(ARTICLES.map((article) => article.slug)).size, 12, "slugs are unique");
  for (const article of ARTICLES) {
    assert.ok(article.title && article.dek && article.category, `${article.slug} carries title, dek, category`);
    assert.ok(article.heroImage.startsWith("/images/editorial/articles/"), `${article.slug} hero image follows the editorial pattern`);
    assert.ok(article.body.length >= 4, `${article.slug} has a real body`);
  }
});

test("date gating: an article is invisible before its New York date and visible on it", () => {
  // 2026-12-30 23:59 in New York (EST) — the night before the first drop.
  assert.equal(isArticlePublished(elderberry, new Date("2026-12-31T04:59:00Z")), false);
  // 2026-12-31 00:00 in New York — the gate opens at midnight Eastern.
  assert.equal(isArticlePublished(elderberry, new Date("2026-12-31T05:00:00Z")), true);
  // Midday on the publish date, and long after.
  assert.equal(isArticlePublished(elderberry, new Date("2026-12-31T17:00:00Z")), true);
  assert.equal(isArticlePublished(elderberry, new Date("2027-06-01T12:00:00Z")), true);
});

test("publishedArticles returns only arrived articles, newest first", () => {
  assert.deepEqual(publishedArticles(new Date("2026-12-30T12:00:00Z")), []);
  const newYearsDay = publishedArticles(new Date("2027-01-01T15:00:00Z")).map((article) => article.slug);
  assert.deepEqual(newYearsDay, ["fix-my-sauce-hollandaise", "elderberry-syrup"]);
  const all = publishedArticles(new Date("2027-01-11T15:00:00Z"));
  assert.equal(all.length, 12);
  assert.equal(all[0].slug, "milk-thistle");
  assert.equal(all[all.length - 1].slug, "elderberry-syrup");
});

test("a gated article has no page: publishedArticleBySlug hides it until its date", () => {
  assert.equal(publishedArticleBySlug("elderberry-syrup", new Date("2026-12-30T12:00:00Z")), undefined);
  assert.equal(publishedArticleBySlug("elderberry-syrup", new Date("2026-12-31T12:00:00Z"))?.slug, "elderberry-syrup");
  assert.equal(publishedArticleBySlug("no-such-article", new Date("2027-06-01T12:00:00Z")), undefined);
});

test("apothecary articles carry the standing compliance lines verbatim", () => {
  const apothecary = ARTICLES.filter((article) => article.category === "The Home Apothecary");
  assert.equal(apothecary.length, 7);
  for (const article of apothecary) {
    const text = article.body.map((block) => ("text" in block ? block.text : block.items?.join(" ") ?? "")).join(" ");
    assert.match(text, /traditionally used/i, `${article.slug} uses traditionally-used language`);
    assert.match(text, /not medical advice/i, `${article.slug} carries the not-medical-advice line`);
    assert.doesNotMatch(text, /\bcures?\b|\btreats\b|\bheals\b/i, `${article.slug} makes no cure/treat/heal claim`);
  }
});

test("articleDateLabel renders the stamped date", () => {
  assert.equal(articleDateLabel("2026-12-31"), "December 31, 2026");
  assert.equal(articleDateLabel("2027-01-11"), "January 11, 2027");
});

test("latest post follows the newest published article, falling back to the newest editorial feature", async () => {
  const { latestPost } = await import("../app/lib/latest-post.ts");
  // Before the first article drops, the hero points at the flagship.
  const before = latestPost(new Date("2026-12-31T04:59:00Z"));
  assert.equal(before.href, "/learn/mother-sauces-foundations-of-flavor");
  // On Dec 31 in New York, Elderberry Syrup takes over.
  const dayOne = latestPost(new Date("2026-12-31T05:00:00Z"));
  assert.equal(dayOne.href, "/articles/elderberry-syrup");
  assert.equal(dayOne.title, "Elderberry Syrup: The Winter Syrup, Made Right");
  // On Jan 2, the Jan 2 article is the latest — the hero never goes stale.
  const later = latestPost(new Date("2027-01-02T12:00:00Z"));
  assert.ok(later.href.startsWith("/articles/"));
  assert.equal(later.publishedAt, "2027-01-02");
});
