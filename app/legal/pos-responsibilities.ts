import type { LegalDocument } from "./content";

export const posResponsibilities: LegalDocument = {
  id: "pos-responsibilities",
  label: "POS responsibilities",
  title: "POS Accuracy, Tax, and Accounting Responsibilities",
  description: "Retailer verification duties and the allocation of risk for point-of-sale records, financial reporting, taxes, accounting, and connected systems. These responsibilities form part of the Linkd Master Terms.",
  sections: [
    {
      title: "1. Verify your numbers before relying on them",
      id: "verify-your-numbers",
      emphasis: true,
      paragraphs: [
        "RETAILER IS RESPONSIBLE FOR INDEPENDENTLY VERIFYING THE ACCURACY, COMPLETENESS, AND APPROPRIATENESS OF ITS TRANSACTIONS, BALANCES, TAXES, ACCOUNTING ENTRIES, AND REPORTS BEFORE RELYING ON THEM, FILING THEM, OR PROVIDING THEM TO OTHERS. This duty applies to information entered by your users, imported from another system, received through an integration, calculated by Linkd, or suggested by automation or AI.",
        "You must establish appropriate approval controls and reconcile results against receipts, invoices, physical counts, processor settlement statements, bank records, your general ledger, and other relevant source documents. Review results before closing a period, filing or amending a return, posting or approving accounting entries, paying commissions or vendors, issuing financial statements, or making decisions for customers, lenders, insurers, or other third parties. Perform ongoing review after configuration changes, updates, imports, corrections, and integration changes; an initial review does not replace later reconciliation.",
      ],
    },
    {
      title: "2. Sales, tenders, balances, and inventory",
      items: [
        "Validate quantities, prices, discounts, tax-inclusive or tax-exclusive settings, rounding, refunds, returns, voids, exchanges, trade-ins, deposits, layaways, special orders, repairs, gift cards, store credits, house accounts, and accounts receivable and payable.",
        "Review payment authorizations, captures, settlement batches, fees, chargebacks, reversals, cash drawers, and bank deposits separately. A sale, a receipt, a payment authorization, a settlement, and cash received are different events; a POS status is not proof that funds settled or reached your bank.",
        "Verify inventory ownership, quantities, transfers, consignment and memo goods, cost methods, landed costs, cost of goods sold, margins, and valuation against appropriate records and physical counts. Estimates, missing costs, and incomplete records must be investigated before they are used as actual financial results.",
        "Check the selected store, reporting period, business date, time zone, filters, transaction status, cash or accrual basis, and treatment of returns and deposits. A blank, zero, balanced total, completed job, or successful status does not establish that underlying information is complete or correct.",
      ],
    },
    {
      title: "3. Taxes, registrations, returns, and remittance",
      id: "retailer-tax-responsibility",
      paragraphs: [
        "You are responsible for determining and maintaining your tax registrations, nexus, jurisdictions, sourcing rules, rates, taxability, exemptions and supporting certificates, filing obligations, and due dates. This includes the treatment of merchandise, repairs, labor, shipping, discounts, trade-ins, deposits, layaways, gift cards, returns, and other taxable or exempt transactions in each applicable jurisdiction.",
        "You must verify tax settings and calculation results, collect the correct amounts, prepare and review returns, and timely file and remit all taxes for which you are responsible. You remain responsible for tax assessments, underpayments, overcollections, refunds, penalties, and interest attributable to your obligations or failure to perform them, subject to mandatory law and the allocation of liability in the Master Terms. Enabling a tax integration or relying on a suggested rate does not transfer your statutory duties to Linkd.",
        "Unless a separate signed agreement expressly provides a specific filing or remittance service, Linkd does not undertake to determine your tax liability, monitor every tax-law change, file your returns, remit your taxes, or represent you before a taxing authority. A connection to a tax provider does not establish that a filing, payment, or registration occurred. Verify completion directly with the relevant provider and authority and obtain qualified tax advice for your circumstances.",
      ],
    },
    {
      title: "4. Accounting, reconciliation, and professional review",
      id: "retailer-accounting-responsibility",
      paragraphs: [
        "You and your accounting professionals are responsible for your books and financial statements, chart of accounts, accounting methods and policies, opening balances, journal entries, account and tax mappings, inventory valuation, cost of goods sold, revenue recognition, liabilities, period cutoffs, bank reconciliations, and required approvals. Review payroll or commission information, where available, before authorizing payment or reporting it.",
        "Review and reconcile every accounting export, sync, or posting, including duplicate or missing entries, sign conventions, dates, classifications, currency, customer and vendor balances, and clearing accounts. A successful connection to QuickBooks, Sage, or another accounting service, a balanced journal entry, or a completed synchronization does not mean your accounts are accurate, reconciled, compliant, or approved by an accountant.",
        "Reports, dashboards, forecasts, analytics, and AI assistance are tools for your review. They are not an audit, review engagement, certification, guarantee of financial results, or substitute for a qualified accountant, bookkeeper, tax professional, or other adviser. Support, onboarding assistance, templates, examples, and suggested configurations do not create a professional advisory relationship or transfer your approval duties unless expressly agreed in a separate signed engagement.",
      ],
    },
    {
      title: "5. Migration, integrations, and go-live review",
      paragraphs: [
        "You must provide lawful, accurate source information and review field mappings, historical data, opening balances, outstanding liabilities, stock, customer and vendor records, tax configuration, and representative transactions before using a migration or configuration in live operations. Preserve source records so results can be reconciled and corrected. Resolve material discrepancies before relying on the affected data.",
        "Third-party data and services may be delayed, unavailable, incomplete, duplicated, or changed. Monitor enabled connections, failures, permissions, and exceptions. Linkd's assistance with import, setup, troubleshooting, or correction does not certify your source records or waive your review duties. Linkd remains responsible for its express contractual commitments, subject to the Master Terms.",
      ],
    },
    {
      title: "6. Records, discrepancies, and business continuity",
      paragraphs: [
        "Retain transaction-level records, tax evidence, invoices, accounting support, approvals, and exports for the periods and in the formats required for your business. Maintain appropriate independent records and continuity procedures using the available export tools. Do not assume that a dashboard, demo environment, temporary file, or subscription provides a permanent archive or a particular backup or recovery guarantee.",
        "Promptly report suspected discrepancies with enough non-sensitive detail to investigate, preserve supporting records, and take reasonable steps to avoid additional loss. Do not continue relying on figures you know or reasonably suspect are incorrect. A support ticket does not extend filing, payment, refund, or recordkeeping deadlines. These duties do not eliminate an express Linkd obligation or a non-waivable legal right.",
      ],
    },
    {
      title: "7. Retailer release and hold harmless",
      id: "retailer-hold-harmless",
      emphasis: true,
      paragraphs: [
        "TO THE MAXIMUM EXTENT PERMITTED BY LAW, RETAILER ASSUMES THE RISKS ALLOCATED TO IT IN THIS ADDENDUM AND RELEASES AND HOLDS THE LINKD PARTIES HARMLESS FROM RETAILER'S OWN CLAIMS, LOSSES, LIABILITIES, AND REASONABLE CORRECTION COSTS TO THE EXTENT CAUSED BY RETAILER'S FAILURE TO VERIFY, RECONCILE, CORRECT, OR APPROVE ITS NUMBERS; inaccurate or incomplete information supplied by Retailer or its sources; Retailer's unauthorized or incorrect configurations, instructions, mappings, or overrides; Retailer's failure to collect, file, pay, or remit taxes correctly and on time; or Retailer's failure to maintain required records or obtain appropriate professional advice.",
        "The specifically allocated risks include incorrect sales or inventory totals, pricing or discount errors, misclassified or duplicate accounting entries, understated or overstated income or tax, payment or settlement discrepancies, commission errors, inaccurate customer balances, and reliance on unverified reports. The release applies only to the extent a loss is attributable to Retailer's responsibilities or failures described above; it is not a release of every error merely because it appears in the software.",
        "This release and hold-harmless provision does not apply to the extent a loss is caused by a Linkd Party's breach of an express contractual duty, gross negligence, fraud, or willful misconduct, and does not waive any right or liability that cannot lawfully be waived. Any remaining claim against a Linkd Party is subject to the Master Terms' applicable liability limits. Nothing here releases a retailer from tax obligations owed to a government or binds a person who is not a party to the agreement.",
      ],
    },
    {
      title: "8. Third-party claims and survival",
      paragraphs: [
        "For third-party claims, including claims by customers, employees, vendors, payment providers, or government authorities arising from Retailer's failure to fulfill these responsibilities, Retailer will defend, indemnify, and hold harmless the Linkd Parties as set out in the Master Terms, including the stated exclusions and defense procedure. Indemnification of fines, penalties, or interest applies only where lawful. The release, hold-harmless, indemnity, and applicable liability limitations survive expiration or termination for events occurring during the agreement.",
      ],
      links: [{ label: "Master Terms: indemnity and limits of liability", href: "#indemnity-and-liability" }],
    },
  ],
};
