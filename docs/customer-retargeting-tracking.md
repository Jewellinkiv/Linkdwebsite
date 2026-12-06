# Form-free demos and customer retargeting — December 6, 2026

Visitors can now open Linkd's eight sample-data workflows without contact information. Suite tours use a short-lived encrypted guest handoff with generic display names, not an email address or a provisioned retailer account. Existing returning profiles still work. Demo exploration never creates a CRM lead; voluntary inquiries retain the existing Sales Force/Dillan routing.

The Meta audience source is `JewelLink Directors Managers | 2026-12-03` (120250238880440145), not its lookalike. The separate draft uses customer-list inclusion as a control, with suggestion/expansion off. It remains off while creative is reviewed. Proposed cap: $140 total over seven days, within the unspent portion of the original $700 test. Meta reports below 1,000 matched users and warns of limited delivery. Existing POS-customer exclusion still requires a verified source list; do not claim this is configured without readback.

## Measurement

Advertising consent, GPC/DNT, private-page exclusions, and shared browser/server IDs remain enforced. Public browser delivery retries a transient failure once with the same ID. Page anchors no longer duplicate PageViews; known tour anchors are eligible. Meta's dataset allow list was set to linkd.com and its subdomains. The prior missing-events diagnostic covers historical data, including before server tracking was activated; its clearance must be checked after fresh traffic.

Consented events now distinguish:
- PageView: public page visited.
- LinkdEngagedVisit: page has focus and visibility for 30 seconds.
- LinkdVideoStart / LinkdVideo15Seconds: visible playing product film; autoplay can qualify, so these are not intentional-play claims.
- ViewContent: chosen guided product/workflow, with a fixed allow-listed content label.
- LinkdDemoComplete: completed guided workflow.
- LinkdFormStart: first focus in a public inquiry form; no field value collected.
- Lead: existing server-confirmed Sales Force acceptance only.

The engagement endpoint cannot accept Lead/Purchase or arbitrary content labels. It never receives form answers. Events are deduplicated once per page/content in a loaded browser session, not a count of unique people. Consent means these counts cover a subset of visitors; missing Meta events alone do not establish bounces. Use campaign UTM labels in Sales Force to corroborate leads, and don't conflate attribution with event delivery.

Validation: full build and 96 tests passed; changed TSX/route ESLint passed; browser confirmed suite entry -> guided chooser -> POS workflow without any form. Guest handoff assertions cover all three suite targets. Production deployment and live-event evidence are recorded separately.
