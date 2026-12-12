/// <reference types="vite/client" />
import { cache } from "react";
import { publishedArticles } from "./publishing.mjs";

export type Article = {
  slug: string;
  title: string;
  category: string;
  description: string;
  body: string;
  publishAt: string;
  updatedAt?: string;
  journalPhoto?: boolean;
  imageAlt?: string;
  status: "draft" | "scheduled" | "published";
  author: string;
  preview: "break-even" | "pos" | "crm" | "inventory" | "repairs" | "countretail" | "jewelhire";
};
// Server-only graph: unpublished content is never passed into a client component.
const articles = Object.values(import.meta.glob<Article>("../../../content/blog/*.json", { eager: true, import: "default" }));
const requestTime = cache(() => Date.now());
export function getArticles(): Article[] { return publishedArticles(articles, requestTime()); }
export function getArticle(slug: string): Article | undefined { return getArticles().find(article => article.slug === slug); }
export function dateLabel(date: string) { return new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Chicago" }).format(new Date(date)); }
export function readingMinutes(body: string) { return Math.max(1, Math.ceil(body.split(/\s+/).length / 200)); }
export function articleImage(article: Article) { return `/assets/blog/${article.slug}.png`; }
export function safeJson(value: unknown) { return JSON.stringify(value).replace(/</g, "\\u003c"); }
