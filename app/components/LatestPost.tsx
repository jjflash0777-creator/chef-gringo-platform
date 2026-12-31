"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { latestPost, type LatestPost } from "../lib/latest-post";

/**
 * "Latest post" surfaces that follow the newest published piece on
 * their own. Articles are date-gated in America/New_York (see
 * app/lib/articles.ts), so — like LatestArticles — the server seeds
 * each surface with its render instant and the component recomputes
 * against the visitor's clock on mount and every minute: a page
 * rendered or cached before midnight Eastern still flips to the new
 * day's article with no redeploy.
 */
function useLatestPost(initialInstant: string): LatestPost {
  const [post, setPost] = useState<LatestPost>(() => latestPost(new Date(initialInstant)));

  useEffect(() => {
    const refresh = () => setPost(latestPost(new Date()));
    const initial = setTimeout(refresh, 0);
    const timer = setInterval(refresh, 60_000);
    return () => {
      clearTimeout(initial);
      clearInterval(timer);
    };
  }, []);

  return post;
}

/** The hero's primary call to action: always the newest post. */
export function LatestPostButton({ initialInstant }: { initialInstant: string }) {
  const post = useLatestPost(initialInstant);
  return (
    <Link className="cg-button cg-button-primary" href={post.href}>
      Read the latest post <span aria-hidden="true">→</span>
    </Link>
  );
}

/** The hero board: the newest post's title, section, and dek. */
export function LatestPostBoard({ initialInstant }: { initialInstant: string }) {
  const post = useLatestPost(initialInstant);
  return (
    <aside className="cg-home-v4-hero-board" aria-label="Latest post">
      <div className="cg-approved-quote">
        <strong>{post.title}</strong>
        <small>{post.section}</small>
      </div>
      <div className="cg-home-v4-proof-card">
        <span>Latest post</span>
        <p>{post.summary}</p>
        <Link href={post.href}>
          <strong>Read it →</strong>
        </Link>
      </div>
    </aside>
  );
}

/** The /links "Latest post" card, with the page's own card classes. */
export function LatestPostLinkCard({
  initialInstant,
  classes,
}: {
  initialInstant: string;
  classes: { card: string; tag: string; title: string; detail: string; arrow: string };
}) {
  const post = useLatestPost(initialInstant);
  return (
    <Link href={post.href} className={classes.card}>
      <span className={classes.tag}>Latest post</span>
      <strong className={classes.title}>{post.title}</strong>
      <span className={classes.detail}>{post.summary}</span>
      <span className={classes.arrow} aria-hidden="true">
        →
      </span>
    </Link>
  );
}
