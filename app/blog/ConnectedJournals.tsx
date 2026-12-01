/* eslint-disable @next/next/no-html-link-for-pages -- Public journals use document navigation. */
import styles from "./blog.module.css";

const journals = [
  { name: "JewelLink", href: "https://www.jewellink.com/blog/", detail: "Clienteling, customer conversations, and team learning." },
  { name: "CountRetail", href: "https://www.countretail.com/blog/", detail: "Store traffic, inventory signals, and retail analysis." },
  { name: "JewelHire", href: "https://jewelhire.com/blog/", detail: "Hiring, assessments, and onboarding for jewelry teams." },
];

export default function ConnectedJournals() {
  return <section className={styles.connectedJournals} aria-label="Related product journals">
    <span className={styles.eyebrow}>THE CONNECTED RETAIL LIBRARY</span>
    <h2>Keep learning across the store.</h2>
    <p>Explore practical guides for the relationships, decisions, and people around your daily operations.</p>
    <div>{journals.map(journal => <a key={journal.name} href={journal.href}><strong>{journal.name}</strong><span>{journal.detail}</span><small>Explore the journal</small></a>)}</div>
  </section>;
}
