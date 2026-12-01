/** One server-side gate for pages, discovery, and feeds. No build-time clock. */
export function isPublished(article, now = Date.now()) {
  return ["scheduled", "published"].includes(article.status)
    && Number.isFinite(Date.parse(article.publishAt))
    && Date.parse(article.publishAt) <= now;
}
export function publishedArticles(articles, now = Date.now()) {
  return articles.filter(article => isPublished(article, now))
    .sort((a, b) => Date.parse(b.publishAt) - Date.parse(a.publishAt) || a.slug.localeCompare(b.slug));
}
export function xmlEscape(value) {
  return String(value).replace(/[<>&"']/g, char => ({"<":"&lt;", ">":"&gt;", "&":"&amp;", '"':"&quot;", "'":"&apos;"})[char]);
}
