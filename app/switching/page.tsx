import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

export const metadata: Metadata = {
  title: "Switching jewelry POS systems",
  description: "Plan a jewelry POS migration with specific checks for customer history, serialized stock, open repairs, deposits and layaway balances.",
  alternates: { canonical: "/switching" },
};

const checks = [
  ["Customer records and history", "Request a sample export with customer identifiers, transaction dates and line items. Compare a repeat customer’s purchases in both systems and flag missing history or duplicate records."],
  ["Serialized inventory", "Choose a piece from each location. Match its identifier, ownership, cost, status and physical location against the source list."],
  ["Open repairs", "Match each ticket to the piece in the store, its owner, promised work, due date and deposit. Check whether photos and attachments are available in the source export."],
  ["Deposits and layaways", "For each open account, compare the original amount, payments, refunds and balance at the same cutoff. Compare totals by location as well as individual open accounts."],
];

export default function SwitchingPage() {
  return <main className="premier-page">
    <SiteHeader />
    <section className="section-white faq-section">
      <div className="section-copy">
        <p className="eyebrow">Moving to Linkd</p>
        <h1>Switching jewelry POS systems</h1>
        <p>Start with a sample export from your current system. The implementation review establishes which fields and history are available, who will handle exceptions, and what your team should verify before opening day.</p>
        <div className="hero-actions"><Link className="button button-primary" href="/schedule-demo">Discuss your migration</Link><Link className="button button-secondary" href="/guided-demo" target="_blank" rel="noopener noreferrer" title="Opens in a new tab">Try the POS demo</Link></div>
      </div>
      <div className="faq-grid compact-faq-grid">{checks.map(([heading, copy]) =>
        <article className="faq-card" key={heading}><h2>{heading}</h2><p>{copy}</p></article>
      )}</div>
      <div className="section-copy"><h2>Agree on the opening figures</h2>
        <p>For example, a $1,200 layaway with $450 paid has a $750 balance. Test that each payment, the customer record and the reserved item all agree. Compare the location total to the final source report and assign any discrepancy to a named reviewer.</p>
        <p>Keep the dated source reports and identify how staff will look up older records that fall outside the agreed migration scope. Explore <Link href="/jewelry-pos">Linkd jewelry POS</Link> and <Link href="/repairs">repair intake and pickup</Link> to plan the staff walkthrough.</p>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
