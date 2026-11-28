# Mobile and signup review — November 28, 2026

Source: https://jam.dev/c/e108c340-fb8e-41e3-80de-e21ffb02ce30

The narrated iPhone recording was read through its end and matched to its overview and frames at 0:57, 1:44, 2:04, 2:28, 2:54, 3:56, and 4:20. Console errors, failed requests, and user events were empty.

| Task | Time | Request | Website implementation |
| --- | --- | --- | --- |
| T1 | 0:03 | Login directly to POS | Header and existing-store signup links open https://pos.linkd.com/. Trial billing-account recovery remains available. |
| T2 | 0:24 | Entire beta banner clickable | BetaOffer.tsx uses one accessible link around the full banner. |
| T3 | 0:53 | Product controls below photos, above CTA | mobile-review.css reserves shared grid rows for images, controls, and CTA. |
| T4 | 1:00 | Remove illustrative screen caption | Removed from ProductSlider.tsx. |
| T5 | 1:38 | Keep one connected CRM/workflow carousel | Removed the duplicate in CustomerJourney.tsx; unique web chat, opportunities, bridal, and timepiece scenes are retained in page.tsx. |
| T6 | 1:53 | Stop resizing and scrolling between devices | WorkflowCarousel uses a stable device stage and stacked captions. |
| T7 | 2:23 | Lower carousel controls beneath photos | WorkflowCarousel puts controls between previews and mobile captions. |
| T8 | 2:47 | Essentials-only Book a demo section | Removed release-copy/signals sidebar; centered existing form. |
| T9 | 3:53 | Stored new signups and support email | Existing signup persistence confirmed. Durable notification delivery is a separate Linkd backend release; its release evidence must be checked separately. |
| T10 | 4:15 | Go directly from signup to secure checkout | TrialForm + signupCheckout.ts perform signup then authenticated checkout with separate retry keys and explicit recurring consent. Account.tsx retains one recovery panel. |

The user clarified that checkout should keep the current billing company. No Stripe identity/account change is included.

## Website verification

- Visually checked 390px and 430px mobile layouts and 1440px desktop.
- All four hero tabs retain the same scroll and control positions; the controls sit between the image and CTA.
- Connected workflow previews (including portrait Bridal/Google reviews and landscape Timepieces/Reporting) retain a 301px stage at 430px and identical control coordinates while switching.
- No duplicate CRM gallery, illustrative screen caption, or demo sidebar remains. All ten connected workflow scenes remain accessible by labeled controls.
- Banner opens /start. Existing-store links open POS directly. Final signup step visibly presents recurring consent and Continue to secure checkout.
- Production build and 30 rendered-page checks pass. Thirty trial tests cover gateway rules, consent, signup/checkout ordering, existing-account protection, checkout failures, and redirect allowlisting.
- Changed-component lint and focused TypeScript check pass.

No production trial, subscription, charge, or test email was created during website QA. Mocked checkout success is not live card-processing proof.
