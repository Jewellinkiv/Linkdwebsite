/* eslint-disable @next/next/no-html-link-for-pages -- Document navigation refreshes scheduled content and resets article reading position. */
import { getArticles } from "../lib/blog";
import BlogCards from "../blog/BlogCards";
import styles from "../blog/blog.module.css";
export default function LatestArticles() {
  const articles = getArticles().slice(0, 3);
  if (!articles.length) return null;
  return <section className={styles.homeJournal} id="journal" aria-labelledby="journal-heading"><div className={styles.homeJournalTop}><div><span className={styles.eyebrow}>THE LINKD JOURNAL</span><h2 id="journal-heading">Ideas for a more connected store.</h2></div><a href="/blog">Explore the journal</a></div><BlogCards articles={articles} /></section>;
}
