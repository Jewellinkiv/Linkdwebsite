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
  return <Link href="/start" className="beta-banner" aria-label="Join the Linkd beta · $249 per month per location">
    <div className="beta-message"><span className="beta-badge">EARLY ACCESS</span><strong>Join the beta · $249<span>/month/location</span></strong><span>Join by Friday, Jan 8, 2027 · 11:59 p.m. CT</span></div>
    <div className="beta-countdown" role="timer" aria-label="Time remaining to join the beta">{parts.map(([value, label]) => <span key={label}><b>{String(value).padStart(2, "0")}</b><small>{label}</small></span>)}</div>
    <span className="beta-cta" aria-hidden="true"><span className="beta-cta-label">Join the Beta</span><Image className="beta-cta-icon" src="/favicon.png" alt="" width={28} height={28} unoptimized /></span>
  </Link>;
}

export function BetaRateNote() {
  const offer = useOffer();
  if (!offer.beta) return null;
  return <p className="beta-rate-note"><strong>Keep your beta rate.</strong> Join by January 8, 2027 and keep $249/month/location for the lifetime of your continuous Linkd subscription. <span>Regular price after beta: $499/month/location.</span></p>;
}
