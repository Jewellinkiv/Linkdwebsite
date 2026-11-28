import { OfferPrice } from "../components/BetaOffer";
import type { Metadata } from "next";
import PricingCard from "../components/PricingCard";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
export const metadata: Metadata = {
  title: "Linkd pricing for jewelry stores",
  description: "Linkd for jewelry stores. Try it free for three days, then choose a monthly plan for your locations.",
  alternates: { canonical: "/pricing" },
};
export default function PricingPage() {
  return <main className="premier-page trial-layout">
    <SiteHeader current="pricing" />
    <section className="trial-content trial-pricing-section">
      <div className="trial-copy">
        <p className="eyebrow">Built specifically for jewelry stores</p>
        <h1>One store or many. One clear price.</h1>
        <p>Explore Linkd with a three-day demo account. Credit card required. After three free days, your subscription starts automatically unless you cancel.</p>
        <div className="trial-steps">
          <p><strong>Your jewelry workflows, together</strong><span>Customers, sales, repairs, inventory, balances, and reporting.</span></p>
          <p><strong>Pay for your locations</strong><span><OfferPrice /> per month per location. Use the calculator to see your monthly total.</span></p>
          <p><strong>A clear start to your subscription</strong><span>Add your card in Stripe. Billing begins after three free days unless you cancel.</span></p>
        </div>
        <p>JewelLink, CountRetail, and JewelHire are optional integrations with separate subscriptions. Payment processing and other connected services may have separate fees.</p>
      </div>
      <PricingCard />
    </section>
    <SiteFooter />
  </main>;
}
