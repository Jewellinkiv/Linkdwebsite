# Linkd legal center — Jam b9cfa7fe

Recording: https://jam.dev/c/b9cfa7fe-d84f-4d6e-bde2-70bf1f751af8

## Requested scope and source evidence

- At 1:51–2:54, the owner requests a Linkd legal page based on the existing JewelLink legal center, covering terms, privacy, DPA, SMS/MMS, and contact. At 2:15–2:24 the owner narrows the description to Linkd, a service of JewelLink LLC.
- Inspected recording frames at 2:07, 2:22, 2:41, and 2:53. The reference is **https://legal.jewellink.com/** (double `l`), not the transcript's single-`l` spelling.
- Reference retrieved December 1, 2026. It identifies Jewelry Sales Academy LLC d/b/a Jewellink, not JewelLink LLC. The new Linkd page uses **JewelLink LLC per the owner's explicit request**. No assertion is made that the old company is legally the same entity.
- Reference document structure: Master Terms, Privacy, Google API Use, DPA, Acceptable Use, Messaging, Demo Consent, AI Features, Subprocessors, Security. The implementation includes these topics plus a direct contact section.
- The new page is a new published version dated December 1, 2026. Publication does not claim retroactive acceptance or amend a signed contract by itself.

## Primary sources reviewed

1. Owner's existing legal center: https://legal.jewellink.com/#terms; https://legal.jewellink.com/#privacy; https://legal.jewellink.com/#dpa; https://legal.jewellink.com/#sms-mms. Used for scope, retailer responsibilities, data ownership, confidential information, indemnity structure, the twelve-month liability cap, and existing Arkansas/Pulaski County dispute venue. Not copied as a blanket find-and-replace: the source is CRM-specific and contains policies unsuitable to assert automatically for a POS.
2. FTC ROSCA statute resource: https://www.ftc.gov/legal-library/browse/statutes/restore-online-shoppers-confidence-act. Used to check the need for conspicuous commercial terms and informed authorization, without claiming that one federal rule resolves all business/consumer or state-law questions.
3. Twilio Messaging Policy (April 13, 2026 version): https://www.twilio.com/en-us/legal/messaging-policy. Used for scoped consent, evidence, sender identity, opt-outs, and the distinction between a reply to an inquiry and permission for recurring marketing. Linkd's policy does not turn a demo request into blanket SMS consent.
4. ICO controller/processor contract guidance: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract/. Used as a checklist for processing details, instructions, confidentiality, safeguards, subprocessors, assistance, return/deletion, and audits. The source flags that it is under review after the UK Data (Use and Access) Act. The page does not claim universal GDPR compliance, an executed SCC, or UK/EU hosting.
5. Google API Services User Data Policy: https://developers.google.com/terms/api-services-user-data-policy. Used for a conditional Google-data section, limited to enabled authorized features and restricted-data requirements. No particular OAuth scope is represented as present for every customer.

The EUR-Lex GDPR source returned a JavaScript verification page, and a direct US Code lookup failed; neither inaccessible result was used as substantive authority.

## Implementation and operational grounding

- `app/legal/page.tsx`: server-rendered page, metadata/canonical, accessible document navigation, stable anchors, shared site chrome.
- `app/legal/content.ts`: 11 substantive documents and published version date.
- `app/legal/page.module.css`: responsive sidebar/document cards, dark Linkd hero, anchor offsets, keyboard focus, print layout.
- The existing repository confirms Cloudflare website functions, Postmark inquiry/demo delivery, and Stripe-hosted subscription checkout/portal. The published provider section names only these in its limited website/subscription scope, then directs customers to a service-specific processing schedule. The broader application's full current subprocessor inventory was not verified by this task.
- Existing `TrialForm` discloses three days free, card before access, monthly renewal, and cancellation in Manage billing. The new terms align with that flow. No backend, existing subscriptions, payment processor, checkout consent record, or email system was changed by this subtask.
- No specific backup retention duration, recovery objective, certification, encryption-at-rest audit, international hosting region, or service-level guarantee was invented.
- General demo disclosures cover sample data, information routing, and the distinction between a tour and a card-backed trial. The separate legacy Diamond Exchange SMS demo program is not relabeled as a Linkd-wide program.
- Contact uses the repository's established `support@jewellink.com`. The old legal entity's postal address is not automatically assigned to the newly requested entity.

## Legal and product decisions to review

This is implemented legal copy, not a legal opinion or a statement that counsel approved it. Publication and an effective customer acceptance process are separate evidence.

1. **Contracting entity:** Confirm JewelLink LLC's exact registered name, business address, notice arrangements, and relationship to the entity currently operating billing. The user explicitly chose the displayed entity; existing customer contracts and Stripe billing may name another business.
2. **Beta eligibility and continued use:** The copy treats the $249 rate as retained for an uninterrupted eligible subscription, uses $499 for new subscriptions after January 8, and treats cancellation followed by restart as a new offer. These implement the owner's lifetime-use language. Treatment of newly added locations, transfers, mergers, plan changes, delinquency, and reinstatement should be made explicit in the commercial policy and tested against actual billing configuration.
3. **Cancellation and refund policy:** Copy preserves the product's existing Manage billing path and states cancellation stops renewal, with paid access normally continuing through the paid period. Verify the processor's cancellation behavior and any mandatory renewal notices, refunds, and jurisdiction-specific requirements. No test charge or cancellation was performed.
4. **Choice of law and allocation of liability:** Arkansas/Pulaski County venue and the affected-service twelve-month cap come from the owner's current legal center. Confirm that these are appropriate for JewelLink LLC and Linkd's POS function. The new copy does not introduce mandatory arbitration or a class-action waiver. Indemnities, exceptions, intellectual-property defense, refunds, and assignment deserve counsel review.
5. **DPA implementation:** Verify that processing instructions, subprocessor contracts/change notices, audit assistance, incident handling, deletion/return workflow, retention schedule, and any international transfer mechanisms are operationally supported. The page does not claim unsigned transfer instruments are in effect.
6. **Privacy facts:** Validate the complete application data map, vendors, cookies, analytics, advertising practices, geographic availability, privacy-rights workflow, and treatment of any financing or regulated data. The legal page is scoped carefully but cannot substitute for that inventory.
7. **Messaging:** Ensure retailer programs have their own correct sender identity, consent wording and records, STOP/HELP behavior, opt-out handling, frequency disclosure, and applicable carrier registration. Website publication alone is not messaging-program approval.
8. **Acceptance/versioning:** The website must link terms/privacy at signup, and the backend should record the accepted legal version or agreement as appropriate. This UI task does not backfill or create assent records for existing customers.

These are follow-through items, not a new permission gate imposed by this implementation.
