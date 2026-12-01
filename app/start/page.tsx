import { OfferPrice, BetaRateNote } from "../components/BetaOffer";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import TrialForm from "../components/trial/TrialForm";
export const metadata: Metadata = {
  title: "Start your 3-day free trial",
  description:
    "Create your Linkd jewelry-store demo account. Three days free. Explore current per-location pricing. Credit card required.",
  alternates: { canonical: "/start" },
};
export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ locations?: string }>;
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
            Get to know Linkd with a demo built around a real day in a jewelry
            store.
          </p>
          <ul>
            <li>Customer history, wishlists, and ready pickups</li>
            <li>Repairs, custom work, and service management</li>
            <li>Jewelry inventory and store operations</li>
            <li>Three days to explore. Card required before access.</li>
          </ul>
          <p className="trial-fine">
            <OfferPrice /> per month per location after three free days unless you cancel. Connected
            services may have separate fees.
          </p>
          <BetaRateNote />
          <Link className="trial-text-link" href="/guided-demo">
            Take a guided tour first
          </Link>
        </div>
        <TrialForm initialLocations={locations} />
      </div>
      <footer className="trial-footer">
        Linkd · Built for jewelry stores
      </footer>
      </div>
      <SiteFooter />
    </main>
  );
}
