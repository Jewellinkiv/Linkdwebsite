# Linkd Meta lead readiness — December 3, 2026

Approved creative: v9 music-only video, 20.4 seconds; first three sections 2 seconds each. Feed 1080x1350; Stories/Reels 1080x1920.
Ad account selected by William: Jewelry Sales Academy LLC, 1395845087904625 (portfolio 8865707600168877).
Ads must remain off until audience review and an explicit finite test duration. Budget is $100/day.

## Website intake

The signed adapter forwards accepted inquiry, guided demo and suite demo forms to `https://sales.linkd.com/api/webhooks/websites/linkd`. It includes reminder, onboarding, and optional January demo requests during trial signup. Passwords, payment fields, and resume tokens are excluded. Stable submission IDs survive form retries; the receiving CRM deduplicates them. Campaign labels persist through same-tab navigation. Original Postmark alerts remain in place; an unsuccessful CRM delivery produces a retryable form error.

Validated trial signup requests also reach Sales Force before account provisioning. They are explicitly labeled as requests with account creation and checkout unconfirmed. The same signup idempotency key is reused for lead delivery and account provisioning. An unconfirmed lead receipt stops this attempt before provisioning, allowing a safe retry. Confirmed trial activation is a separate future conversion event, not inferred from a signup request.

## Observed production state

Sales Force health endpoint returned OK. Its live receiver has an INBOUND_LINKD_SECRET reference. The website connector was merged in PR #11 (bbc29f2) and deployed as aa896413 with its matching private signing key and forwarding enabled. The staff UI requires login; production routing was instead verified through a scoped read-only backend query using the existing service identity.

Receiver routing prefers existing account/store owner, then the brand owner, then an active salesperson, then an administrator. Owner and configured recipients receive in-app alerts. Matthew Bulthuis is the only active sales user, and William Jones is the active administrator. The brand uses fallback routing: Matthew owns new unmatched inquiries; both receive in-app and staff email alerts. This is not round-robin assignment.

## Required launch proof

1. DONE: verified active owner Matthew, notification recipients Matthew and William, and enabled live staff email.
2. DONE: deployed the adapter with the matching private signing key and enable switch; other configuration preserved.
3. DONE: Chrome entered the live homepage with Instagram paid-social UTMs, navigated to /schedule-demo without query parameters, and submitted the internal QA form. The saved lead retained source, medium, campaign and creative attribution and was assigned to Matthew. Postmark confirmed delivery to both Matthew and William. Signed replay returned the same lead ID with duplicate=true. Internal test cleanup is recorded separately after confirmation.
4. Complete a dedicated Linkd dataset in the chosen Meta portfolio, attach the chosen ad account, implement Pixel and server conversions with matching event IDs, and verify in Test Events. Do not connect unrelated portfolio datasets.
5. Signup-request routing passes local integration tests without creating live accounts or charging a card. A confirmed trial activation event remains separate from lead capture and must be wired and verified before using that event for ad optimization.
6. Review audiences, exclusions and test duration with William before activating ads.

## Validation

Production website build passed. 47 rendered/API/blog/integration tests and 35 trial tests passed. Full TypeScript checking reports the existing missing drizzle-kit dependency in drizzle.config.ts. No ads or tracking dataset were activated by this change.
