"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { planAt, money } from "../lib/trial/plan";
const OfferContext = createContext(0);
export function OfferProvider({ initialNow, children }: { initialNow: number; children: ReactNode }) {
  const [now, setNow] = useState(initialNow);
  useEffect(() => { const timer = window.setInterval(() => setNow(Date.now()), 1000); return () => window.clearInterval(timer); }, []);
  return <OfferContext.Provider value={now}>{children}</OfferContext.Provider>;
}
export function useOffer() { return planAt(useContext(OfferContext)); }
export function OfferPrice() { return <>{money(useOffer().monthlyLocationCents)}</>; }
export function BetaBanner() {
  const now = useContext(OfferContext), offer = planAt(now);
  if (!offer.beta) return null;
  return <Link href="/schedule-demo?intent=onboarding" className="beta-banner" aria-label="Save your place for Linkd onboarding">
    <div className="beta-message"><span className="beta-badge">MEET LINKD</span><strong>Your next chapter, with a team beside you.</strong><span>Priority onboarding · White-glove migration planning</span></div>
    <span className="beta-cta" aria-hidden="true"><span className="beta-cta-label">Save your spot</span><Image className="beta-cta-icon" src="/favicon.png" alt="" width={28} height={28} unoptimized /></span>
  </Link>;
}

export function BetaRateNote() {
  const offer = useOffer();
  if (!offer.beta) return null;
  return <p className="beta-rate-note">Lock in your beta rate when you start a trial.</p>;
}
