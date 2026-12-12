import type { Metadata } from "next";
import { OperatingMarginDemo } from "./CfoDemo";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import CfoExplorer from "./CfoExplorer";
import { cfoDemoUrl, cfoExampleUrl, cfoFaqs } from "./content";
import styles from "./cfo.module.css";

const description = "Step into the Owner’s Box with Linkd CFO. Manage year-round profitability with break-even analysis, sales associate ROI, operating-margin trends, and expense management.";
export const metadata: Metadata = {
  title: { absolute: "Linkd CFO | The Owner’s Box for Jewelry Retailers" },
  description,
  alternates: { canonical: "https://linkd.com/cfo" },
  openGraph: { title: "Linkd CFO | Manage profitability all year long", description, url: "https://linkd.com/cfo", type: "website", images: [] },
  twitter: { card: "summary", title: "Linkd CFO | The Owner’s Box", description, images: [] },
};
const structuredData = [
  { "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Linkd CFO", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: "https://linkd.com/cfo", description, featureList: ["Break-even analysis", "Sales associate ROI", "Monthly operating-margin trends", "Expense management", "Profit and loss reporting", "Cash flow", "Store performance"] },
  { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: cfoFaqs.map(faq => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
];

export default function CfoPage() {
  return <main className={`premier-page ${styles.page}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    <SiteHeader current="cfo" />
    <section className={styles.hero} aria-labelledby="cfo-title">
      <div className={styles.heroCopy}>
        <p className={styles.productName}>Linkd <span>CFO</span></p>
        <p className={styles.eyebrow}>Welcome to the Owner’s Box</p>
        <h1 id="cfo-title">Manage profitability.<br /><em>All year long.</em></h1>
        <p className={styles.lead}>Linkd CFO helps jewelry store owners see how much they need to sell to break even, how operating margin changes month to month, and how sales associate contribution compares with compensation. Explore those questions with sample data below.</p>
        <div className={styles.actions}><Link className={styles.primaryButton} href={cfoDemoUrl}>Book a CFO walkthrough</Link><a className={styles.secondaryButton} href={cfoExampleUrl} target="_blank" rel="noreferrer">Explore the example<span className={styles.srOnly}> (opens in a new tab)</span></a></div>
        <p className={styles.heroNote}>Know your break-even. Understand your team. Protect your margin.</p>
      </div>
      <figure className={styles.heroFigure}>
        <div className={styles.figureTop}><span>PROFITABILITY THROUGH THE YEAR</span><span>Linkd CFO</span></div>
        <OperatingMarginDemo />
        <figcaption>Interactive illustration · Generated fictional data</figcaption>
      </figure>
    </section>

    <section className={styles.ownerStatement} aria-labelledby="owners-box-message">
      <p className={styles.eyebrow}>A different way to lead your store</p>
      <h2 id="owners-box-message">Stop just maximizing inventory.<br /><em>Start managing profitability.</em></h2>
      <p>What you stock is one decision. What you earn is the bigger picture. Bring sales, merchandise costs, compensation, and operating expenses into focus—and manage the business that keeps your store moving forward.</p>
    </section>

    <section className={styles.capabilities} id="capabilities" aria-labelledby="cfo-capabilities-title">
      <div className={styles.sectionHeading}><p className={styles.eyebrow}>Inside the Owner’s Box</p><h2 id="cfo-capabilities-title">Three views.<br />A stronger grip on profitability.</h2><p>Explore the tools that turn financial information into a more useful conversation about your store. Try the illustrations below with generated fictional data.</p></div>
      <CfoExplorer />
    </section>

    <section className={styles.connected} aria-labelledby="cfo-connected-title">
      <div className={styles.connectedHeading}><p className={styles.eyebrow}>Expense management, every season</p><h2 id="cfo-connected-title">Keep more of<br /><em>what you earn.</em></h2><p>A strong holiday season is only part of the plan. Keep an eye on the costs, margins, and decisions that shape profitability in the months between your busiest days.</p></div>
      <div className={styles.connectedSteps}>
        <article><span className={styles.stepIcon} aria-hidden="true">▦</span><div><h3>See where the money goes</h3><p>Review payroll, commissions, merchandise costs, and other operating expenses alongside the revenue they support.</p></div></article>
        <article><span className={styles.stepIcon} aria-hidden="true">≋</span><div><h3>Plan with a clearer target</h3><p>Use break-even analysis and cost scenarios to understand what a change in sales, margin, or expenses could mean for your store.</p></div></article>
        <article><span className={styles.stepIcon} aria-hidden="true">◎</span><div><h3>Work from your latest available picture</h3><p>Bring connected store activity and accounting reports together, with dates and coverage visible when you need to look closer.</p></div></article>
      </div>
    </section>

    <section className={styles.faq} aria-labelledby="cfo-faq-title">
      <div><p className={styles.eyebrow}>A little more context</p><h2 id="cfo-faq-title">Getting to know <br />Linkd CFO.</h2><Link href={cfoDemoUrl}>Talk through your store’s setup</Link><p><Link href="/integrations">Review accounting and POS integration options</Link></p></div>
      <div className={styles.faqItems}>{cfoFaqs.map(faq => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>
    </section>

    <section className={styles.closing} aria-labelledby="cfo-closing-title"><p className={styles.eyebrow}>Take your seat in the Owner’s Box</p><h2 id="cfo-closing-title">Make profitability a year-round priority.</h2><p>Know your target. Understand your team’s contribution. Follow your margin through every season. Let’s explore what that could look like for your store.</p><div className={styles.actions}><Link className={styles.primaryButton} href={cfoDemoUrl}>Book a CFO walkthrough</Link><a className={styles.secondaryButton} href={cfoExampleUrl} target="_blank" rel="noreferrer">Explore the example<span className={styles.srOnly}> (opens in a new tab)</span></a></div></section>
    <SiteFooter demoHref={cfoDemoUrl} />
  </main>;
}
