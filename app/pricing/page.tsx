import type { Metadata } from "next";
import PricingCard from "../components/PricingCard";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
export const metadata: Metadata = {
  title: "Linkd pricing for jewelry stores",
  description: "Linkd for jewelry stores. Try it free for 7 days, then choose a monthly plan for your locations.",
  alternates: { canonical: "/pricing" },
};
export default function PricingPage() {
  return <main className="premier-page trial-layout">
    <SiteHeader current="pricing" />
    <section className="trial-content trial-pricing-section">
      <div className="trial-copy">
        <p className="eyebrow">Built specifically for jewelry stores</p>
        <h1>One connected store. A personal start.</h1>
        <p>Meet the POS, full CRM, inventory and repair tools bringing your daily work together. Explore first, then plan your next chapter with our team.</p>
        <div className="trial-steps">
          <p><strong>Your jewelry workflows, together</strong><span>Customers, sales, repairs, inventory, balances, and reporting.</span></p>
          <p><strong>White-glove guidance</strong><span>Personal support with onboarding, migration planning and preparing your team.</span></p>
          <p><strong>Your timeline, planned together</strong><span>Save your place now, decide in January, or get to know Linkd with a demo.</span></p>
        </div>
        <p>JewelLink, CountRetail, and JewelHire are optional integrations with separate subscriptions. Payment processing and other connected services may have separate fees.</p>
      </div>
      <PricingCard />
    </section>
    <SiteFooter />
  </main>;
}
