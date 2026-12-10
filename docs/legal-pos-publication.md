# Linkd POS and CFO legal publication — December 10, 2026

Production legal center: https://legal.linkd.com/

The existing Linkd legal center already identified the service as JewelLink LLC. This publication retains that entity, established support contact, Arkansas venue, subscription terms, privacy/DPA commitments, and the affected-service twelve-month liability-cap structure. The new POS Responsibilities are expressly incorporated into the Master Terms.

## Published protections

- Retailer verification covers entered, imported, integrated, calculated, and AI-assisted numbers, including sales, inventory costs, deposits, payment settlement, tax, and accounting.
- Retailers must determine tax treatment, configure and verify calculations, retain evidence, file, and remit taxes; an integration status is not evidence of a completed filing or payment.
- Accounting obligations cover mappings, opening balances, journal entries, COGS, reporting periods, statements, and reconciliation to independent records.
- A first-party release and hold-harmless clause allocates losses attributable to the retailer's specified failures. Third-party defense and indemnity are separately addressed, with defense/settlement procedure and lawful exclusions.
- Conspicuous warranty exclusions, consequential-damage exclusions, and an aggregate twelve-month affected-service fee cap supplement those duties. No clause purports to excuse gross negligence, fraud, willful misconduct, or non-waivable liability.

## Source and legal context

- [JewelLink Master Terms](https://legal.jewellink.com/#terms): owner's requested reference for verification duties, indemnity, disclaimers, and liability structure. Adapted to POS obligations; the JewelLink CRM company identity and unrelated operational claims were not substituted into Linkd.
- [IRS recordkeeping guidance](https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping) and [Arkansas Rule 26 CAR § 30-1211](https://codeofarrules.arkansas.gov/Rules/Rule?chapterID=33&levelType=section&partID=971&sectionID=63073&subChapterID=241&subPartID=9370&titleID=26): support the distinction between software use and the business's underlying recordkeeping obligations. The site does not prescribe a universal retention period or tax treatment.
- [Bryan v. City of Cotter, 2009 Ark. 457](https://law.justia.com/cases/arkansas/supreme-court/2009/39415.html): Arkansas's treatment of exculpatory wording informed the explicit description of allocated risks and limits. This is not a conclusion that these clauses will be enforced in every jurisdiction or factual setting.

This publication is implemented contractual copy, not an attorney opinion or evidence of customer assent. Existing signed terms and legally required notice/acceptance processes remain controlling. Website signup now links both Master Terms and POS Responsibilities. This change does not deploy a POS login acceptance gate, create or backfill customer assent records, or amend existing contracts retroactively. Counsel should assess the language and applicable acceptance process before relying on the protections in a dispute.

## Shared source and deployment

`app/legal/content.ts`, `app/legal/pos-responsibilities.ts`, and `app/legal/cfo-responsibilities.ts` supply both the existing `/legal` route and the standalone static legal site. `scripts/build-legal.mjs` renders the documents, checks cross-document anchors, escapes plain text, and makes main-site links absolute. Standalone delivery uses no application JavaScript, advertising scripts, or form submission.

Cloudflare Pages project: `linkd-legal`, account `47dc3695e3d0a3571e085c842cb64156`, production branch `main`. Custom domain `legal.linkd.com` uses a DNS-only CNAME to `linkd-legal.pages.dev`; Pages supplies HTTPS. Existing website and POS records are independent.

When shared legal wording changes, publish both surfaces:

```sh
npm ci
npm run build:legal
node --test tests/legal-site.test.mjs
npm run build:pages
node --test tests/rendered-html.test.mjs
npm run test:trial
npm run deploy:legal -- --commit-hash "$(git rev-parse HEAD)"
npm run deploy:pages -- --commit-hash "$(git rev-parse HEAD)"
```

Keep prior wording in Git history. The prior published source is available at commit `2a27afd` and the new publication carries the December 10, 2026 version date. Roll back the appropriate Pages deployment for hosting problems, and coordinate any legal-version correction with the applicable notice and acceptance requirements.

## CFO expansion — revision 2

The CFO addendum covers separately accessed and bundled financial intelligence. It distinguishes software from a professional or fiduciary engagement and assigns customer review of source coverage, reporting basis, financial reconciliation, forecasts, liquidity assumptions, accounting outputs, AI/OCR, provider data, authorized actions, alerts, and report sharing. Its release and hold-harmless provision identifies customer-controlled causes and concrete financial losses, with third-party claims governed by the Master Terms' indemnity procedure. The master warranty exclusions and aggregate cap now expressly cover CFO; bundled fees count once. Privacy and DPA descriptions include financial records and planning inputs. Applicable mandatory consumer rights and express contractual obligations remain intact.

Implementation was checked against the CFO repository at `feedd2b`, including its distinct owner and retail workspaces, accounting snapshots, cash-flow planning, source integrations, and report delivery. This wording does not represent that every integration or action is available to every customer. The [SEC/NASAA/FINRA AI investor alert](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-alerts/artificial-intelligence-fraud) also supports independent review of AI-generated financial information; it does not determine the legal status of this product.

The signup acknowledgment links the CFO addendum alongside the POS terms. A separate CFO application change adds terms and privacy links to the owner login and retailer sidebar. Those links provide notice and access; they do not themselves collect assent, backfill acceptance records, or amend existing customer contracts. Counsel should assess enforceability and the appropriate notice and acceptance process. The prior POS-only publication remains at `8bfe393`.
