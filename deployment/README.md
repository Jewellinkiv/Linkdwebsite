# Linkd marketing website on Cloudflare Pages

Production project: `linkd-website` in Cloudflare account `47dc3695e3d0a3571e085c842cb64156`.
Domains: `linkd.com`, `www.linkd.com`. Preview: `https://linkd-website.pages.dev`.
Source: `https://github.com/Jewellinkiv/Linkdwebsite`.

## Build and deploy

Use Node 22.13 or later and the pinned npm dependencies:

```sh
npm ci
npm run build:pages
npm run lint
node --test tests/rendered-html.test.mjs
npm run test:trial
npm run deploy:pages -- --commit-hash "$(git rev-parse HEAD)"
```

The build packages public assets in `dist/pages` and bundles the complete Vinext
server graph into the private Pages `_worker.js`. The generated `_routes.json`
serves static files directly. It also removes the Vite-generated Workers config
redirect so Wrangler reads `deployment/wrangler.json` for Pages deployments.
Do not upload `dist/server` as a public directory. Images are preoptimized and
served directly; no Cloudflare Images binding is required.

## Runtime configuration

The Pages production and preview environments use `nodejs_compat` and these values:

- `NODE_ENV=production`
- `POSTMARK_FROM_EMAIL=Linkd <no-reply@linkd.com>`
- `POSTMARK_MESSAGE_STREAM=outbound`
- `POSTMARK_SERVER_TOKEN` (encrypted secret)
- `SUITE_DEMO_SIGNING_SECRET` (encrypted secret)

Keep secret values out of git and artifacts. Postmark is the existing JewelLink
server; Linkd's sending domain is verified. Demo requests continue to the existing
`support@jewellink.com` recipient. Validation and honeypot smoke checks do not send
email. A live email delivery test requires a separately authorized submission.

Trial provisioning remains a separate backend rollout. Set `LINKD_TRIAL_API_URL`
and encrypted `LINKD_TRIAL_API_KEY` only after the production trial backend is
ready. Never copy local/test credentials into this project. The trial gateway
returns an unavailable response when these are absent; this website deployment
does not deploy billing or provision a live trial backend.

## DNS migration and recovery

GoDaddy remains the registrar. Cloudflare nameservers are
`celine.ns.cloudflare.com` and `rommy.ns.cloudflare.com`.
The original 32 non-NS/SOA records were imported. Only the website records changed:
two apex A records were replaced by a proxied CNAME to `linkd-website.pages.dev`,
and `www` uses a DNS-only CNAME to the same Pages target (Pages still provides
Cloudflare hosting and HTTPS). Keep this direct CNAME: changing its proxy mode
can deactivate the Pages custom-domain binding. The remaining 29 records keep their
original values and DNS-only routing, including POS, app, auth, email and service
subdomains. DNSSEC was not enabled at GoDaddy before migration.

Previous website targets for recovery:

- apex A: `162.159.143.30` and `172.66.3.26`
- www CNAME: `custom-domains.chatgpt.site`
- previous nameservers: `ns43.domaincontrol.com`, `ns44.domaincontrol.com`

Prefer rolling back a Pages deployment for an application regression. Change DNS
only for a domain-routing problem after checking the active provider. The former
Sites manifest is retained for source history; it is not the Pages deployment
configuration. Production backend/POS hosting is independent of this migration.

If domain verification still sees the previous provider, compare authoritative DNS
with public resolvers. The 1.1.1.1 purge-cache tool can refresh `linkd.com` NS and
`www.linkd.com` CNAME entries before retrying Pages validation.
