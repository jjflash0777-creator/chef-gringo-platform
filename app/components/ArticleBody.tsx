import type { ArticleBlock } from "../lib/articles";
import styles from "./ArticleBody.module.css";

/**
 * Renders an article's structured body blocks inside the editorial
 * body column. Paragraphs, headings and lists inherit the site's
 * .editorial-body typography; the card and note blocks (the recipe /
 * method card and the safety note, carried over from the social
 * packages) get the scoped styles in ArticleBody.module.css.
 */
export function ArticleBody({ blocks }: { blocks: readonly ArticleBlock[] }) {
  // The opening paragraph carries the feature pages' kicker styling.
  const kickerIndex = blocks.findIndex((block) => block.type === "paragraph");
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={index} className={index === kickerIndex ? "article-kicker" : undefined}>
                {block.text}
              </p>
            );
          case "heading":
            return <h2 key={index}>{block.text}</h2>;
          case "list": {
            const items = block.items.map((item) => <li key={item}>{item}</li>);
            return block.ordered ? <ol key={index}>{items}</ol> : <ul key={index}>{items}</ul>;
          }
          case "card":
            return (
              <section key={index} className={styles.card} aria-label={block.title}>
                <h3>{block.title}</h3>
                <ul>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            );
          case "note":
            return (
              <div key={index} className={styles.note}>
                <strong>{block.title}</strong>
                <p>{block.text}</p>
              </div>
            );
          default:
            return null;
        }
      })}
    </>
  );
}
