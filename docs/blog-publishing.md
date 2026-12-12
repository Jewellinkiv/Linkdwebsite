# Publishing the Linkd Journal through chat and GitHub

Public journal: https://linkd.com/blog. Content lives in `content/blog/*.json` in the Linkdwebsite repository. There is no separate CMS login, subscription, or database. Tell Codex the topic, intended audience, feature details, and desired release date; Codex can write or revise the source, validate it, and publish the website change through the established GitHub/Cloudflare workflow.

## Current editorial series

The original guides and two buyer guides, cover POS, customer relationships, inventory, repairs, analytics, hiring, and cross-product handoffs. The first is available at launch on December 1, 2026. The December 14, 16 and 18 buyer series releases at 9 a.m. Central. Regular releases follow the Tuesday/Thursday schedule through March 18, 2027. See [the full calendar](blog-release-calendar.md) for titles, dates, and editable sources.

Links are contextual editorial links to relevant Linkd features and the public JewelLink, CountRetail, and JewelHire sites. This release does not edit those other sites or manufacture inbound backlinks. Add links from those sites in their own relevant content when appropriate. Google crawling and indexing have their own timing; a scheduled publication is not a guarantee of search placement.

## Article fields

Each JSON file has `slug`, `title`, `description`, `category`, `author`, `preview`, `status`, `publishAt`, and `body`. An optional `updatedAt` records an actual substantive revision. Keep an existing slug stable; changing it requires a redirect for the old URL.

- `status: "draft"`: always private, regardless of date.
- `status: "scheduled"` or `"published"`: eligible only when `publishAt` has arrived. Neither bypasses the release date.
- `publishAt`: ISO 8601 timestamp including an explicit UTC offset. Use America/Chicago when choosing a local date; CST is -06:00 and CDT is -05:00. Use the offset that applies on each release date.
- `body`: plain text paragraphs separated by blank lines, `## Section heading`, `- List item`, and `[descriptive link](https://example.com/)`. HTML/MDX are not executed. Headings must be unique within an article.
- `preview`: `pos`, `crm`, `inventory`, `repairs`, `countretail`, or `jewelhire`. These use the existing fictional demo UI in a device frame.
- `author`: use the real editorial organization or writer; do not invent credentials, testimonials, customer results, or research.

Each article receives its own canonical URL, title, description, social image, BlogPosting and breadcrumb structured data, readable contents links, and published related articles. Index search, topic filtering, and pagination only see published content. Filter/search URLs are noindex with the canonical pointing to the journal.

## How automatic release works

The Cloudflare Pages Worker evaluates the publication time **on every request**. Once due, an article is eligible simultaneously on its URL, the journal, homepage latest guides, sitemap, RSS, and related guides. Future articles return 404 and are not sent in browser bundles. Pages and feeds use `Cache-Control: no-store`, including future-post 404s, so a cache cannot hold an article past its release time.

This is an automatic visibility schedule, not a cron that copies files or redeploys. No GitHub Actions budget or active chat is required at release time. An already-open browser page must be refreshed to see newly published content. Search engines discover the new sitemap entry when they next crawl.

The compiled worker contains the scheduled content; the server bundle is private. Sharing-image assets are public and may exist before article publication. Do not put confidential or embargo-sensitive information in any marketing asset.

To reschedule, update `publishAt` and deploy once. To stop a release or withdraw a guide, set `status` to `draft` and deploy. Article bodies are not available through a public preview bypass. Review future articles in their JSON sources or the local test build with a controlled test clock.

## Change and verification workflow

1. Edit or add an article JSON file. Keep product claims grounded in supported workflows; distinguish examples and suggested processes from available product behavior. Use fictional stores and people.
2. Run `npm run blog:calendar` and `npm run blog:images` to refresh the calendar and per-article sharing images.
3. Run `npm test`. This builds the actual Pages artifact and checks article quality, the date boundary, draft/future visibility, sitemap/RSS, all initial article pages, public bundle isolation, existing website behavior, and trial tests.
4. Review the journal and an article at desktop/mobile sizes. Confirm links, headings, author, dates, and the demo image. For scheduled content, inspect the source plus the future-clock rendering test.
5. Commit and publish using the repository's existing release workflow: push the branch and main as appropriate, then `npm run deploy:pages -- --commit-hash <sha>`.
6. Verify the production `/blog`, a published article, `/sitemap.xml`, `/blog/feed.xml`, and a future article's 404. Verify www redirects to the canonical apex URL.

The initial dates/counts in the scheduling test deliberately cover the launch series. When expanding or revising that series, keep the boundary test representative of the revised schedule rather than changing production time or adding a public preview override.

## Editorial basis

Guides describe the workflows shown on the Linkd site and the product roles of [JewelLink](https://www.jewellink.com/), [CountRetail](https://www.countretail.com/), and [JewelHire](https://jewelhire.com/). They avoid invented statistics, customer success claims, and guaranteed integrations. Review feature-specific claims again when product behavior changes.

Technical search implementation follows Google's [Article structured data documentation](https://developers.google.com/search/docs/appearance/structured-data/article) and [people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). Content is intended to answer real operational questions, not to repeat keywords or place unrelated links.
