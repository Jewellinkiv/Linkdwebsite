import { OfferPrice } from "../components/BetaOffer";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import TrialForm from "../components/trial/TrialForm";
export const metadata: Metadata = {
  title: "Start your 7-day free trial",
  description:
    "Create your Linkd jewelry-store demo account. 7 days free. Explore current per-location pricing. Credit card required.",
  alternates: { canonical: "/start" },
};
export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ locations?: string; demo_month?: string }>;
}) {
  const query = await searchParams;
  const candidate = Number(query.locations ?? 1);
  const locations =
    Number.isInteger(candidate) && candidate >= 1 && candidate <= 100
      ? candidate
      : 1;
  return (
    <main className="premier-page trial-layout">
      <SiteHeader />
      <div className="trial-content">
      <div className="trial-columns">
        <div className="trial-copy">
          <p className="eyebrow">A fresh start for your jewelry store</p>
          <h1>
            Your next chapter
            <br />
            starts here.
          </h1>
          <p>
            Try Linkd with your team. Explore POS, full CRM, inventory and repairs in one connected system.
          </p>
          <ul>
            <li>Customer history, wishlists, and ready pickups</li>
            <li>Repairs, custom work, and service management</li>
            <li>Jewelry inventory and store operations</li>
            <li>7 days to explore. Card required before access.</li>
          </ul>
          <p className="trial-fine">
            <OfferPrice /> per month per location after 7 free days unless you cancel. Connected
            services may have separate fees.
          </p>
          <div className="trial-later"><strong>Explore now. Plan your next chapter.</strong><p>Prefer to decide after the holidays? <Link href="/schedule-demo?intent=onboarding">Save your onboarding spot</Link> for white-glove migration planning in January, without starting a subscription.</p><Link href="/schedule-demo?demo_month=2027-01">Request a demo without a trial</Link></div>
          <Link className="trial-text-link" href="/guided-demo" target="_blank" rel="noopener noreferrer" title="Opens in a new tab">
            Take a guided tour first
          </Link>
        </div>
        <TrialForm initialLocations={locations} initialJanuaryDemo={query.demo_month === "2027-01"} />
      </div>
      <footer className="trial-footer">
        Linkd · Built for jewelry stores
      </footer>
      </div>
      <SiteFooter />
    </main>
  );
}
