/* eslint-disable @next/next/no-html-link-for-pages -- Document navigation refreshes scheduled content and resets article reading position. */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "../../components/SiteChrome";
import DeviceFrame from "../../components/DeviceFrame";
import { getArticle, getArticles, dateLabel, readingMinutes, articleImage, safeJson } from "../../lib/blog";
import ArticleContent, { sectionId } from "../ArticleContent";
import BlogCards from "../BlogCards";
import styles from "../blog.module.css";
import ConnectedJournals from "../ConnectedJournals";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return { title: "Article not found", robots: { index: false, follow: false } };
  const url = `https://linkd.com/blog/${article.slug}`;
  return { title: article.title, description: article.description, alternates: { canonical: url }, authors: [{ name: article.author, url: "https://linkd.com/blog#editorial-team" }],
    openGraph: { title: article.title, description: article.description, type: "article", url, publishedTime: article.publishAt, modifiedTime: article.updatedAt || article.publishAt, authors: [article.author], images: [{ url: articleImage(article), width: 1200, height: 630, alt: article.title }] },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: [articleImage(article)] },
  };
}
export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const url = `https://linkd.com/blog/${article.slug}`;
  const headings = article.body.split("\n").filter(line => line.startsWith("## ")).map(line => line.slice(3));
  const related = getArticles().filter(other => other.slug !== article.slug).sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category)).slice(0, 3);
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "BlogPosting", "@id": `${url}#article`, headline: article.title, description: article.description, image: [`https://linkd.com${articleImage(article)}`], datePublished: article.publishAt, dateModified: article.updatedAt || article.publishAt, author: { "@type": "Organization", name: article.author, url: "https://linkd.com/blog#editorial-team" }, publisher: { "@type": "Organization", name: "Linkd", url: "https://linkd.com", logo: { "@type": "ImageObject", url: "https://linkd.com/icon-512.png" } }, mainEntityOfPage: url, articleSection: article.category, inLanguage: "en-US" },
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://linkd.com/" }, { "@type": "ListItem", position: 2, name: "Journal", item: "https://linkd.com/blog" }, { "@type": "ListItem", position: 3, name: article.title, item: url }] },
  ] };
  return <div className={`premier-page ${styles.shell}`}><SiteHeader current="blog" /><main className={styles.blog}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson(schema) }} />
    <header className={styles.articleHeader}><div className={styles.wrap}><nav className={styles.breadcrumb} aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/blog">Journal</a><span>/</span><span>{article.category}</span></nav><span className={styles.eyebrow}>{article.category}</span><h1>{article.title}</h1><p className={styles.dek}>{article.description}</p><div className={styles.meta}><a href="#about-the-author">{article.author}</a><time dateTime={article.publishAt}>{dateLabel(article.publishAt)}</time><span>{readingMinutes(article.body)} min read</span></div></div></header>
    <div className={styles.wrap}><figure className={styles.articleVisual}>{article.journalPhoto ? <><img className={styles.journalPhoto} src={articleImage(article)} alt={article.imageAlt || article.title} /><figcaption>From the JewelLink Journal, Winter 2027 issue.</figcaption></> : <><DeviceFrame preview={article.preview} /><figcaption>Product illustration with fictional demo data. Guides describe workflows; configuration and availability depend on your setup.</figcaption></>}</figure>
      <div className={styles.articleLayout}><aside className={styles.contents} aria-label="In this article"><strong>In this guide</strong>{headings.map(title => <a key={title} href={`#${sectionId(title)}`}>{title}</a>)}<a href="/suite-demo" className={styles.readButton}>Explore the system</a></aside><article className={styles.prose}><ArticleContent body={article.body} /><footer className={styles.author} id="about-the-author"><strong>{article.author}</strong><p>Product and workflow guides from the team behind Linkd. Examples use fictional stores and customers. Features are described in the context of a configured store workflow.</p><a href="/blog">Explore the journal</a></footer></article></div>
      {related.length > 0 && <section className={styles.related}><h2>Keep exploring</h2><BlogCards articles={related} /></section>}
      <ConnectedJournals />
      <section className={styles.cta}><div><span className={styles.eyebrow}>PUT THE IDEAS INTO PRACTICE</span><h2>See a connected store in action.</h2><p>Explore Linkd with fictional sample data and follow a complete customer visit.</p></div><a href="/suite-demo" className={styles.readButton}>Take the guided demo</a></section>
    </div>
  </main><SiteFooter /></div>;
}
