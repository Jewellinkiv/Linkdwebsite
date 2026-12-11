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

Subscribe the selected app's Page `leadgen` webhook to this endpoint, then subscribe that app to the JewelLink Page. Preserve existing messaging subscriptions. Do not replace a shared app's messaging callback without implementing event forwarding in that application; use a dedicated app for this callback if necessary.

The handler validates the raw-body signature and exact Page/form, retrieves only that lead from Graph API v27.0, and forwards it to the authenticated Linkd sales intake. `meta:<lead-id>` is the idempotency key. Qualification answers, form/Page/ad IDs and `utm_medium=lead_form` are preserved. Errors return 503 so Meta can retry; acknowledgement only follows confirmed intake receipt. The existing sales worker remains responsible for Command Center delivery and retries.

Before enabling any ad: create a Meta test lead for the exact form; verify the inbound record and Command Center inquiry both exist, owner is `dillan@jewellink.com`, source and qualification answers are visible, and a retry produces no duplicate inquiry. Archive only that clearly labelled QA lead after verification. Test delivery is distinct from passing unit tests.

Do not send a duplicate Conversions API Lead event for the native form. Retain the existing website tracking separately. An integration failure must leave ads paused.
