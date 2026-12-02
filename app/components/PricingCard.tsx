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
        <p className="eyebrow">{offer.beta ? "Beta pricing · Join by January 8" : "Linkd for jewelers"}</p>
        <div className="price-figure">
          {money(offer.monthlyLocationCents)}
          <span>/ month / location</span>
        </div>
        <BetaRateNote />
        <p>Start with 7 days free. Your subscription begins automatically afterward unless you cancel.</p>
      </div>
      <ul className="included-list">
        <li>Jewelry POS & customer management</li>
        <li>Repairs, services & custom work</li>
        <li>Inventory & multi-store operations</li>
        <li>Reporting, balances & accounting workflows</li>
      </ul>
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
      <Link
        className="button button-primary"
        href={`/start?locations=${locations}`}
      >
        Start your 7-day free trial
      </Link>
      <p className="pricing-fine">
        Credit card required. Cancel before your trial ends to avoid a charge. Connected services and payment processing may have separate fees.
      </p>
    </div>
  );
}
