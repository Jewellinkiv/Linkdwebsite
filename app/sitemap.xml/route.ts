import base from "../../content/site-sitemap.xml?raw";
import { getArticles } from "../lib/blog";
import { xmlEscape } from "../lib/blog/publishing.mjs";
export const dynamic = "force-dynamic";
export function GET() {
  const articles = getArticles();
  const entries = `<url><loc>https://linkd.com/blog</loc>${articles[0] ? `<lastmod>${articles[0].publishAt}</lastmod>` : ""}</url>` + articles.map(article => `<url><loc>https://linkd.com/blog/${xmlEscape(article.slug)}</loc><lastmod>${xmlEscape(article.updatedAt || article.publishAt)}</lastmod></url>`).join("");
  return new Response(base.replace("</urlset>", `${entries}</urlset>`), { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-store" } });
}
