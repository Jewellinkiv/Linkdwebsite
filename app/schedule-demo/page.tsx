import type { Metadata } from "next";
import Link from "next/link";
import JanuaryReminderForm from "../components/JanuaryReminderForm";
import InquiryForm from "../components/InquiryForm";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import styles from "./schedule-demo.module.css";
export const metadata: Metadata = {
  title: "Schedule a Linkd Demo",
  description: "See how Linkd connects POS, CRM, inventory and repairs for your jewelry store. Request a personal demo with our team.",
  alternates: { canonical: "https://linkd.com/schedule-demo" },
};
export default async function ScheduleDemoPage({ searchParams }: { searchParams: Promise<{ demo_month?: string; intent?: string }> }) {
  const query = await searchParams;
  const reminder = query.intent === "reminder";
  const january = query.demo_month === "2027-01";
  return <main className="premier-page" id="main-content" tabIndex={-1}>
    <SiteHeader />
    <section className={styles.layout}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{reminder ? "ON YOUR SCHEDULE" : january ? "YOUR JANUARY DEMO" : "YOUR STORE. YOUR WORKFLOWS."}</p>
        <h1>{reminder ? <>Busy season first.<br /><em>We’ll be here in January.</em></> : january ? <>Finish the holiday rush.<br /><em>Explore Linkd in January.</em></> : <>See your next chapter.<br /><em>Connected with Linkd.</em></>}</h1>
        <p>{reminder ? "Interested in Linkd, but not ready to start? Leave your details for a January email. Decide on a trial or demo when you’re ready." : january ? "Focus on your customers now. Request a personal Linkd demo for January, and we’ll contact you to arrange a time that works for your store." : "A personal walkthrough of the tools your jewelry store uses every day. Tell us what matters to your team, and we’ll build the conversation around it."}</p>
        <div className={styles.features}>
          <p><strong>POS & payments</strong><span>Customer context, checkout, balances and Hold / Resume.</span></p>
          <p><strong>Full CRM, built in</strong><span>Profiles, conversations, bridal preferences and timepiece wishlists.</span></p>
          <p><strong>Inventory & repairs</strong><span>Follow every piece from arrival to sale, and every job through pickup.</span></p>
        </div>
        <p className={styles.next}>{reminder ? "Our team will email you in January 2027. A reminder request does not reserve beta pricing or start billing." : "Our team reviews your request and contacts you to confirm a demo time. No credit card required."}</p>
        <p className={styles.alternative}>Prefer to explore now? <Link href="/start">Start your 7-day free trial</Link>.</p>
      </div>
      <div className={styles.form}>{reminder ? <JanuaryReminderForm /> : <InquiryForm initialDemoMonth={january ? "January 2027" : ""} />}</div>
    </section>
    <SiteFooter demoHref="/schedule-demo" />
  </main>;
}
