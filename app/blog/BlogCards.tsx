import type { Article } from "../lib/blog";
import { dateLabel, readingMinutes } from "../lib/blog";
import styles from "./blog.module.css";

export default function BlogCards({ articles }: { articles: Article[] }) {
  return <div className={styles.grid}>{articles.map(article => <article className={styles.card} key={article.slug}>
    <div className={styles.cardTop}><span className={styles.category}>{article.category}</span><span>{readingMinutes(article.body)} min read</span></div>
    <h3><a href={`/blog/${article.slug}`}>{article.title}</a></h3>
    <p>{article.description}</p>
    <div className={styles.cardFoot}><time dateTime={article.publishAt}>{dateLabel(article.publishAt)}</time><span>Read guide</span></div>
  </article>)}</div>;
}
