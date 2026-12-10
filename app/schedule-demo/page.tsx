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
export default async function ScheduleDemoPage({ searchParams }: { searchParams: Promise<{ demo_month?: string; intent?: string; focus?: string }> }) {
  const query = await searchParams;
  const reminder = query.intent === "reminder";
  const onboarding = query.intent === "onboarding";
  const cfo = query.focus === "cfo" && !reminder && !onboarding;
  const january = query.demo_month === "2027-01";
  return <main className="premier-page" id="main-content" tabIndex={-1}>
    <SiteHeader />
    <section className={styles.layout}>
      <div className={styles.copy}>
        <p className={styles.eyebrow}>{cfo ? "STEP INTO THE OWNER’S BOX" : onboarding ? "A PERSONAL START WITH LINKD" : reminder ? "ON YOUR SCHEDULE" : january ? "YOUR JANUARY DEMO" : "YOUR STORE. YOUR WORKFLOWS."}</p>
        <h1>{cfo ? <>Your store.<br /><em>Profitability in focus.</em></> : onboarding ? <>Your next chapter.<br /><em>A team beside you.</em></> : reminder ? <>Busy season first.<br /><em>We’ll be here in January.</em></> : january ? <>Finish the holiday rush.<br /><em>Explore Linkd in January.</em></> : <>See your next chapter.<br /><em>Connected with Linkd.</em></>}</h1>
        <p>{cfo ? "Explore the Owner’s Box with a personal Linkd CFO walkthrough. See how break-even analysis, associate ROI, operating-margin trends, and expense management can support your year-round profitability goals." : onboarding ? "Save your place for priority onboarding and decide in January. Get white-glove guidance on migration, team setup and a start timeline that works for your store." : reminder ? "Interested in Linkd, but not ready to start? Leave your details for a January email. Decide on a trial or demo when you’re ready." : january ? "Focus on your customers now. Request a personal Linkd demo for January, and we’ll contact you to arrange a time that works for your store." : "A personal walkthrough of the tools your jewelry store uses every day. Tell us what matters to your team, and we’ll build the conversation around it."}</p>
        <div className={styles.features}>
          {cfo ? <>
            <p><strong>Break-even & operating margin</strong><span>Know your target and follow profitability through the year.</span></p>
            <p><strong>Associate ROI & expenses</strong><span>Understand team contribution and where your revenue goes.</span></p>
            <p><strong>Your setup</strong><span>Discuss data sources, reporting coverage, pricing, and the right next steps.</span></p>
          </> : onboarding ? <>
            <p><strong>White-glove onboarding</strong><span>A personal conversation about your store’s workflows, team and goals.</span></p>
            <p><strong>Migration planning</strong><span>Work with us on the information you want to bring into Linkd.</span></p>
            <p><strong>Priority scheduling</strong><span>Join the onboarding list now; confirm your plan and start timeline with our team.</span></p>
          </> : <>
          <p><strong>POS & payments</strong><span>Customer context, checkout, balances and Hold / Resume.</span></p>
          <p><strong>Full CRM, built in</strong><span>Profiles, conversations, bridal preferences and timepiece wishlists.</span></p>
          <p><strong>Inventory & repairs</strong><span>Follow every piece from arrival to sale, and every job through pickup.</span></p>
          </>}
        </div>
        <p className={styles.next}>{onboarding ? "No card or commitment today. We’ll follow up in January 2027. Your onboarding date and migration scope are arranged with you before getting started." : reminder ? "Our team will email you in January 2027. A reminder request does not reserve beta pricing or start billing." : "Our team reviews your request and contacts you to confirm a demo time. No credit card required."}</p>
        <p className={styles.alternative}>Prefer to explore now? {cfo ? <a href="https://cfo.linkd.com/retail/example" target="_blank" rel="noreferrer">Open the CFO example workspace</a> : <Link href="/start">Start your 7-day free trial</Link>}.</p>
      </div>
      <div className={styles.form}>{onboarding || reminder ? <JanuaryReminderForm onboarding={onboarding} /> : <InquiryForm key={cfo ? "cfo" : "linkd"} initialDemoMonth={january ? "January 2027" : ""} initialDemoFocus={cfo ? "Linkd CFO" : "Full Linkd system"} />}</div>
    </section>
    <SiteFooter demoHref="/schedule-demo" />
  </main>;
}
