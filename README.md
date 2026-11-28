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
LINKD_ALERT_TO_EMAIL=
POSTMARK_MESSAGE_STREAM=outbound
```

The site renders without those values, but the inquiry API returns a launch-safe
`503` until Postmark credentials and recipient settings are available.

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
