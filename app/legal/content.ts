import { posResponsibilities } from "./pos-responsibilities";
import { cfoResponsibilities } from "./cfo-responsibilities";

export type LegalSection = {
  id?: string;
  emphasis?: boolean;
  title: string;
  paragraphs?: string[];
  items?: string[];
  links?: { label: string; href: string }[];
};

export type LegalDocument = {
  id: string;
  label: string;
  title: string;
  description: string;
  sections: LegalSection[];
};

export const legalVersion = "December 17, 2026 (revision 3)";
export const legalOrigin = "https://legal.linkd.com";

export const legalDocuments: LegalDocument[] = [
  {
    id: "terms",
    label: "Master terms",
    title: "Linkd Master Terms of Service",
    description: "The agreement for using Linkd in your business, including subscriptions, retailer responsibilities, and service limits.",
    sections: [
      {
        title: "1. Our agreement",
        paragraphs: [
          "Linkd is a service of JewelLink LLC (we, us, or Linkd). These terms govern the Linkd software and services ordered by the customer accepting them (you, Customer, or Retailer), including jewelry point of sale, customer management, inventory, repairs, reporting, Linkd CFO financial intelligence and planning, and enabled integrations. A person accepting for a business represents that they can bind that business; an individual accepting for their own account is the Customer. References to Retailer apply to the Customer as relevant to its enabled service. Mandatory consumer rights, where applicable, are not waived.",
          "These terms apply when accepted through registration, checkout, or an order that incorporates them. Publication alone does not retroactively amend an existing agreement. An executed order or separately negotiated agreement controls a conflict concerning its subject matter. The Data Processing Addendum controls a conflict concerning personal data processed for you. Separate products, including JewelLink, CountRetail, and JewelHire, may require their own subscriptions and terms.",
          "The POS Accuracy, Tax, and Accounting Responsibilities and Linkd CFO and Financial Intelligence Terms below are incorporated into these Master Terms for the services they cover. They describe your duty to verify results, the allocation of customer-controlled risks, and the release, hold-harmless, and indemnity provisions applicable to those risks. Review them before accepting or relying on the services. An optional CFO module or separate workspace does not create a separate liability allowance or a professional advisory engagement.",
        ],
        links: [{ label: "POS accuracy, tax, accounting, and hold-harmless terms", href: "#pos-responsibilities" }, { label: "Linkd CFO and financial intelligence terms", href: "#cfo-responsibilities" }],
      },
      {
        title: "2. Accounts and permitted use",
        paragraphs: [
          "During your subscription, we grant you a limited, non-exclusive right to use the purchased services for your business, subject to these terms and applicable usage limits. You are responsible for accurate account information, authorized users, permissions, secure devices and credentials, and promptly removing access when personnel leave. Notify support promptly of suspected unauthorized access.",
          "You may not resell access, evade usage limits, compromise other customers, or use the services contrary to the Acceptable Use Policy. You retain responsibility for your store operations, employees, products, customer relationships, and legal obligations.",
        ],
      },
      {
        title: "3. Seven-day trial and automatic subscription",
        paragraphs: [
          "This section describes the standard Linkd POS subscription trial. A separate CFO or other product order may specify different eligibility, pricing, trial length, or renewal terms; using a connected module does not by itself authorize a new subscription charge.",
          "A payment card is required before trial access. When you expressly accept the recurring-payment terms at signup, your subscription starts automatically after the 7-day free trial unless you cancel before the trial ends. The checkout summary identifies the number of locations, monthly total, and trial end date. Charges recur monthly until cancellation.",
          "Cancel through Manage billing before the trial ends to avoid the first subscription charge. After the trial, cancellation stops future renewals; access normally continues through the paid period unless your order states otherwise. Contact support if you cannot access billing. Deleting an app or ceasing use does not cancel a subscription. Fees already incurred are non-refundable except as required by law or expressly agreed in writing.",
        ],
        links: [{ label: "Open your account to manage billing", href: "/login" }],
      },
      {
        title: "4. Beta rate, regular pricing, and other charges",
        paragraphs: [
          "The current Linkd beta subscription is $499 per month per location. The price, trial end date, and recurring charges shown at checkout apply to your enrollment. Beta pricing is not a lifetime price guarantee. Any future subscription price change will be disclosed before it affects a renewal, and you may cancel before that renewal.",
          "Demo and reminder requests do not reserve a subscription price or start a trial. A January demo requested alongside a trial does not postpone the trial or its billing date. Taxes, payment processing, messaging usage, optional products, and separately purchased services are additional where applicable and disclosed.",
          "You authorize the payment processor to collect the charges you approved and are responsible for maintaining a valid payment method. We may limit service for overdue undisputed charges after reasonable notice where practicable. A good-faith billing dispute does not excuse undisputed amounts. Any different written pricing commitment in your order controls.",
        ],
      },
      {
        title: "5. Your data and our software",
        paragraphs: [
          "You retain ownership of information, records, photos, and other content you provide or create through Linkd (Retailer Data). You grant us and our service providers permission to process that data to deliver, secure, support, and maintain the services, carry out your instructions, and meet legal obligations. This permission is limited by the Privacy Policy, DPA, and applicable law.",
          "You must have the necessary rights, permissions, notices, and consents for your data and connected systems. Review imported records, mappings, balances, transactions, and outputs for accuracy. Do not place full card numbers, security codes, identity documents, credit applications, or other highly sensitive data in ordinary notes, messages, or uploads. Use only a specifically supported, authorized workflow for regulated information.",
          "We and our licensors retain ownership of the software, documentation, designs, and related intellectual property. Feedback may be used to improve the services without creating an obligation to implement it. This does not transfer ownership of your confidential information or Retailer Data.",
        ],
      },
      {
        title: "6. Payments, financing, and integrations",
        paragraphs: [
          "Payment processors, lenders, banks, POS vendors, and other connected providers operate under their own agreements. Linkd does not itself extend consumer credit, approve financing, settle card transactions, or guarantee a provider's availability or decisions. You remain responsible for merchant obligations, refunds, chargebacks, tax treatment, customer disclosures, and any financing arranged through a third party.",
          "Only connect accounts and data sources you are authorized to use. Review permissions and the information shared before enabling an integration. Provider changes, rate limits, outages, or revoked access can interrupt a connection. Reconcile transactions and data against your source records before relying on them. Product images, reports, inventory estimates, and AI suggestions are not appraisals or guarantees of authenticity, value, security, or financial performance.",
        ],
      },
      {
        title: "7. Confidentiality and data protection",
        paragraphs: [
          "Each party will protect the other's non-public information using reasonable care, use it only for the agreement, and disclose it only to people or providers with a legitimate need and appropriate confidentiality obligations. This does not cover information already lawfully known, independently developed, lawfully received without restriction, or public without a breach.",
          "Disclosure required by law is permitted, with notice where legally allowed. Our processing of personal data for you is governed by the DPA. Your account administration, workforce practices, and consumer-facing notices remain your responsibility. Neither party's obligations excuse its own breach or override non-waivable law.",
        ],
      },
      {
        title: "8. Service changes, suspension, and termination",
        paragraphs: [
          "Features may evolve. We will use commercially reasonable efforts to avoid materially reducing core purchased functionality during an active paid term. Beta and preview features may be incomplete, change, or be withdrawn; they are supplied as available without a separate service-level commitment unless agreed in writing.",
          "Except for an express service-level commitment or non-waivable obligation, we do not guarantee continuous availability, a particular response or recovery time, or uninterrupted third-party integrations. We are not responsible for delay or failure to the extent caused by events beyond our reasonable control, such as widespread internet or utility failures, natural disasters, war, or government restrictions, provided we take reasonable steps to mitigate the effect and resume performance. This does not excuse our failure to use agreed safeguards, our own breach, gross negligence, fraud, or willful misconduct, or performance that mandatory law requires. You must maintain reasonable continuity procedures for critical store, financial, and filing tasks.",
          "We may suspend affected access where reasonably necessary to address unlawful use, a material breach, overdue charges, compromised credentials, or a security threat. We will provide notice and an opportunity to resolve the issue where practicable; urgent protective action may be immediate. Either party may terminate for an uncured material breach following reasonable written notice, or as an applicable order permits.",
          "Before termination, use available exports or request assistance to preserve required records. Data return, deletion, and legal retention are subject to the DPA. Custom migration, transformation, or archival work requires a separate agreement. Confidentiality, payment obligations already incurred, ownership, liability limits, and provisions intended to survive remain effective.",
        ],
      },
      {
        title: "9. Warranties and responsibility for decisions",
        id: "warranty-disclaimer",
        emphasis: true,
        paragraphs: [
          "TO THE MAXIMUM EXTENT PERMITTED BY LAW, EXCEPT FOR EXPRESS COMMITMENTS IN YOUR AGREEMENT, THE SERVICES ARE PROVIDED AS IS AND AS AVAILABLE. LINKD DISCLAIMS ALL OTHER WARRANTIES, EXPRESS, IMPLIED, OR STATUTORY, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT. We do not warrant that calculations, tax settings, accounting entries, reports, integrations, or AI outputs are complete, current, error-free, or suitable for a particular filing or business decision, or that the services will be uninterrupted or prevent every loss, fraud, or security incident.",
          "You must independently review, validate, reconcile, correct, and approve your numbers and outputs before relying on them. Linkd supplies software, not an audit, tax opinion, bookkeeping engagement, or legal, investment, lending, or professional accounting advice. A successful import, sync, posted entry, completed closeout, or support interaction is not certification that your books, tax returns, balances, or reports are correct. CFO forecasts, cash plans, budgets, scores, recommendations, and alerts do not guarantee results, liquidity, solvency, financing, compliance, or detection of fraud or error. The POS Responsibilities and CFO Terms explain these obligations in detail. No disclaimer overrides an express contractual duty or a right or liability that applicable law does not permit a party to exclude.",
        ],
      },
      {
        title: "10. Claims and limits of liability",
        id: "indemnity-and-liability",
        emphasis: true,
        paragraphs: [
          "To the maximum extent permitted by law, you will defend, indemnify, and hold harmless JewelLink LLC, its affiliates, and their officers, directors, employees, contractors, agents, and service providers (Linkd Parties) from third-party claims, demands, regulatory proceedings, losses, damages, liabilities, judgments, settlements, and reasonable costs and attorneys' fees to the extent arising from your unlawful or inaccurate Retailer Data; your stores, products, services, employees, or customer disputes; your tax, accounting, payment, recordkeeping, financial-planning, report-sharing, or verification obligations under the POS Responsibilities or CFO Terms; your unauthorized communications or connected systems; infringement of third-party rights; or your breach of these terms or applicable law. Fines, penalties, and interest are included only to the extent lawfully indemnifiable. This indemnity does not apply to the extent caused by a Linkd Party's breach of an express contractual duty, gross negligence, fraud, or willful misconduct, or to liability that cannot lawfully be shifted.",
          "We will give reasonably prompt notice of an indemnified claim; a delay reduces your obligation only to the extent it materially prejudices the defense. You will use qualified counsel reasonably acceptable to us and control the defense, with our reasonable cooperation at your expense. We may participate using our own counsel at our expense. You may not settle a claim without our prior written consent if it admits fault by a Linkd Party, requires a payment or other obligation from a Linkd Party, restricts its operations, or fails to provide it a complete release. These obligations survive termination.",
          "We will defend you against a third-party claim that the Linkd software, as supplied and used as authorized, infringes a United States patent, copyright, or trademark, and pay a final award or approved settlement. This does not cover your content, unauthorized modifications, third-party products, or combinations not supplied by us. We may obtain rights, modify or replace the affected service, or terminate the affected portion and refund prepaid unused fees.",
          "TO THE MAXIMUM EXTENT PERMITTED BY LAW, THE LINKD PARTIES WILL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, PUNITIVE, OR CONSEQUENTIAL DAMAGES; LOST PROFITS, REVENUE, BUSINESS, GOODWILL, OR ANTICIPATED SAVINGS; BUSINESS INTERRUPTION; OR LOSS OF DATA OR THE COST OF SUBSTITUTE SERVICES, arising from the services or these terms, even if advised of the possibility. Retailer remains responsible for taxes and other amounts it legally owes independent of any software error. Tax penalties, interest, correction costs, chargebacks, and accounting discrepancies attributable to your failure to fulfill the POS Responsibilities are allocated as stated in those responsibilities.",
          "The Linkd Parties' combined aggregate liability for all claims arising out of or relating to the services or this agreement will not exceed the fees you actually paid to Linkd for the affected services during the twelve months immediately before the event giving rise to the claim. Payment processing amounts, collected taxes, customer transaction proceeds, and fees paid to unrelated providers are not Linkd service fees. For a feature included in a bundled subscription without a separate fee, the affected service fees are the fees for that bundle, counted only once. This is a single aggregate cap across the affected Linkd services, including POS and CFO, not a separate cap for each claim, claimant, location, module, report, or legal theory. The same loss may not be recovered more than once. It applies to contract, tort (including ordinary negligence), statutory, and other claims to the extent permitted by law. Your payment and indemnity obligations are not limited by this cap. Nothing in these terms excludes or limits liability for gross negligence, fraud, willful misconduct, or liability that cannot lawfully be excluded or limited.",
        ],
        links: [{ label: "Retailer release and hold-harmless provision", href: "#retailer-hold-harmless" }, { label: "CFO release and hold-harmless provision", href: "#cfo-hold-harmless" }],
      },
      {
        title: "11. Disputes and general provisions",
        paragraphs: [
          "The parties will first try to resolve disputes through good-faith business discussions. Unless a signed agreement provides otherwise, Arkansas law governs without its conflict-of-laws rules, and disputes will be brought in state or federal courts located in or serving Pulaski County, Arkansas, subject to mandatory applicable law. These terms do not require arbitration or waive non-waivable rights.",
          "Neither party may assign this agreement without the other's consent, except in a merger, reorganization, or sale of substantially all relevant assets if the successor assumes the obligations. Failure to enforce a provision is not a waiver. If a provision is unenforceable, the remaining provisions remain effective. Material changes will be communicated with an effective date; any assent required by law or your agreement will be obtained. Contact us using the details below for legal notices.",
        ],
      },
      {
        id: "retailer-transfers",
        title: "Business data transfers and risk allocation",
        paragraphs: [
          "These provisions apply to business customers only. “Retailer” means the business ordering or using Linkd. The signer represents that they may bind that business for the covered accounts and locations. “Providers” means Jewelry Sales Academy LLC, JewelLink LLC and Linkd LLC. Naming a Provider for protection does not change the contracting party in the applicable order, make another Provider a guarantor or authorize an unrelated transfer.",
          "For Linkd, this includes sales, deposits, customer balances, inventory and tax records. Reconcile opening balances and mapped transactions before going live. The existing POS and CFO responsibilities and bundled fee rules remain in force.",
        ],
      },
      {
        title: "Rights in records and approved methods",
        paragraphs: [
          "As between Retailer and the Providers, Retailer owns the business data it supplies. Customers, employees, applicants and licensors keep their own rights. Retailer warrants it owns the data or has every right needed to share third-party material and authorize the processing described here.",
          "Retailer takes 100% responsibility for establishing ownership and securing all necessary permissions. Retailer independently chooses to obtain the data itself or through authorized agents. It warrants that it obtained the data lawfully, gave all required notices and obtained every required consent, license and approval from affected individuals, vendors and other rights holders.",
          "With each transfer, Retailer warrants that the data format and transfer method are approved. Retailer has obtained permission from each relevant vendor and rights holder to access, extract, copy, convert, export and transmit the data to each relevant Provider in the specific format and by the method used. This applies to reports, files, backups, database exports, middleware, APIs and automated feeds.",
          "Retailer complies with all applicable point-of-sale (POS), software, subscription, database, vendor and API agreements. Rights to business records do not grant rights to proprietary software, schemas, keys or tools. Never provide restricted materials, passwords or full payment card details through ordinary imports.",
          "Retailer confirms that no Provider has induced it to breach an agreement or evade access controls. Retailer will not request or permit circumvention. Technical access alone does not establish permission. Compatibility does not imply vendor affiliation, endorsement or certification.",
          "Retailer will document each source, authorized location, receiving service, format and delivery method. It must renew its authorization before materially changing that scope. An independent vendor’s required permission must be obtained separately.",
        ],
      },
      {
        title: "Confidentiality and processing",
        paragraphs: [
          "Retailer authorizes processing of transferred records on its documented instructions to populate its selected accounts and to deliver, secure and support its services. This authority permits only necessary disclosures to participating Providers and authorized processors. No transfer by itself permits sale or unrelated marketing. Other authorized processing remains subject to the applicable service terms, privacy commitments and data processing addendum.",
          "Each party will protect nonpublic business and personal information using reasonable safeguards and restrict access to authorized people who need it and are subject to confidentiality duties. Legally required disclosure is permitted, with prior notice when lawful. Processors must follow applicable security, confidentiality and incident notification duties.",
          "On termination or lawful request, the responsible Provider will return or delete personal records under the applicable data processing addendum and any agreed retention schedule. Where neither specifies timing, it will do so within a reasonable period. Legally required copies and isolated backups may be retained only as permitted, under continuing safeguards until the hold ends or the backup rotates out.",
        ],
      },
      {
        title: "Permission disputes and source errors",
        paragraphs: [
          "The Providers may reasonably rely on Retailer’s assurances without independently auditing each license, subject to law and known restrictions. Retailer must retain evidence, provide it on reasonable request and immediately stop affected transfers and notify the affected Provider through its support contact if authority changes or is disputed. A Provider may immediately pause access, imports or integrations on reasonable grounds without liability for a lawful pause, subject to express duties.",
          "Retailer maintains backups, checks imports against its records before use and resolves vendor fees, access issues and source errors directly with its vendors. Import assistance does not certify rights or accuracy.",
        ],
      },
      {
        title: "Release and defense of transfer claims",
        paragraphs: [
          "“Protected Parties” means the three Providers and their respective affiliates, owners, members, managers, directors, officers, employees, contractors, agents, service providers, successors and permitted assigns. Each may enforce these protections for its own benefit.",
          "Retailer releases and holds the Protected Parties harmless from its own claims to the extent caused by missing permissions, unauthorized formats or methods, unlawful transfers, vendor disputes, source outages, delays, errors, omissions or discrepancies in source records or exports.",
          "Retailer will defend, indemnify and hold harmless the Protected Parties against third-party claims alleging a lack of data rights or permissions, a prohibited transfer, a licensing violation or a breach of these promises by Retailer, its users or its agents. This covers cease-and-desist demands, subpoenas, investigations, regulatory proceedings and litigation, including reasonable response costs, defense expenses, attorneys’ fees, judgments, approved settlements and lawfully reimbursable penalties.",
          "The affected party will give prompt notice and reasonable cooperation at Retailer’s expense. Delay reduces duties only to the extent of material prejudice. Retailer controls the defense with reasonably acceptable counsel. No settlement may bind a Protected Party without its written consent. If Retailer fails to defend after notice, the party may defend itself and recover reasonable covered costs. These protections exclude losses to the extent caused by the protected party’s own negligence, breach, fraud or willful misconduct.",
        ],
      },
      {
        title: "Business liability limits and venue",
        paragraphs: [
          "To the extent permitted by law, the Protected Parties exclude indirect, special, incidental, punitive and consequential damages and lost profits. Their combined liability for the affected service is capped at fees Retailer paid for that service in the 12 months before the first event giving rise to the claim. No duplicate caps apply. This cap does not limit Retailer’s payment or indemnity duties. No exclusion or cap covers fraud, gross negligence, willful misconduct or nonwaivable liability.",
          "Arkansas law governs. State or federal courts in or serving Pulaski County, Arkansas have exclusive venue, subject to mandatory law and controlling signed terms. Ownership, authority warranties, confidentiality, release, indemnity, limits and dispute provisions survive termination for prior acts and transfers.",
          "These limits apply across legal theories, locations and claimants. Fees exclude taxes, funds processed for customers and amounts paid to third parties. An inseparable bundle counts once. The same loss cannot be recovered twice.",
        ],
      },
      {
        title: "Priority and future changes",
        paragraphs: [
          "Retailer accepts the current Linkd master terms, incorporated policies and addenda and all future updates as described here. Material changes require reasonable notice identifying the change and effective date. Continued use after notice and that date confirms acceptance unless separate consent is required by law or agreement. In that case the change takes effect only upon that consent. Publication alone does not retroactively change signed terms.",
          "Mandatory law governs first. The applicable data processing addendum controls personal data conflicts. A separately negotiated signed agreement controls its subject, followed by the signed Retailer Data Authorization for transfers, this business section for its subject, and the remaining service terms. Separately accepted pricing and billing terms continue to apply. Unrelated protections remain in force.",
        ],
      },
    ],
  },
  posResponsibilities,
  cfoResponsibilities,
  {
    id: "privacy",
    label: "Privacy policy",
    title: "Privacy Policy",
    description: "How information is handled when you visit Linkd, request a demo, open an account, or use the service.",
    sections: [
      {
        title: "1. Scope and roles",
        paragraphs: ["JewelLink LLC is responsible for information used for its own business purposes, such as website inquiries, account administration, billing, and security. When a retailer uses Linkd to manage its customers or staff, we process that retailer's information on its behalf under the DPA. The retailer's privacy notice governs its own collection and use; contact the retailer first about its records."],
      },
      {
        title: "2. Information and sources",
        items: [
          "Information you provide: name, business, work email, phone number, store details, account settings, support requests, and demo or signup information.",
          "Customer and financial records: customer contact details, preferences, wishlists, transaction and balance records, inventory, repair details and photos, appointments, staff activity, and communications supplied through enabled features; and, for enabled CFO workflows, account identifiers and metadata, financial transactions and balances, accounting reports, expenses, budgets, forecasts, assumptions, debt and cash-flow information, uploaded supporting documents, and authorized payroll or cost summaries.",
          "Connected services: identifiers, authorized records, connection metadata, and access tokens needed for integrations you choose. The permission screen and feature determine the scope.",
          "Technical information: IP address, device and browser information, logs, errors, session identifiers, and activity needed to operate and secure the website or service.",
          "Billing information: subscription status, location count, billing contacts, payment identifiers, and processor responses. Card details are collected through the payment processor's payment interface.",
        ],
      },
      {
        title: "3. Why information is used and disclosed",
        paragraphs: [
          "Information is used to deliver requested services, personalize authorized workflows, answer inquiries, provide support, administer billing, maintain security, investigate misuse, and meet legal obligations. Where a legal basis is required, the basis depends on the activity: performance of a contract, legitimate business interests, legal obligations, or your consent. Consent-based activity can be withdrawn without affecting earlier lawful processing.",
          "Information may be disclosed to service providers supporting these purposes, authorized people in your retailer's account, integrations you enable, professional advisers under confidentiality obligations, and authorities when legally required. A business transaction may require disclosure with appropriate safeguards and notice where required. Retailer personal data is not sold or shared for cross-context behavioral advertising; our processing on a retailer's behalf is limited by the DPA.",
        ],
      },
      {
        title: "4. Cookies, storage, and choices",
        paragraphs: ["The public marketing website also keeps aggregate daily counts of page requests, page loads, advertising choices, and advertising-delivery outcomes to diagnose site performance and measurement gaps. These counters store no visitor identifiers, IP addresses, user agents, raw URLs, or contact information, use no identifying cookies, and are not sent to advertising platforms. The website uses session cookies and browser storage for functions such as account access, demo sessions, and tour progress. Blocking or clearing them may reset progress or prevent sign-in. Your browser provides storage controls. With your permission, the public marketing website uses the Meta Pixel and Conversions API to share page visits, demo starts and completions, video engagement, form starts, and successful inquiry events with Meta for Facebook and Instagram ad measurement. Meta may receive browser and device information, IP address, page URL and cookie identifiers. We do not send form answers, passwords or payment details through these advertising tools. The Meta Pixel is not installed on account, login or trial-signup pages; an accepted trial inquiry may be reported by our server with your advertising permission. Choose Allow advertising cookies or No thanks in the website notice; use Privacy choices to change your choice. Global Privacy Control and Do Not Track signals prevent this advertising tracking. Declining does not prevent inquiries or access to the website."],
      },
      {
        title: "5. Retention, security, and transfers",
        paragraphs: ["We retain information for the purposes described here, considering the account relationship, support needs, legal recordkeeping, security, and disputes. Retention for retailer-controlled records is also governed by the DPA and agreed instructions. Not all information can be deleted immediately; legally required records and restricted backups may remain for the applicable period. The service and its providers may process information in the United States and other locations appropriate to an enabled service, subject to any transfer safeguards required by law. No specific data-residency guarantee is made by this page."],
      },
      {
        title: "6. Your privacy rights",
        paragraphs: [
          "Depending on applicable law, you may request access, correction, deletion, a copy of information, limits on processing, or withdrawal of consent, and may have a right to appeal a decision or complain to a data-protection authority. We will verify requests appropriately and respond within applicable legal periods. We do not require you to send a password, payment-card number, or identity document in an ordinary email.",
          "California residents may have rights to know, access, correct, and delete personal information, opt out of a sale or sharing where applicable, limit certain uses of sensitive information, and receive equal treatment when exercising rights. An authorized agent may submit a request with proof of authority. Where we act for a retailer, we help that retailer respond rather than independently altering its records.",
        ],
        links: [{ label: "Send a privacy request", href: "mailto:support@jewellink.com?subject=Linkd%20privacy%20request" }],
      },
      {
        title: "7. Communications, children, and updates",
        paragraphs: ["A demo request permits a response about that request; it does not by itself authorize unrelated marketing texts. Marketing consent and withdrawal are addressed separately in Messaging Terms. Linkd is intended for business users, not children under 13. If you believe a child provided information directly to us, contact support. Material privacy changes will be communicated where required; the version date identifies the current published notice."],
      },
    ],
  },
  {
    id: "dpa",
    label: "Data processing",
    title: "Data Processing Addendum",
    description: "Responsibilities when Linkd processes personal data on a retailer's behalf. This addendum forms part of an agreement that incorporates it.",
    sections: [
      {
        title: "1. Processing details and instructions",
        paragraphs: [
          "The retailer is the controller or business, or a processor authorized by its controller. JewelLink LLC acts as processor or service provider for personal data processed to provide the retailer's Linkd service. The subject matter is the provision and support of jewelry retail software for the subscription term and the agreed return or deletion period.",
          "Processing includes receipt, storage, retrieval, organization, transmission, authorized analysis, export, and deletion of records for POS, CRM, inventory, services, CFO financial reporting and planning, and enabled communications or integrations. Data subjects include customers, prospects, authorized staff, vendors, and contacts. Data includes business and contact identifiers, purchase and service records, preferences, messages, photos, activity records, integration metadata, and financial records and planning assumptions supplied through enabled CFO workflows. Highly sensitive data is excluded except through a specifically agreed supported feature.",
          "We will process this data on documented instructions in the agreement, enabled configurations, and authorized support requests, unless law requires otherwise. We will inform the retailer of a legal requirement where permitted, and notify it if an instruction appears to violate applicable data-protection law. The retailer determines the lawful purpose and is responsible for the rights and notices needed for its instructions.",
        ],
      },
      {
        title: "2. Confidentiality and safeguards",
        paragraphs: ["People authorized to process retailer personal data must be subject to confidentiality duties. We will maintain reasonable technical and organizational safeguards appropriate to the processing and applicable law, including access management, credential protection, secure transmission, and incident handling. The retailer is responsible for its devices, local networks, authorized users, access configuration, and connected accounts. An agreed security schedule or mandatory legal standard controls any more specific requirement."],
      },
      {
        title: "3. Subprocessors and transfers",
        paragraphs: ["The retailer generally authorizes providers necessary to deliver the agreed service, subject to disclosure and any required change notice and opportunity to object on reasonable data-protection grounds. We will impose data-protection obligations appropriate to each provider's processing and remain responsible for obligations that applicable law places on us. An integration selected directly by the retailer may act under its own agreement. Restricted international transfers require an applicable lawful mechanism; this public page does not itself execute Standard Contractual Clauses or promise a particular hosting location."],
        links: [{ label: "Service-provider information", href: "#subprocessors" }],
      },
      {
        title: "4. Assistance and incidents",
        paragraphs: ["Taking account of the nature of the processing and information available, we will reasonably assist with individual rights requests, data-protection impact assessments, regulator consultations, and security obligations as required by law. We will notify the retailer without undue delay after becoming aware of a personal-data breach affecting data processed for it and provide available information and updates reasonably needed for its response. Notice is not an admission of fault. Each party will cooperate on containment and remediation without disclosing another customer's information or compromising security."],
      },
      {
        title: "5. Return, deletion, and accountability",
        paragraphs: ["At the end of processing, we will return or delete the personal data at the retailer's choice as required by the agreement and applicable law, unless retention is legally required. Remaining protected backup copies stay restricted and are removed under the applicable backup lifecycle. We will provide information reasonably necessary to demonstrate compliance and allow appropriately scoped audits or inspections where required, with safeguards for security, confidentiality, and other customers. Reasonable scheduling and cost arrangements cannot remove mandatory audit rights."],
      },
      {
        title: "6. United States service-provider restrictions",
        paragraphs: ["Where applicable state privacy law treats us as a service provider or contractor, we will not sell or share retailer personal data for cross-context behavioral advertising, retain or use it outside the permitted business purposes or direct business relationship, or combine it with other personal data except as the law permits. We will notify the retailer if we can no longer meet applicable obligations and permit reasonable steps to stop and remediate unauthorized processing. These terms do not limit a retailer's statutory rights to monitor compliance."],
      },
      {
        title: "7. Priority and additional arrangements",
        paragraphs: ["This DPA controls conflicting general terms for the personal data it covers. A signed data-protection agreement or mandatory law may impose additional duties. Contact us before placing data in a workflow requiring a specific international-transfer instrument, regulated-data addendum, or residency commitment that has not been agreed. Nothing here represents an unexecuted international-transfer instrument as already in place."],
      },
    ],
  },
  {
    id: "sms-mms",
    label: "SMS / MMS",
    title: "Messaging Terms",
    description: "Rules for texts, multimedia messages, email, web chat, and other enabled communications.",
    sections: [
      {
        title: "1. Sender identity and consent",
        paragraphs: ["The retailer is responsible for its message content, audience, purpose, timing, and consent. Obtain the consent required for the specific sender and message type before sending, and retain evidence of how and when it was obtained. An inquiry permits an appropriate response; it does not grant unlimited future marketing permission. Do not use purchased lists or transfer consent between businesses. Identify the actual sender accurately."],
      },
      {
        title: "2. Recipient choices",
        paragraphs: ["Honor STOP, unsubscribe, do-not-contact requests, and other reasonable revocations promptly. Do not evade suppression by using another number or channel. Where a program supports keyword replies, STOP ends texts and HELP supplies assistance. Recipients may also contact the sending retailer or support@jewellink.com for help identifying the program. Message frequency depends on the program and interaction; carrier message and data rates may apply. Marketing-text consent is not a condition of purchasing goods or services."],
      },
      {
        title: "3. Registration, delivery, and fees",
        paragraphs: ["Provide accurate business, campaign, and consent information for required sender registrations and verification. Providers and carriers may review, filter, delay, or block traffic. We do not guarantee delivery, response time, or carrier approval. Registration, number, carrier, and usage charges may apply as disclosed in your order or enabled service. Messaging must follow applicable law and provider policies, including any stricter content or consent rules."],
      },
      {
        title: "4. Content and automation",
        paragraphs: ["Do not send deceptive offers, impersonation, phishing, harassment, unlawful content, or claims about financing, jewelry value, or product authenticity that you cannot substantiate. Review templates, AI drafts, recipient lists, sending schedules, and automated triggers. Configure frequency, quiet hours, and suppression appropriately. Messaging is not an emergency or life-safety service. We may limit traffic that creates a reasonable legal, security, or carrier risk; the Master Terms govern related claims."],
      },
      {
        title: "5. Messaging information",
        paragraphs: ["Phone numbers, message content, consent records, and delivery metadata may be processed by providers needed to deliver and support the program. Mobile opt-in information and consent are not sold or shared with third parties or affiliates for their own marketing. A retailer must publish its own accurate program terms and privacy notice; this page is not a substitute for its customer-facing disclosure."],
      },
    ],
  },
  {
    id: "acceptable-use",
    label: "Acceptable use",
    title: "Acceptable Use Policy",
    description: "Keep the shared service safe, lawful, and reliable for every store.",
    sections: [
      {
        title: "Prohibited activity",
        items: [
          "Accessing another tenant's records, sharing unauthorized credentials, bypassing permissions, interfering with availability, or testing security without permission.",
          "Malware, phishing, fraud, illegal transactions, deceptive claims, harassment, unlawful discrimination, or infringement of privacy or intellectual-property rights.",
          "Unsolicited messaging, evading opt-outs or carrier controls, scraping contact details for unauthorized outreach, or impersonating a retailer or recipient.",
          "Uploading regulated or highly sensitive information to features not designed and expressly authorized for that information.",
          "Reverse engineering or copying the service beyond rights expressly permitted by law, reselling access without agreement, or avoiding contractual limits.",
        ],
      },
      {
        title: "Response and reporting",
        paragraphs: ["We may investigate suspected misuse and take proportionate action, including restricting a feature, removing unlawful content, or suspending affected access under the Master Terms. Report suspected abuse or a security issue to support without sending passwords, card data, or unnecessary personal records. Authorized testing must be agreed before it begins."],
      },
    ],
  },
  {
    id: "ai-features",
    label: "AI features",
    title: "AI Features Addendum",
    description: "Human review and data responsibilities for enabled AI-assisted features.",
    sections: [
      {
        title: "Inputs, outputs, and review",
        paragraphs: ["An AI feature may use information you provide and the context of the enabled workflow to generate a suggestion, summary, or other output. Supply only information you are authorized to use. Outputs can be inaccurate, incomplete, biased, or similar to outputs for other users. Verify factual claims, calculations, recipients, prices, and legal implications before relying on or sending them. A generated message is not approval to contact its recipient."],
      },
      {
        title: "Limits and providers",
        paragraphs: ["AI is not a substitute for professional judgment, an appraisal, lending approval, legal advice, or a guaranteed business outcome. Do not use it for unlawful discrimination, deceptive impersonation, or solely automated decisions with legal or similarly significant effects where prohibited. Third-party AI processing depends on the feature enabled and must follow the applicable DPA and provider restrictions. Retailer personal data will not be used to train shared or generally available AI models without the retailer's express written authorization and any required individual permissions."],
      },
    ],
  },
  {
    id: "demo",
    label: "Demo and trial",
    title: "Demo and Trial Information",
    description: "What happens when you explore the product or ask our team for a walkthrough.",
    sections: [
      {
        title: "Guided tours and inquiries",
        paragraphs: ["Guided tours use sample information and may simplify steps; they do not execute a live retail sale or represent a real customer record. Do not enter real payment details or sensitive customer data into a sample tour. We use the contact and store information you submit to provide access, answer your inquiry, and follow up about the requested demonstration. Requests are routed to the Linkd team at support@jewellink.com. Unrelated marketing requires any separate consent applicable law requires."],
      },
      {
        title: "Paid-service trial",
        paragraphs: ["A guided tour is distinct from the card-backed 7-day trial. Starting a subscription trial requires the signup and payment steps, disclosure of the recurring price, and express acceptance of those terms. Trial access, cancellation, and automatic billing are described in the Master Terms and at checkout. Completing a demo form does not by itself authorize a card charge."],
        links: [{ label: "Read trial and subscription terms", href: "#terms" }],
      },
    ],
  },
  {
    id: "google-api-limited-use",
    label: "Google API use",
    title: "Google API Data",
    description: "Applies only when a Google-connected feature is enabled and authorized.",
    sections: [
      {
        title: "Permissions and limited use",
        paragraphs: ["The authorization screen identifies the Google permissions requested by a connected feature. Use of Google API data is limited to the disclosed, authorized functionality and follows the Google API Services User Data Policy, including its Limited Use requirements where applicable. Restricted Google data is not used for advertising or to train a generalized AI model. Access or transfer is limited to permitted purposes, including providing the requested feature, security, legal obligations, and other exceptions expressly permitted by that policy. Revoke a connection through its settings or your Google account; contact support about retained records that may still be needed for legal or security purposes."],
        links: [{ label: "Google API Services User Data Policy", href: "https://developers.google.com/terms/api-services-user-data-policy" }],
      },
    ],
  },
  {
    id: "subprocessors",
    label: "Service providers",
    title: "Service Providers and Subprocessors",
    description: "Provider use depends on your product, feature, and enabled connections.",
    sections: [
      {
        title: "Website, inquiries, and subscription services",
        items: [
          "Cloudflare: website delivery and website server functions; may handle request, device, security, and submitted form information.",
          "Postmark: transactional delivery of website inquiries and demo-access messages; may handle contact information, submitted request content, and delivery metadata.",
          "Stripe: subscription checkout and billing management; handles payment details in its payment interface and subscription, billing, and payment metadata.",
        ],
      },
      {
        title: "Your service-specific processing schedule",
        paragraphs: ["The providers above describe the website and subscription flow, not every provider used by the Linkd application or an optional integration. Request the applicable processing schedule from support for your configured service, including relevant providers, locations, and processing purposes. A logo on the marketing website does not mean a provider processes every customer's data. Any required subprocessor authorization, change notice, or objection process is governed by the DPA and your agreement."],
        links: [{ label: "Request a processing schedule", href: "mailto:support@jewellink.com?subject=Linkd%20subprocessor%20schedule" }],
      },
    ],
  },
  {
    id: "security",
    label: "Security",
    title: "Security and Shared Responsibilities",
    description: "How to use Linkd safely and where to direct security questions.",
    sections: [
      {
        title: "Protecting access and data",
        paragraphs: ["Use individual authorized accounts, appropriate roles, secure devices, and prompt offboarding. Protect connected email, payment, POS, and other provider accounts as carefully as Linkd access. Review integration permissions and keep necessary records outside of temporary demo environments. Use the designated payment interface rather than placing card numbers or security codes in notes, attachments, or support messages."],
      },
      {
        title: "Service commitments and assurance",
        paragraphs: ["The DPA and any executed security schedule describe the safeguards applicable to your service. This page does not claim SOC 2, ISO 27001, PCI DSS, HIPAA, or other certification, a particular recovery time, uninterrupted service, or a complete guarantee against loss. Request current service-specific documentation if your business requires a particular control or assurance."],
      },
      {
        title: "Report a concern",
        paragraphs: ["Notify support promptly about suspected account compromise, exposed credentials, unintended data access, or a vulnerability. Include the affected product and a concise description without unnecessary personal information or secrets. Contact support to arrange a secure channel before supplying sensitive evidence. Do not test other accounts or production security without authorization."],
        links: [{ label: "Report a security concern", href: "mailto:support@jewellink.com?subject=Linkd%20security%20concern" }],
      },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    title: "Contact JewelLink LLC",
    description: "For Linkd agreements, privacy requests, data processing, billing, and support.",
    sections: [
      {
        title: "One place to start",
        paragraphs: ["Email support@jewellink.com and identify Linkd, your business, and the type of request. For a legal notice, use “Linkd legal notice” in the subject and include the agreement or account involved. A notice method expressly stated in a signed agreement continues to control. We may ask for information needed to verify your authority, but do not send passwords, full payment details, or sensitive customer files in an ordinary email."],
        links: [{ label: "support@jewellink.com", href: "mailto:support@jewellink.com" }],
      },
    ],
  },
];
