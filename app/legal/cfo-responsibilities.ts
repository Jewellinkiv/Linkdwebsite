import type { LegalDocument } from "./content";

export const cfoResponsibilities: LegalDocument = {
  id: "cfo-responsibilities",
  label: "CFO responsibilities",
  title: "Linkd CFO and Financial Intelligence Terms",
  description: "Verification, planning, decision-making, and risk allocation for Linkd CFO, including financial dashboards, accounting snapshots, cash-flow tools, budgets, forecasts, insights, and enabled financial integrations. These terms supplement and form part of the Linkd Master Terms.",
  sections: [
    {
      title: "1. Financial software, not a professional engagement",
      id: "cfo-not-professional-advice",
      emphasis: true,
      paragraphs: [
        "LINKD CFO IS SOFTWARE FOR FINANCIAL INFORMATION, ANALYSIS, AND PLANNING. THE NAME CFO DOES NOT APPOINT LINKD AS YOUR CHIEF FINANCIAL OFFICER, ACCOUNTANT, AUDITOR, BOOKKEEPER, TAX PREPARER, INVESTMENT ADVISER, BROKER, LENDER, TRUSTEE, OR FIDUCIARY. Use of the service alone does not create a professional advisory, management, agency, or fiduciary relationship. A separate signed engagement must expressly identify any professional service undertaken; mandatory duties imposed by law remain unaffected.",
        "Financial summaries, scores, recommendations, AI responses, support explanations, and planning tools are not an audit, review, compilation, assurance opinion, appraisal, securities recommendation, or legal, tax, investment, lending, or professional accounting advice. You retain management responsibility and must consult appropriately qualified professionals for decisions requiring their expertise. These terms apply to CFO features enabled for your account, whether accessed separately, from Linkd POS, or as part of a bundle; they do not promise that a particular connection or feature is included.",
      ],
    },
    {
      title: "2. Verify financial information and reporting scope",
      id: "cfo-financial-verification",
      emphasis: true,
      paragraphs: [
        "YOU ARE RESPONSIBLE FOR INDEPENDENTLY VERIFYING AND RECONCILING CFO INFORMATION BEFORE RELYING ON IT OR DISTRIBUTING IT. Verify the entity and company file, accounts, stores, classes, departments, date range, time zone, currency, cash or accrual basis, mappings, exclusions, opening balances, and source coverage. Confirm that your permissions and selected filters include everything needed for the intended use. A report limited to authorized or selected records is not necessarily a complete company financial statement.",
        "Reconcile to the relevant bank and processor statements, accounting ledger, tax records, invoices, inventory records, and other independent source evidence. POS revenue, accounting revenue, customer receipts, processor payouts, bank deposits, inventory purchases, inventory balances, and cost of goods sold are different measures and must not be treated as interchangeable or added together when they overlap. Your accountant remains responsible for determining the appropriate accounting treatment.",
        "A successful refresh, recent observation timestamp, reconciled label, balanced report, or selection of a reviewed snapshot is not independent certification by Linkd of accuracy, completeness, statutory compliance, or full-period coverage. A missing, unavailable, stale, or zero value is not proof that a balance, cost, liability, transaction, or risk does not exist. Investigate discrepancies and omitted information before use; the absence of a warning does not replace your review.",
      ],
    },
    {
      title: "3. Forecasts, cash plans, budgets, and scenarios",
      id: "cfo-forecast-limitations",
      paragraphs: [
        "Forecasts, projected balances, cash runway, budgets, targets, variance analyses, purchasing capacity, inventory recommendations, and scenario results are estimates based on available information, assumptions, methods, and dates. They are not promises of future receipts, available funds, credit capacity, profitability, savings, tax results, investment returns, or ability to meet obligations. Actual results may differ materially, and historical results or trends do not guarantee future outcomes.",
        "You must validate and update assumptions such as opening cash, collection timing, refunds, payroll, debt service, taxes, capital spending, seasonality, pricing, growth, churn, vendor terms, and outstanding commitments. Review omitted, undated, contingent, disputed, or recurring obligations and test reasonable adverse scenarios. A forecast starting balance does not automatically become a current reconciled bank balance; a saved plan is not a payment authorization or a completed transaction.",
        "You remain responsible for liquidity, cash reserves, purchasing, borrowing, repayments, investments, owner distributions, hiring, compensation, and other decisions. Do not use a favorable projection as the sole basis for spending, taking on debt, declaring solvency, meeting a covenant, or representing that funds will be available. No software score or recommendation guarantees financing, creditworthiness, valuation, compliance, or a business outcome.",
      ],
    },
    {
      title: "4. Accounting, taxes, and financial statements",
      paragraphs: [
        "The POS Accuracy, Tax, and Accounting Responsibilities also apply to CFO information and workflows. You are responsible for books, source records, accounting methods, classifications, journal entries, period closing, tax calculations and returns, filing and payment deadlines, and review by your advisers. CFO does not replace your accounting records or the evidence required to substantiate a filing.",
        "A connection intended to post transactions does not establish complete financial reporting; a reporting connection does not establish that transactions were posted. An exported or uploaded report remains a dated snapshot. Verify that it came from the correct live company file or account, and distinguish test, sandbox, example, estimated, and actual information. You must review the receiving system and reconcile any authorized import, export, posting, or correction.",
      ],
      links: [{ label: "POS accuracy, tax, and accounting responsibilities", href: "#pos-responsibilities" }],
    },
    {
      title: "5. Connected providers, source delays, and availability",
      paragraphs: [
        "Banks, payment processors, accounting systems, aggregation services, and other sources control their own availability, data, authorizations, and reporting definitions. Connections may be incomplete, delayed, interrupted, rate-limited, or revoked, and pending transactions may change, disappear, or duplicate posted activity. Provider outages, revised statements, changed APIs, and source corrections can affect current and historical results. Linkd does not guarantee a connection's continuous availability or a source's accuracy, except for an express commitment in your agreement.",
        "You must maintain authorized access, review source and snapshot dates, investigate sync failures, and reconcile duplicates, transfers, refunds, and category assignments. Verify balances and time-sensitive obligations directly with the institution or system responsible. Unless an executed service-level agreement says otherwise, no particular refresh interval, delivery time, recovery time, or continuous monitoring commitment is guaranteed.",
      ],
    },
    {
      title: "6. AI, document extraction, and recommendations",
      id: "cfo-ai-review",
      paragraphs: [
        "Where enabled, AI, OCR, document extraction, matching, categorization, anomaly detection, summaries, and recommendations can misread documents, omit context, misclassify entries, repeat incorrect source information, or generate unsupported conclusions. Review the underlying records, calculations, assumptions, and affected period. A confident answer, cited document, suggested match, or absence of an alert is not proof of correctness or that fraud, error, or a compliance problem has been detected or ruled out.",
        "You must approve consequential decisions and satisfy any required human review. Do not treat an associate score, customer risk indicator, anomaly, or recommendation as proof of theft, misconduct, creditworthiness, or suitability. Do not use these outputs as the sole basis for employment, credit, insurance, investment, or other legally significant decisions. The AI Features Addendum and applicable law continue to apply.",
      ],
      links: [{ label: "AI Features Addendum", href: "#ai-features" }],
    },
    {
      title: "7. Authorized actions, alerts, and report delivery",
      id: "cfo-actions-and-delivery",
      paragraphs: [
        "Access to information, a recommendation, a reminder, a cash plan, or an integration connection does not itself authorize or execute a transfer, trade, payment, tax filing, journal entry, or other transaction. If an action-capable feature is expressly enabled, you must authorize its scope, validate its inputs and recipients, review applicable confirmations and limits, and verify the result in the responsible system. Scheduled actions remain your responsibility to review and revoke when no longer appropriate. This provision does not claim that any particular action-capable feature is currently offered.",
        "Alerts, emails, scheduled reports, and notifications can be delayed, blocked, incomplete, or undelivered. They supplement your controls and do not replace deadline tracking, daily reconciliation, fraud monitoring, professional review, or business-continuity procedures. A missing alert is not evidence that an obligation was satisfied or that no problem exists. Check current source information when timing or accuracy matters.",
      ],
    },
    {
      title: "8. Shared reports, confidential information, and third-party reliance",
      id: "cfo-report-sharing",
      paragraphs: [
        "You control authorized users, recipients, account connections, report exports, and any sharing you initiate. Verify identity, authority, scope, and destination before disclosing business, employee, customer, bank, or financial information. Protect downloaded files and report links, remove access when appropriate, and preserve dates, scope, assumptions, limitations, and material qualifications when presenting results.",
        "Do not describe a CFO report as audited, independently verified, certified, endorsed by Linkd for a particular transaction, or suitable for lender, investor, regulator, insurer, or buyer reliance unless a separate signed agreement expressly provides that assurance. You remain responsible for information and representations you give others. Linkd does not undertake a duty to a third-party recipient merely because you share a report, and no recipient becomes a third-party beneficiary of these terms except a Linkd Party expressly protected by them or as mandatory law requires.",
      ],
    },
    {
      title: "9. CFO release, hold harmless, and indemnity",
      id: "cfo-hold-harmless",
      emphasis: true,
      paragraphs: [
        "TO THE MAXIMUM EXTENT PERMITTED BY LAW, YOU RELEASE AND HOLD THE LINKD PARTIES HARMLESS FROM YOUR OWN CLAIMS, LOSSES, LIABILITIES, AND REASONABLE CORRECTION COSTS TO THE EXTENT CAUSED BY YOUR FAILURE TO VERIFY OR RECONCILE FINANCIAL INFORMATION; YOUR INCORRECT OR OUTDATED ASSUMPTIONS, CONFIGURATIONS, MAPPINGS, OR INSTRUCTIONS; YOUR RELIANCE ON INFORMATION YOU KNEW OR REASONABLY SHOULD HAVE KNOWN WAS INCOMPLETE OR UNVERIFIED; YOUR UNAUTHORIZED ACTIONS OR DISCLOSURES; OR YOUR FAILURE TO PERFORM THE REVIEW, RECORDKEEPING, TAX, ACCOUNTING, AND DECISION-MAKING DUTIES DESCRIBED HERE.",
        "These allocated risks include cash shortfalls, overdraft or late-payment charges, purchasing or borrowing decisions based on unverified projections, omitted liabilities, inaccurate financial statements, incorrect tax or commission figures, duplicate or missed entries, and misleading disclosures of reports. Third-party claims arising from your failure to perform these responsibilities are subject to the defense, indemnity, and hold-harmless obligations and defense procedure in the Master Terms. Fines, penalties, and interest are included only where lawfully indemnifiable.",
        "This release and indemnity do not apply to the extent a loss is caused by a Linkd Party's breach of an express contractual duty, gross negligence, fraud, or willful misconduct, or to a right or liability that cannot lawfully be waived or shifted. Remaining claims are subject to the Master Terms' applicable warranty disclaimers, damages exclusions, and aggregate liability cap. These provisions survive termination for events occurring during the agreement. They do not bind nonparties, discharge taxes or debts you owe, or create immunity from mandatory law.",
      ],
      links: [{ label: "Master Terms: indemnity and limits of liability", href: "#indemnity-and-liability" }],
    },
    {
      title: "10. Reporting errors, preservation, and controlling agreements",
      paragraphs: [
        "Notify support promptly of suspected errors, preserve relevant source documents and exports, and take reasonable steps to prevent avoidable additional loss. Stop relying on affected information until you have verified or corrected it. Maintain required records and alternative procedures for critical financial tasks; a support request does not extend a tax, payment, filing, or contractual deadline.",
        "The Master Terms govern this addendum, including their signed-agreement priority, DPA priority, notice and acceptance requirements, dispute terms, and mandatory-law exceptions. No disclaimer here reduces an express data-protection or security commitment, authorizes inaccurate reporting, or changes an existing customer agreement merely because this page is published.",
      ],
    },
  ],
};
