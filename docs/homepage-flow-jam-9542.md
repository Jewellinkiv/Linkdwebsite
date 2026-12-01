# Homepage flow consolidation

Feedback: https://jam.dev/c/9542f36c-eec8-468c-bd51-ec083d894d80

## Coverage

| Ask | Recording | Result |
| --- | --- | --- |
| T1 | 0:19–0:41: small integration banner beneath the video, including BIG | One compact, keyboard-scrollable brand strip directly after the film. Buyers Intelligence Group uses a text acronym and its full name. |
| T2 | 0:46–0:54: reduce the walkthrough area | Tighter product/service spacing and shorter repair headings/copy. Device frames and fixed preview height retained. |
| T3 | 0:54–1:05: combine experience, beta, and pricing | One pricing section after services, containing the experience invitation and existing location calculator/trial card. |
| T4 | 1:05–1:11: remove the best-practices console | Duplicate four-item console removed. |
| T5 | 1:16–1:31: remove ecosystem introduction, retain partner features | CountRetail, JewelLink, and JewelHire articles retained, without the preceding introduction or trailing redundant CTA. |
| T6 | 1:34–1:48: remove migration and specialty blocks | Both homepage sections removed. Header now links to integrations, footer to FAQs. Legacy migration fragment lands on the migration FAQ. |
| T7 | 1:48–1:55: move quick answers into an FAQ area | Six native details disclosures, collapsed initially. Visible answers and FAQ structured data use the same array. |
| T8 | 1:55: Book demo at the bottom | Existing essentials form is the last section before the footer. |

8 asks: 8 implemented, 0 deferred, 0 unanswered. No console, network, or user-event diagnostics were attached to the native recording.

## Verification

- Cloudflare Pages production build succeeds; existing 30 rendered-page checks and 30 trial/checkout checks pass.
- Changed TypeScript components pass ESLint; git diff whitespace check passes.
- Browser reviewed at 430 px mobile and 1440 px desktop; narrow 320 px has no document overflow.
- At 430 px, total page height reduced from 16,848 px to 11,213 px (33.4%). Repair section reduced from 1,071 px to 800 px; the device preview remains 301 px high.
- Integration banner contains all 14 brands once, below the film and above CRM. Desktop shows two rows; mobile supports horizontal scrolling inside the banner.
- Location calculator: two locations produces $498/month and `/start?locations=2`.
- FAQ expands and collapses; no broken images observed; demo form remains last.
- Trial consent, billing, backend provisioning, and payment behavior unchanged. No real form submission, account creation, email, or charge used in verification.

Release identifiers and live screenshots are recorded separately in the task's release evidence.
