import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { legalDocuments, legalOrigin, legalVersion } from "./content";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Legal Center",
  description: "Linkd POS and CFO terms, financial responsibilities, privacy, data processing, messaging policies, and security resources. Linkd is a service of JewelLink LLC.",
  alternates: { canonical: legalOrigin },
  openGraph: {
    title: "Linkd Legal Center",
    description: "Agreements and data protection resources for Linkd customers, users, and visitors.",
    url: legalOrigin,
    type: "website",
  },
};

export default function LegalPage() {
  return (
    <main className={`premier-page ${styles.page}`}>
      <SiteHeader />
      <section className={styles.hero} aria-labelledby="legal-title">
        <div className={styles.heroInner}>
          <p className={styles.eyebrow}>Linkd legal center</p>
          <h1 id="legal-title">Legal terms for<br />your retail business.</h1>
          <p className={styles.intro}>Agreements, retailer responsibilities, privacy practices, and data protection resources for Linkd point of sale, CFO financial intelligence, and store management. Linkd is a service of JewelLink LLC.</p>
          <div className={styles.heroMeta}><span>Published {legalVersion}</span><a href="#contact">Contact our team <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
      <div className={styles.shell}>
        <aside className={styles.sidebar}>
          <nav className={styles.documentNav} aria-label="Legal documents">
            <p>Find a document</p>
            {legalDocuments.map((document) => <a key={document.id} href={`#${document.id}`}>{document.label}<span aria-hidden="true">↗</span></a>)}
          </nav>
          <p className={styles.sidebarNote}>Your signed agreement may contain additional or different terms for your service.</p>
        </aside>
        <div className={styles.documents}>
          {legalDocuments.map((document, index) => (
            <article key={document.id} id={document.id} className={styles.document} aria-labelledby={`${document.id}-title`}>
              <div className={styles.documentTop}><span>{String(index + 1).padStart(2, "0")} / Linkd</span><span>Version {legalVersion}</span></div>
              <h2 id={`${document.id}-title`}>{document.title}</h2>
              <p className={styles.description}>{document.description}</p>
              {document.sections.map((section) => <section key={section.title} id={section.id} className={`${styles.provision}${section.emphasis ? ` ${styles.emphasis}` : ""}`}>
                <h3>{section.title}</h3>
                {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.items && <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}
                {section.links && <div className={styles.relatedLinks}>{section.links.map((link) => <Link key={link.href} href={link.href}>{link.label}<span aria-hidden="true"> ↗</span></Link>)}</div>}
              </section>)}
              <a className={styles.backToDocuments} href="#legal-title">Back to documents ↑</a>
            </article>
          ))}
        </div>
      </div>
      <SiteFooter />
    </main>
  );
}
