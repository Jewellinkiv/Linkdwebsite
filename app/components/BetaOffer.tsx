"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { BETA_CLOSE, planAt, money } from "../lib/trial/plan";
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
  const seconds = Math.max(0, Math.floor((BETA_CLOSE - now) / 1000));
  const parts = [[Math.floor(seconds / 86400), "days"], [Math.floor(seconds / 3600) % 24, "hrs"], [Math.floor(seconds / 60) % 60, "min"], [seconds % 60, "sec"]];
  return <Link href="/schedule-demo?intent=onboarding" className="beta-banner" aria-label="Save your place for Linkd onboarding">
    <div className="beta-message"><span className="beta-badge">MEET LINKD</span><strong>Your next chapter, with a team beside you.</strong><span>Join by Wednesday, Jan 6, 2027 · 11:59 p.m. CT</span></div>
    <div className="beta-countdown" role="timer" aria-label="Time remaining to join the beta">{parts.map(([value, label]) => <span key={label}><b>{String(value).padStart(2, "0")}</b><small>{label}</small></span>)}</div>
    <span className="beta-cta" aria-hidden="true"><span className="beta-cta-label">Save your spot</span><Image className="beta-cta-icon" src="/favicon.png" alt="" width={28} height={28} unoptimized /></span>
  </Link>;
}

export function BetaRateNote() {
  const offer = useOffer();
  if (!offer.beta) return null;
  return <p className="beta-rate-note">Lock in your beta rate when you start a trial.</p>;
}
