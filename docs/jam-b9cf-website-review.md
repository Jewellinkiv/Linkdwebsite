# Linkd website review — December 1, 2026

Source: https://jam.dev/c/b9cfa7fe-d84f-4d6e-bde2-70bf1f751af8
Recording: 4:35, full transcript and frames reviewed. No console errors, failed-network entries, or user-event diagnostics were attached to this native recording.

| ID | Time | Requested change | Implementation / validation |
| --- | --- | --- | --- |
| T1 | 0:06 | Blue Log in button at the far right; beta beside it | Shared header; desktop and 390px browser check. Existing production POS destination retained. |
| T2 | 0:21 | Retain beta price for lifetime of use | Homepage, pricing, signup, FAQ and terms explain $249 per location for continuous eligible subscriptions. Existing backend account-rate selection already retains the original price. No subscription mutation. |
| T3 | 0:43 | Bring the tour up to the actual POS | Current connected customer panel, profile KPIs, quick actions, Hold / Resume label, and Complete → Checkout → payment → Complete Sale. Sale, repair deposit, and custom deposit completed in the local browser. Grounded in current PosCustomerPanel.vue and PosTenderModal.vue plus supplied screenshots. |
| T4 | 0:53 | Murphy demo placeholders | Murphy Jones / Murphy Jewelers / murphy@murphyjewelers.com in both gates. Placeholders only; never submitted automatically. |
| T5 | 1:08 | Send demo inquiries to support@jewellink.com | Existing direct and suite demo endpoints use Postmark and the requested recipient. Suite integration test verifies routing, session, and product launches. Production acceptance and delivery evidence must be reported separately. |
| T6 | 1:22 | Remove RapNet Planning label | Removed subordinate label. |
| T7 | 1:53–2:54 | Linkd legal center, service of JewelLink LLC | Eleven anchored documents, shared footer, privacy/demo links, and terms/privacy beside signup consent. See legal-review-b9cf.md for sources and operational/legal follow-through. |
| T8 | 3:08 | Change four POS highlights | Point of sale; Financing and customer balances; Repairs and services; Secure inventory. |
| T9 | 3:33 | Show regular price after beta | $499/month/location for new subscriptions after beta, alongside retained $249 pricing. $499 interpretation confirmed against existing website and backend configuration. |
| T10 | 3:51 | Model JewelHire area on its own website | Official recruiting-pipeline.jpg, Manrope and italic Newsreader, pale blue/teal background, laptop frame, and source hero treatment. Desktop/mobile checks. |
| T11 | 4:11 | USA development badge | Requested wording beneath JewelHire image: 100% developed and engineered in the USA by JewelLink LLC. |

The Linkd Intelligence addition at 1:26 was withdrawn at 1:36 and was not added.

## Validation

- Cloudflare Pages build includes bundled `_worker.js` and `/legal` route.
- 31 server-render/API tests and 30 trial/gateway tests passed.
- Changed TypeScript/TSX files passed ESLint; whitespace checks passed.
- Browser checked sale receipt, customer KPIs, repair creation and ready status, custom-job creation and approval, header actions, legal anchors, and mobile overflow/image loading.
- Local demo test used clearly labeled synthetic QA details. Local Postmark variables are absent, so it does not establish production email delivery.
- Demo interactions simulate payments and service work; no live store sale or card charge was created.

## Boundaries

Published legal copy is not counsel certification, an executed DPA, a full application subprocessor audit, or retroactive customer assent. Signup links now expose the published terms/privacy; legal-version persistence is a separate backend follow-through. Existing billing-company choice remains unchanged.
