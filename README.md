# Linkd website

Public marketing site for Linkd, a jewelry POS and operations platform for
luxury retail jewelers. The site is built with Next/Vinext for OpenAI Sites and
is configured by `.openai/hosting.json`.

## What The Site Covers

- Homepage explanation of Linkd, JewelLink, CountRetail, and JewelHire
- One homepage product explorer for jewelry POS, CRM, repairs, inventory, accounting,
  payments, multi-store operations, security, and integrations
- Product screenshots, optimized WebP assets, app icons, social preview image,
  sitemap, robots file, and `llms.txt`
- Demo inquiry form backed by Postmark

## Local Setup

```bash
npm install
npm run dev
```

The local preview normally runs at `http://localhost:3000/`.

## Environment

Copy `.env.example` when setting up local or hosted form delivery:

```bash
POSTMARK_SERVER_TOKEN=
POSTMARK_FROM_EMAIL="Linkd <no-reply@linkd.com>"
POSTMARK_MESSAGE_STREAM=outbound
```

The site renders without those values, but the inquiry API returns a launch-safe
`503` until Postmark credentials are available. Demo alerts go to `support@jewellink.com`.

## Validation

Run these before publishing:

```bash
npm test
npm run lint
git diff --check
```

`npm test` builds the Vinext output and verifies the rendered pages, structured
data, SEO metadata, crawl assets, social images, mobile CSS, form behavior, and
security headers.

## SEO Surface

Primary crawl routes:

- `/` — single-page product explorer with four manually controlled slides for POS, CRM, inventory, and repairs, followed by a separate seven-slide CRM explorer
- `/cfo` — Linkd CFO overview, capability explorer, example workspace, and CFO walkthrough request
- `/pricing`
- `/start`
- `/suite-demo`

Previous product URLs redirect to their corresponding `/#feature-...` slide or the relevant payments/ecosystem section. Product previews share Mac and iPad device frames; tall iPad screens scroll within the bezel. Feature tabs support keyboard navigation, browser Back, direct links, and touch swipes, with no autoplay. Navigation, footer links, structured data, app shortcuts, and the sitemap follow this consolidated experience.

Supporting files:

- `public/sitemap.xml`
- `public/robots.txt`
- `public/llms.txt`
- `public/site.webmanifest`
- `public/og.png`

## Publishing Notes

This project already has a Sites project id in `.openai/hosting.json`. Before a
production deployment, make sure:

- the working tree has only intentional Linkd website changes;
- Postmark runtime values are configured for the hosted environment;
- the exact source state intended for deployment is committed and pushed; and
- the production deployment is created from that saved source state.

## Local trial website review

The current design includes trial signup and a $249/month/location beta offer through Friday, January 8, 2027 (11:59 p.m. Central). Standard pricing is $499/month/location. `/pricing` calculates location totals and `/start` carries them into signup. Local POS provisioning and Stripe test subscriptions are connected in the isolated review environment; unconfigured signup fails closed. Signup uses three steps and routes existing Linkd/JewelLink users to their established sign-in. See [integration requirements](docs/website-trial-integration.md).

Build with `npm run build`, then run `npm run start -- --port 4317`. Tests: `npm test`.

## Local CFO preview

The homepage includes a Linkd CFO section at `/#linkd-cfo`, with a dedicated
page at `/cfo`. CFO walkthrough links use `/schedule-demo?focus=cfo` to
preselect the inquiry focus and interest. The Owner’s Box positioning focuses on year-round profitability, expense
management, break-even analysis, sales associate ROI, and operating-margin trends.
The previews are responsive HTML/SVG charts driven by a shared synthetic dataset
in `app/cfo/demo-data.ts`; they use no product screenshots or customer records.
October’s operating results, break-even model, and associate figures reconcile to
the same fictional store. Controls change only the local illustration.

CFO requests are labeled in both the Postmark alert and Sales Force record, with
the selected focus, interests, scheduling details, and campaign attribution.
The existing signed Sales Force connector returns a lead receipt only after CRM
acceptance; delivery failures leave the form available for a retry.

```bash
LINKD_LOCAL_PREVIEW=1 npm run dev -- --port 4186
```

Open `http://localhost:4186/cfo`. Local preview mode blocks `/api/` submissions.
The example-workspace links open the public CFO example in a separate tab.
