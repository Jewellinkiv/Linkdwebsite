import type { Metadata } from "next";
import Link from "next/link";
import { LINKD_PLAN, money, monthlyTotal } from "../lib/trial/plan";
import PricingCard from "../components/PricingCard";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
export const metadata: Metadata = {
  title: "Linkd pricing for jewelry stores",
  description: `${money(LINKD_PLAN.monthlyLocationCents)} per month per location after a ${LINKD_PLAN.trialDays}-day trial. Try the public jewelry POS demo without a card.`,
  alternates: { canonical: "/pricing" },
};
export default function PricingPage() {
  return <main className="premier-page trial-layout">
    <SiteHeader current="pricing" />
    <section className="trial-content trial-pricing-section">
      <div className="trial-copy">
        <p className="eyebrow">Built specifically for jewelry stores</p>
        <h1>Jewelry POS pricing for your store</h1>
        <p>One location costs {money(monthlyTotal(1))} per month. Three locations cost {money(monthlyTotal(3))} per month. The {LINKD_PLAN.trialDays}-day software trial requires a card and renews monthly unless canceled.</p>
        <p><Link href="/guided-demo" target="_blank" rel="noopener noreferrer" title="Opens in a new tab">Try the public POS demo</Link> with sample data. No signup or credit card required.</p>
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
