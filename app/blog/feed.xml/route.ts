import { getArticles } from "../../lib/blog";
import { xmlEscape } from "../../lib/blog/publishing.mjs";
export const dynamic = "force-dynamic";
export function GET() {
  const articles = getArticles();
  const body = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>The Linkd Journal</title><link>https://linkd.com/blog</link><description>Practical guides for connected jewelry retail.</description><language>en-us</language><atom:link href="https://linkd.com/blog/feed.xml" rel="self" type="application/rss+xml"/>${articles.map(article => `<item><title>${xmlEscape(article.title)}</title><link>https://linkd.com/blog/${article.slug}</link><guid isPermaLink="true">https://linkd.com/blog/${article.slug}</guid><pubDate>${new Date(article.publishAt).toUTCString()}</pubDate><category>${xmlEscape(article.category)}</category><description>${xmlEscape(article.description)}</description></item>`).join("")}</channel></rss>`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "no-store" } });
}
