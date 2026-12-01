/* eslint-disable @next/next/no-html-link-for-pages -- Document navigation refreshes scheduled content and resets article reading position. */
import type { Metadata } from "next";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import DeviceFrame from "../components/DeviceFrame";
import { getArticles, dateLabel, readingMinutes } from "../lib/blog";
import BlogCards from "./BlogCards";
import ConnectedJournals from "./ConnectedJournals";
import styles from "./blog.module.css";

export const dynamic = "force-dynamic";
const metadata: Metadata = {
  title: "Jewelry Retail Blog: POS, CRM, Inventory & Repairs",
  description: "Practical guides for connected jewelry retail: POS, clienteling, inventory, repairs, store analytics, and team development from Linkd.",
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/feed.xml" } },
  openGraph: { title: "The Linkd Journal | Jewelry Retail Guides", description: "Practical ideas for a more connected jewelry store.", url: "https://linkd.com/blog", type: "website", images: ["/og-linkd-v2.png"] },
  twitter: { card: "summary_large_image", title: "The Linkd Journal", description: "Practical guides for connected jewelry retail.", images: ["/og-linkd-v2.png"] },
};
type BlogQuery = { category?: string; q?: string; page?: string };
export async function generateMetadata({ searchParams }: { searchParams: Promise<BlogQuery> }): Promise<Metadata> {
  const query = await searchParams;
  return { ...metadata, ...(query.q || query.category || query.page ? { robots: { index: false, follow: true } } : {}) };
}
export default async function Blog({ searchParams }: { searchParams: Promise<{ category?: string; q?: string; page?: string }> }) {
  const query = await searchParams;
  const category = typeof query.category === "string" ? query.category : "";
  const q = typeof query.q === "string" ? query.q.trim().slice(0, 160) : "";
  const articles = getArticles();
  const categories = [...new Set(articles.map(article => article.category))];
  const filtered = articles.filter(article => (!category || article.category === category) && (!q || `${article.title} ${article.description} ${article.body}`.toLowerCase().includes(q.toLowerCase())));
  const featured = !q && !category ? filtered[0] : undefined;
  const list = featured ? filtered.slice(1) : filtered;
  const pages = Math.max(1, Math.ceil(list.length / 9));
  const page = Math.min(pages, Math.max(1, Number.parseInt(query.page || "1", 10) || 1));
  function href(changes: Record<string, string>) { const params = new URLSearchParams({ ...(q ? { q } : {}), ...(category ? { category } : {}), ...changes }); return `/blog?${params}`; }
  return <div className={`premier-page ${styles.shell}`}><SiteHeader current="blog" /><main className={styles.blog}>
    <header className={styles.masthead}><div className={styles.wrap}>
      <span className={styles.eyebrow}>THE LINKD JOURNAL</span>
      <h1>Ideas for a more<br /><em>connected store.</em></h1>
      <p>Practical guides to the work behind every great jewelry experience. From the first conversation to the next milestone.</p>
      <div className={styles.brandLine}><span>Store operations · Linkd</span><span>Clienteling · JewelLink</span><span>Retail intelligence · CountRetail</span><span>People · JewelHire</span></div>
    </div></header>
    <div className={styles.wrap}>
      <section className={styles.browse} aria-label="Browse articles"><nav className={styles.filters} aria-label="Article topics"><a aria-current={!category ? "page" : undefined} href={q ? `/blog?q=${encodeURIComponent(q)}` : "/blog"}>All articles</a>{categories.map(topic => <a key={topic} href={href({ category: topic })} aria-current={category === topic ? "page" : undefined}>{topic}</a>)}</nav>
        <form action="/blog" className={styles.search} role="search"><label htmlFor="article-search" className={styles.srOnly}>Search articles</label><input id="article-search" name="q" type="search" defaultValue={q} placeholder="Search the journal" maxLength={160} />{category && <input type="hidden" name="category" value={category} />}<button type="submit">Search</button></form>
      </section>
      {featured && page === 1 && <article className={styles.featured}><div className={styles.featureCopy}><span className={styles.category}>{featured.category} · Featured guide</span><h2><a href={`/blog/${featured.slug}`}>{featured.title}</a></h2><p>{featured.description}</p><div className={styles.meta}><time dateTime={featured.publishAt}>{dateLabel(featured.publishAt)}</time><span>{readingMinutes(featured.body)} min read</span></div><a className={styles.readButton} href={`/blog/${featured.slug}`}>Read the guide</a></div><div className={styles.featureVisual}><DeviceFrame preview={featured.preview} /><span>Linkd product illustration · Fictional demo data</span></div></article>}
      {(list.length > 0 || !featured) && <section className={styles.list} aria-labelledby="articles-title"><h2 id="articles-title">{q ? `Results for “${q}”` : category || "More from the journal"}</h2>{list.length ? <BlogCards articles={list.slice((page - 1) * 9, page * 9)} /> : <p>No articles match this search. <a href="/blog">View all articles</a>.</p>}{pages > 1 && <nav className={styles.pagination} aria-label="Article pages">{page > 1 && <a href={href({ page: String(page - 1) })}>Previous page</a>}<span>Page {page} of {pages}</span>{page < pages && <a href={href({ page: String(page + 1) })}>Next page</a>}</nav>}</section>}
      <section className={styles.editorialNote} id="editorial-team"><div><span className={styles.eyebrow}>WRITTEN FOR THE WORK YOU DO</span><h2>Better questions.<br />Clearer next steps.</h2></div><div><p>Explore jewelry-specific workflows with the Linkd Editorial Team. Our guides connect product features with practical store routines, using fictional examples rather than customer records.</p><p>New guides every Tuesday and Thursday. <a href="/blog/feed.xml">Follow the RSS feed</a>.</p></div></section>
      <ConnectedJournals />
    </div>
  </main><SiteFooter /></div>;
}
