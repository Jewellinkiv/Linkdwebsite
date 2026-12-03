# Linkd Meta lead readiness — December 3, 2026

Approved creative: v9 music-only video, 20.4 seconds; first three sections 2 seconds each. Feed 1080x1350; Stories/Reels 1080x1920.
Ad account selected by William: Jewelry Sales Academy LLC, 1395845087904625 (portfolio 8865707600168877).
Ads must remain off until audience review and an explicit finite test duration. Budget is $100/day.

## Website intake

The signed adapter forwards accepted inquiry, guided demo and suite demo forms to `https://sales.linkd.com/api/webhooks/websites/linkd`. It includes reminder, onboarding, and optional January demo requests during trial signup. Passwords, payment fields, and resume tokens are excluded. Stable submission IDs survive form retries; the receiving CRM deduplicates them. Campaign labels persist through same-tab navigation. Original Postmark alerts remain in place; an unsuccessful CRM delivery produces a retryable form error.

This does not yet forward ordinary trial account creation or verified trial activation. Those need a separate reliable backend event; signup is not proof of a card-backed trial.

## Observed production state

Sales Force health endpoint returned OK. Its live receiver has an INBOUND_LINKD_SECRET reference. Website production secrets do not yet include SALES_FORCE_SIGNING_KEY or SALES_FORCE_ENABLED. Existing adapter PR #2 remains open. The staff UI requires login; saved Chrome credentials were not offered.

Receiver routing prefers existing account/store owner, then the brand owner, then an active salesperson, then an administrator. Owner and configured recipients receive in-app alerts. Optional staff email uses a worker; settings and delivery still require live verification. This is not round-robin assignment.

## Required launch proof

1. Log into Sales Force and verify active Linkd owner, notification recipients and staff-email setting.
2. Deploy the adapter with the matching private signing key and enable switch, preserving all other website configuration.
3. Submit a clearly labeled test via the actual website with Meta-style UTMs; verify the record, owner, campaign fields and staff notification delivery. Replay the same submission ID and verify no duplicate CRM record or alert. Archive the test afterward.
4. Complete a dedicated Linkd dataset in the chosen Meta portfolio, attach the chosen ad account, implement Pixel and server conversions with matching event IDs, and verify in Test Events. Do not connect unrelated portfolio datasets.
5. Verify ordinary signup and confirmed trial activation routing separately without charging a card.
6. Review audiences, exclusions and test duration with William before activating ads.

## Validation

Production website build passed. 47 rendered/API/blog/integration tests and 33 trial tests passed. Full TypeScript checking reports the existing missing drizzle-kit dependency in drizzle.config.ts. No ads or tracking dataset were activated by this change.
