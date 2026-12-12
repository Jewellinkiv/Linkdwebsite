"use client";
import { useState } from "react";
import Link from "next/link";
import { useOffer, BetaRateNote } from "./BetaOffer";
import { monthlyTotal, money } from "../lib/trial/plan";

export default function PricingCard() {
  const [locations, setLocations] = useState(1);
  const offer = useOffer();
  return (
    <div className="trial-pricing-card">
      <div>
        <p className="eyebrow">{offer.beta ? "Your invitation to Linkd" : "Linkd for jewelers"}</p>
        <h3 className="onboarding-title">Save your place.<br />Decide in January.</h3>
        <p>Join the priority onboarding list for white-glove guidance on migration, team setup and your start timeline.</p>
      </div>
      <ul className="included-list">
        <li>Personal onboarding guidance</li>
        <li>Guided data transfer for your store</li>
        <li>Priority scheduling with our team</li>
        <li>Learning environment and training video library</li>
      </ul>
      <Link className="button button-primary" href="/schedule-demo?intent=onboarding">Save my onboarding spot</Link>
      <p className="pricing-fine">No card or commitment. Our team will confirm your plan and timing.</p>
      <p><Link href="/schedule-demo?demo_month=2027-01">Just want a demo? Meet Linkd in January.</Link></p>
      <details className="pricing-details"><summary>Trial & pricing details</summary>
      <p>Explore Linkd free for 7 days, then {money(offer.monthlyLocationCents)}/month/location unless you cancel.</p>
      <BetaRateNote />
      <div className="location-calculator">
        <label htmlFor="pricing-locations">Your locations</label>
        <div>
          <button
            type="button"
            aria-label="Remove a location"
            disabled={locations === 1}
            onClick={() => setLocations(locations - 1)}
          >
            −
          </button>
          <input
            id="pricing-locations"
            type="number"
            min="1"
            max="100"
            value={locations}
            onChange={(event) => {
              const n = Number(event.target.value);
              if (Number.isInteger(n) && n >= 1 && n <= 100) setLocations(n);
            }}
          />
          <button
            type="button"
            aria-label="Add a location"
            disabled={locations === 100}
            onClick={() => setLocations(locations + 1)}
          >
            +
          </button>
        </div>
        <output aria-live="polite">
          {money(monthlyTotal(locations, offer.monthlyLocationCents))}
          <span>/ month after trial</span>
        </output>
      </div>
      </details>
      <Link
        className="button button-secondary"
        href={`/start?locations=${locations}`}
      >
        Start your 7-day free trial
      </Link>
      <p className="pricing-fine">
        Trial: 7 days free, then {money(offer.monthlyLocationCents)}/month/location. Credit card required; renews monthly unless canceled. Connected services and payment processing may have separate fees.
      </p>
    </div>
  );
}
