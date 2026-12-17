/** Offer closes Wednesday, January 6, 2027 at 1 p.m. Eastern Standard Time. */
export const BETA_START = Date.parse("2026-11-28T00:00:00-06:00");
export const BETA_CLOSE = Date.parse("2027-01-06T13:00:00-05:00");
export const LINKD_PLAN = { key: "linkd-jewelry-monthly", currency: "usd", monthlyLocationCents: 49900, trialDays: 7 } as const;
export function planAt(now: number = Date.now()) {
  const beta = now >= BETA_START && now < BETA_CLOSE;
  return { ...LINKD_PLAN, beta, monthlyLocationCents: LINKD_PLAN.monthlyLocationCents };
}
export function monthlyTotal(locations: number, cents: number = planAt().monthlyLocationCents) {
  if (!Number.isSafeInteger(locations) || locations < 1 || locations > 100) throw new RangeError("Choose between 1 and 100 locations.");
  return cents * locations;
}
export function money(cents: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(cents / 100);
}

export const RETAILER_TERMS_VERSION = "2026-12-17-r3";
