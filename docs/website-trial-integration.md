# Linkd jewelry website and trial signup

## Current offer — December 2, 2026

New enrollments use $499/month/location and a seven-day card-required trial.
Billing starts after seven days unless canceled, even if the customer requests a
January demo. `/start?demo_month=2027-01` preselects the optional demo request;
`/schedule-demo?intent=reminder` requests a January team follow-up only.
No lifetime-price promise or January 31 extension applies. The backend pins new
enrollment terms and preserves historical accounts; `/account` displays the
authoritative price and trial length. Deploy the matching API before the site.

The sections below describe prior implementation history and are superseded
where their offer, trial duration or card requirement differs from this section.

## Earlier implementation

- Existing main website design, branding, screenshots and page structure preserved; jewelry customer/service copy, trial CTAs and pricing added.
- Customer context and services lead the product story. SMS, web chat, reviews, text-to-pay, CountRetail analytics and the requested integration brands are represented.
- `/pricing` calculates $249/month/location during beta enrollment (through January 8, 2027 Central), then $499/month/location. `/start` carries location count into signup and explains the 3-day, no-card trial. `/login` separates demo-account access from the existing live POS login.
- `/account` renders confirmed trial/subscription status, expiry, workspace link, and explicit opt-in checkout. It never treats a success URL as proof of payment.
- `/api/trial/[action]` is a same-origin server adapter. It validates signup and fixed commercial terms, keeps the authority session token in an HttpOnly cookie, restricts redirect hosts, caps payloads, and fails closed when the account authority is not configured.

## Connected local account authority

The sibling POS checkout `linkd-trial-backend`, branch `codex/linkd-trial-billing-20261127`, now implements `/api/website-trial/{signup,signin,session,signout,checkout,portal}` and a signed Stripe webhook. It provisions actual organizations, stores and owner identities, enforces expiry through the normal POS access gate, and projects provider-confirmed subscription status. The isolated local database and Firebase Authentication emulator contain synthetic accounts only.

Local review runs at `http://localhost:4317`, with the actual POS at `http://localhost:4321` and backend at `http://127.0.0.1:4320`. JewelLink LLC's Stripe account is connected in **test mode only**. Signup, POS login, expiry, subscription before/after trial expiry, and monthly renewal were exercised locally. No deployment or live billing is enabled. See the POS checkout's `docs/website-trial-local.md` for startup and test-clock commands.

The homepage, Payments and Integrations pages now list CardPointe, Stripe and Dejavoo, verified against the POS processor contract.

## Account authority contract

Locally, `LINKD_TRIAL_API_URL=http://127.0.0.1:4320/api/website-trial` and a matching server-only `LINKD_TRIAL_API_KEY` connect the website to the authority. `LINKD_TRIAL_LOCAL_WORKSPACE_ORIGIN=http://localhost:4321` permits that exact loopback origin only in development. Hosted URLs remain restricted to the first-party HTTPS allowlist. Rate limits, password authentication, session revocation, tenant isolation and billing entitlements belong to the authority.

| Operation | Request | Required behavior |
| --- | --- | --- |
| `POST signup` | name, storeName, email, password, locations, acceptTrialTerms, fixed plan and pricing | Validate terms independently. Create isolated organization/store(s) and owner identity with canonical provisioning helpers. Seed only synthetic data. Trial starts after provisioning succeeds; persist one original end timestamp exactly 72 hours later. Idempotency-Key plus payload hash must survive retries; duplicate email does not reset the trial. |
| `POST signin` | email, password | Rate-limit, authenticate, return a new opaque session. Do not reveal whether an email exists. |
| `GET session` | X-Linkd-Trial-Session | Resolve owner, organization, allowed locations, authoritative trial/billing state and expiry. |
| `POST signout` | X-Linkd-Trial-Session | Revoke the server session before returning success. |
| `POST checkout` | acceptSubscription; X-Linkd-Trial-Session; Idempotency-Key | Resolve quantity and the original enrollment rate from the authenticated account. Reject an existing active or delinquent subscription. Create/reuse exactly one Stripe checkout attempt for the account. No charging before a usable workspace and transition to real operation exist. |
| `POST portal` | X-Linkd-Trial-Session | Create an owner-scoped Stripe billing portal session for the stored customer. |

Signup/signin response:

```json
{
  "account": {
    "name": "Demo Owner",
    "storeName": "Synthetic Jewelers",
    "locations": 2,
    "monthlyLocationCents": 24900,
    "trialEndsAt": "2026-11-30T20:00:00.000Z",
    "status": "trialing",
    "workspaceUrl": "https://practice.linkd.com/help/training",
    "checkoutAvailable": false,
    "portalAvailable": false
  },
  "sessionToken": "opaque-at-least-32-characters-no-PII",
  "sessionExpiresAt": "2026-12-04T20:00:00.000Z"
}
```

The URL above demonstrates the allowlisted shape only. Existing practice access has its own requirements; do not return it until that identity actually has access. Product session handoff must use the product's established secure identity mechanism, not a bearer token in a URL.

Session responses contain only `account`. Allowed status values are trialing, expired, active, past_due, canceled. Workspace URLs must be HTTPS on `pos.linkd.com` or `practice.linkd.com`, credential-free, without query/hash. Checkout/portal return `{ "url": "https://checkout.stripe.com/..." }` or `{ "url": "https://billing.stripe.com/..." }`. Expired/unpaid access is enforced by the product API, not the marketing UI.

## Stripe implementation requirements

The new POS `src/server/trials/stripe.ts` verifies the pinned **JewelLink LLC** account and fixed test price. It uses dedicated `LINKD_TRIAL_STRIPE_*` configuration, separate from Linkd AI billing. This billing account is separate from retailer payment processing / Connect accounts. Never reuse a retailer's credentials.

- USD 49,900 cents per month per paid location; quantity is server-derived. No annual commitment, bundled third-party subscription, or surcharge is implied by this website.
- No Stripe payment information is needed to begin a trial. Checkout is initiated only after the retailer chooses to subscribe.
- Preserve the original trial end if subscribing early. Show the exact billing start in Stripe; never grant another 3 days on retries or returning after expiration.
- Pin/verify the Stripe account and mode before creating checkout, and use a dedicated Linkd software product discriminator rather than the existing AI-credit product.
- Persist checkout attempt and idempotency state before the external call; recover after timeouts without creating duplicate subscriptions. Bind the Stripe customer/subscription to the authorized organization.
- Verify webhook signatures, mode, account, product, quantity and payment state. Process repeat and out-of-order deliveries safely. Activate only after authoritative subscription/payment confirmation. Handle renewals, failed payments, cancellation and quantity changes.
- Validate real subscription coverage and location permissions on product requests; hiding a website link is insufficient enforcement.
- Preserve real owner/setup data when cleaning synthetic data during conversion. Do not delete live financial records or import customer data as a side effect of a subscription.
- QA uses synthetic data and Stripe test mode only. No live charges, outbound messages, provider enablement, or migrations were exercised here.

## Verification

`npm test` runs the site build, rendered-page/API regression checks, and focused trial adapter tests. The repository-wide TypeScript check currently includes an unused `drizzle.config.ts` which imports the absent `drizzle-kit`; no new application TypeScript errors were reported. Browser checks cover the existing homepage, location-to-signup carryover, signup failure recovery, and mobile layouts. No end-to-end real POS provisioning or Stripe billing is claimed.

### Signup and existing-account routing

Signup now uses three steps: jewelry specialty; locations and optional annual
revenue; account credentials and trial acknowledgment. Back preserves entered
values. The gateway validates the allowlisted business profile and forwards it
to the account authority; pricing is server-derived from the offer window, and account/checkout pricing uses the backend-confirmed enrollment rate.

`/login` separates trial/subscription sign-in from established Linkd POS sign-in
and JewelLink shared login (`https://pos.linkd.com/login?via=jewellink`). Existing
product identities are refused before new provisioning in configured identity
tenants. No email-based merging or duplicate subscription is performed. A
JewelLink-only company without a Linkd connection needs administrator/support
onboarding through the existing company. The local emulator does not exercise production SSO; the separate live verification below covers one existing linked user.

Customer-facing website copy uses Linkd branding. The verified Stripe account
and its legal ownership are unchanged; Stripe-managed merchant/legal information
can still show the account's registered business name.


### Live existing-user SSO verification — November 27, 2026

The website's existing-user destination, `https://pos.linkd.com/login?via=jewellink`,
redirected through JewelLink's authenticated session and returned directly to
`https://pos.linkd.com/pos` as William Jones in Sissy's Log Cabin, Little Rock
Heights. No signup, trial, checkout, or account-provisioning step occurred.

Cloud Run recorded HTTP 200 for the shared-login exchange at
`2026-11-27T20:54:41.897015Z` on the fully serving revision
`linkd-v2-api-reg-4efe57b7-46058956791`. The relevant exchange, identity resolver,
and browser-handoff source matches that deployed commit. The exchange resolves
an existing organization/connection/user mapping and mints a token for the
mapped staff subject. A missing or changed mapping rejects sign-in rather than
provisioning another account. The flow has no trial or subscription creation call.

Focused verification passed: 9 backend exchange tests and 35 browser contract,
mounted handoff, and navigation tests. This includes unlinked/remapped rejection,
expired claims, mismatched callback state, wrong prior-session isolation, and
landing on the verified linked identity. Live testing covered the current
already-authenticated JewelLink session; fresh password/MFA and every customer's
mapping were not individually tested. No application deployment was needed.

## Beta banner and pricing update — November 28, 2026

The shared banner counts down to January 9, 2027 at 00:00 Central (`2027-01-09T06:00:00Z`), so enrollment includes all of Friday, January 8. It links to the existing three-day no-card signup. The banner disappears and new signup pricing returns to $499 when enrollment closes; accounts enrolled during the beta retain their $249 rate in account display and checkout. No lifetime-price promise is presented. The backend returns `monthlyLocationCents` in every public account response; old backend responses without it fail closed rather than showing a guessed price. Both repositories must ship together.

A separate $249 monthly **test-mode** Stripe price was created and configured in the backend's ignored local environment. The backend's own price/account verifier passed against Stripe. This does not enable live billing, prove a completed beta checkout, or deploy either checkout.

## Production card requirement (November 28, 2026)

The current signup terms supersede the earlier no-card model. A card is required
before store access. New accounts remain `card_required` with a null trial end and
no workspace link until Stripe confirms the card-backed subscription. Checkout
starts three free days; monthly billing then begins automatically unless canceled.
Signup and the account page disclose the location count, total rate, renewal and
cancellation terms. The provider-hosted checkout confirms those terms again.

The website canonicalizes www to https://linkd.com, preserving the path and query,
so the HttpOnly session survives Stripe's return to /account. The production
gateway targets https://pos.linkd.com/api/website-trial with a dedicated shared
server secret. Runtime credentials belong in Cloudflare Pages secrets only.

The API release is tracked in LinkdSuites/NextJsConversion PR #1963. It includes
migration 1040 and enforces the same access boundary inside the POS. A successful
browser return cannot activate access; signed webhooks reconcile current provider
state. Existing Linkd and JewelLink users keep their established sign-in paths.
