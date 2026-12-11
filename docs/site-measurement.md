# Landing-page measurement (December 11, 2026)

Meta clicks, landing-page views, and actual website loads are different measurements. The public landing page returns HTML successfully and a live consented test produced accepted PageView and ViewContent server events. Advertising events remain explicitly consent-gated. Historical missing visits cannot be reconstructed or backfilled from click totals.

The first-party diagnostic records daily totals in the private `linkd-website-measurement` D1 database. It stores only UTC day, a fixed public page, normalized source, fixed campaign bucket, metric, and count. No visitor IDs, IPs, user agents, raw URLs, click identifiers, contact data, or event-level records are stored. The browser diagnostic sends no cookies or referrer and contacts only Linkd. It never sends anything to Meta or changes advertising consent.

Metrics:
- `document`: successful HTML GET responses, excluding recognized crawlers, prefetch/prerender requests, and RSC navigation.
- `loaded_*`: the small standalone browser script executed, classified by the advertising choice at load. It does not depend on React hydration or Meta's SDK. This is not proof of all images finishing or a fully interactive page.
- `choice_allow` / `choice_decline`: each choice at most once per loaded document.
- `meta_page_*`: server PageView delivery outcomes (attempts, not unique visitors; a retry may add an attempt). Accepted means Meta acknowledged receipt, not that Ads Manager attributed the event to this campaign.

The current carousel maps `utm_campaign=linkd_carousel_dec2026` to `carousel_dec2026`; Meta `fb` / `ig` values map to Facebook / Instagram. QA uses `utm_campaign=internal_tracking_qa_1211` and is isolated in `internal_qa`. Unknown labels are reduced to `other`. Each document retains its initial landing labels; SPA navigations are deliberately not additional landing loads. No identity-based deduplication is performed. Reloads, unrecognized crawlers, endpoint spam, blockers and browser delivery failures can affect counts. Compare trends rather than treating these totals as unique people.

Read-only report (private Cloudflare authorization required):

```sh
npx wrangler d1 execute linkd-website-measurement --remote --config deployment/wrangler.json --command "$(cat deployment/measurement-report.sql)" --json
```

The report covers the last eight UTC dates so the current seven-day campaign fits. Compare `document`, the sum of `loaded_*`, initial consent states, choices, and Meta outcomes for the same campaign/date range. A document-to-loaded gap indicates requests without the diagnostic completing (including browser aborts/blocking); loaded pending/declined/privacy-blocked counts explain advertising measurement ineligibility. This aggregate report cannot assign a reason to an individual click.

Schema setup is additive via `deployment/measurement-schema.sql`. The binding is configured in `deployment/wrangler.json`. There is no public reporting endpoint. Keep consent/DNT/GPC gates and private-page exclusions intact. A diagnostic write failure must not break the landing page or a successful CRM lead.
