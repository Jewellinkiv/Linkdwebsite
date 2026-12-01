import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "../components/InquiryForm";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import styles from "./schedule-demo.module.css";
export const metadata: Metadata = {
  title: "Schedule a Linkd Demo",
  description: "See how Linkd connects POS, CRM, inventory and repairs for your jewelry store. Request a personal demo with our team.",
  alternates: { canonical: "https://linkd.com/schedule-demo" },
};
export default function ScheduleDemoPage() {
  return <main className="premier-page" id="main-content" tabIndex={-1}>
    <SiteHeader />
    <section className={styles.layout}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>YOUR STORE. YOUR WORKFLOWS.</p>
        <h1>See your next chapter.<br /><em>Connected with Linkd.</em></h1>
        <p>A personal walkthrough of the tools your jewelry store uses every day. Tell us what matters to your team, and we’ll build the conversation around it.</p>
        <div className={styles.features}>
          <p><strong>POS & payments</strong><span>Customer context, checkout, balances and Hold / Resume.</span></p>
          <p><strong>A connected CRM</strong><span>Profiles, conversations, bridal preferences and timepiece wishlists.</span></p>
          <p><strong>Inventory & repairs</strong><span>Follow every piece from arrival to sale, and every job through pickup.</span></p>
        </div>
        <p className={styles.next}>What happens next? Our team reviews your request and contacts you to confirm a demo time. No credit card required.</p>
        <p className={styles.alternative}>Prefer to explore now? <Link href="/suite-demo">Try the guided demo</Link>.</p>
      </div>
      <div className={styles.form}><InquiryForm /></div>
    </section>
    <SiteFooter demoHref="/schedule-demo" />
  </main>;
}
