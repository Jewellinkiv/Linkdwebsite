# Mobile homepage review — November 28, 2026

Source: https://jam.dev/c/5803a47f-a085-4438-8936-0b6cf0d66458

The narrated iPhone recording contains ten requests. Its console, network, and user-event lists were empty. Jam frame extraction returned 404; frames were extracted from the recording download instead.

| Task | Time | Change | Files | Result |
| --- | --- | --- | --- | --- |
| T1 | 0:10 | Center the mobile beta offer and replace its large CTA with the clickable Linkd favicon | BetaOffer.tsx, mobile-review.css | Done |
| T2 | 0:23 | Replace the duplicate header signup CTA with mobile Log in | SiteChrome.tsx, mobile-review.css | Done |
| T3 | 0:47 | Put the product image after the mobile headline, followed by trial/system buttons | mobile-review.css | Done |
| T4 | 1:10 | Stop product tabs jumping to the page top | ProductSlider.tsx, mobile-review.css | Done |
| T5 | 1:21 | Remove “32 seconds” from the film heading | ProductFilm.tsx | Done |
| T6 | 1:25 | Remove the extra video toolbar; retain native controls | ProductFilm.tsx, ProductFilm.module.css | Done |
| T7 | 1:37 | Remove the trial/demo buttons below the film | ProductFilm.tsx, ProductFilm.module.css | Done |
| T8 | 2:08 | Replace integration text bubbles with icons/logos | IntegrationBrands.tsx, integration-brands assets, mobile-review.css | Done |
| T9 | 2:23 | Shorten the luxury jewelry retail section | mobile-review.css | Done |
| T10 | 2:39, 3:15 | Place pricing before migration and before Switch to Linkd in navigation | page.tsx, SiteChrome.tsx | Done |

10 requests: 10 done, 0 deferred, 0 unanswered. The positively reviewed CRM carousel retains its existing behavior.

## Verification

- Mobile layouts visually checked at 390×844 and 430×932; desktop checked at 1440×1000.
- No horizontal overflow at those widths. Only the active product panel is visible; inactive panels are inert.
- At 430px, cycling POS → CRM → Inventory → Repairs → POS held scrollY at 547.5 and the tab dock at 514.515625px throughout.
- Film plays muted in view and pauses outside it, with native controls. Extra toolbar, duration label, and lower CTA links are absent.
- All eleven brand image assets loaded; two additional integration types use original SVG icons. Brand sources are recorded in integration-brand-assets.json. TracTech uses a generic RFID symbol, not a recreated logo; RapNet retains its Planning label.
- Pricing precedes migration in DOM and navigation; mobile login routes to the existing account login page.
- Production build, 30 rendered-page checks, changed-component lint, and focused component TypeScript check passed.

Browser evidence verifies the website presentation, not a new billing or provisioning transaction. No signup or customer record was created during this review.
