# Meta Instant Forms intake

Endpoint: `https://linkd.com/api/meta/leads` (GET verification; POST signed Page webhooks).

Disabled until explicitly configured. Store the following with `wrangler pages secret put`, never in source or ad URLs:

- `META_LEADS_APP_SECRET`: the subscribing Meta app's secret.
- `META_LEADS_PAGE_TOKEN`: long-lived Page token authorized to retrieve JewelLink Page leads.
- `META_LEADS_VERIFY_TOKEN`: unique random 32+ character challenge secret.
- `META_LEADS_ENABLED=true` after configuration is complete.
- `META_LEADS_PAGE_ID=103040359383405`.
- `META_LEADS_FORM_IDS`: comma-separated reviewed native form IDs (no wildcard).
- `META_LEADS_FORM_NAME=Facebook lead form`.

Existing `SALES_FORCE_ENABLED=true` and `SALES_FORCE_SIGNING_KEY` are required. No client-side token or browser pixel is involved.

## Recovering an existing Meta submission

Operations can POST `{ "formId": "<allowed-form-id>", "leadIds": ["<original-meta-lead-id>"] }` to `/api/meta/leads/recover`. Sign the exact JSON body with the existing Linkd Sales Force intake key using HMAC-SHA256 over `meta-lead-recovery/v1:<unix-seconds>:<body>`. Set `X-Linkd-Recovery-Timestamp` and `X-Linkd-Recovery-Signature: sha256=<hex>`. Requests expire after five minutes, accept at most 20 IDs, and cannot select an unapproved form.

Recovery fetches the original record from Meta with the existing server Page credential, validates its form and ID, then uses the same intake and `meta:<lead-id>` deduplication key as normal webhooks. Responses contain only IDs, delivery results, failure stages, and numeric provider codes. They never contain contact information, provider error messages, or tokens. Repeating recovery is safe; it is an operational replay, not evidence that Meta emitted a new webhook. Confirm the destination owner and offer details in Command Center after replay.

Webhook failures now log the sanitized failure stage and numeric provider status/code so retrieval, normalization, and downstream failures can be distinguished without logging personal information.

Subscribe the selected app's Page `leadgen` webhook to this endpoint, then subscribe that app to the JewelLink Page. Preserve existing messaging subscriptions. Do not replace a shared app's messaging callback without implementing event forwarding in that application; use a dedicated app for this callback if necessary.

The handler validates the raw-body signature and exact Page/form, retrieves only that lead from Graph API v27.0, and forwards it to the authenticated Linkd sales intake. `meta:<lead-id>` is the idempotency key. Qualification answers, form/Page/ad IDs and `utm_medium=lead_form` are preserved. Errors return 503 so Meta can retry; acknowledgement only follows confirmed intake receipt. The existing sales worker remains responsible for Command Center delivery and retries.

Before enabling any ad: create a Meta test lead for the exact form; verify the inbound record and Command Center inquiry both exist, owner is `dillan@jewellink.com`, source and qualification answers are visible, and a retry produces no duplicate inquiry. Archive only that clearly labelled QA lead after verification. Test delivery is distinct from passing unit tests.

Do not send a duplicate Conversions API Lead event for the native form. Retain the existing website tracking separately. An integration failure must leave ads paused.

## January 2027 demo offer

Reviewed form `1859760935074361` is `Linkd | January 2027 Demo | $750 Migration Waived`. The offer is: book a demo for January 2027 and Linkd waives its $750 data migration fee when the store moves to Linkd. Form submission requests a demo; Dillan must confirm the date and time. No purchase deadline or attendance requirement was added.

Keep the original form `2443442456494466` in `META_LEADS_FORM_IDS` for in-flight leads. Only the new form receives the January offer, requested demo month, booking-request status, and `linkd_january2027_migration` attribution. Existing inquiries retain their original labeling. Before publishing the ad update, submit an internal test through the new form and verify the offer and POS answer reach Dillan in Command Center.

The Reel Boost form `1841682293751699`, `Linkd | January 2027 Demo | Reel Boost | $750 Migration Waived`, carries the same reviewed January offer. Add it to `META_LEADS_FORM_IDS` alongside both existing forms. Its form name remains distinct in Command Center while the offer and campaign attribution match the January demo. Test its own Meta webhook and Dillan assignment before publishing the boost.
