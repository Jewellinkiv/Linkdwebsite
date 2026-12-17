"use client";
import { getAttribution } from "../../../integrations/attribution.mjs";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useOffer, BetaRateNote } from "../BetaOffer";
import { RETAILER_TERMS_VERSION } from "../../lib/trial/plan";
import { monthlyTotal, money } from "../../lib/trial/plan";
import { sendJanuaryRequest } from "../../lib/januaryRequest";
import { signupAndCheckout, SignupCheckoutError } from "../../lib/trial/signupCheckout";

const specialties = [
  ["fine-jewelry", "Fine jewelry", "Everyday favorites to exceptional pieces"],
  ["bridal", "Bridal & engagement", "Rings, milestones, and celebrations"],
  ["watches", "Watches", "Timepieces and watch services"],
  ["estate", "Estate & vintage", "Pre-owned jewelry and one-of-a-kind finds"],
  ["custom-repair", "Custom & repairs", "Design, restoration, and service work"],
  ["mixed", "A little of everything", "A full-service jewelry store"],
];
const revenues = [
  ["not-yet", "Not open yet"], ["under-500k", "Under $500,000"],
  ["500k-1m", "$500,000–$1 million"], ["1m-2m", "$1–2 million"],
  ["2m-5m", "$2–5 million"], ["over-5m", "$5 million+"],
];

export default function TrialForm({ mode = "signup", initialLocations = 1, initialJanuaryDemo = false }: {
  mode?: "signup" | "signin"; initialLocations?: number; initialJanuaryDemo?: boolean;
}) {
  const offer = useOffer();
  const [januaryDemo, setJanuaryDemo] = useState(initialJanuaryDemo);
  const demoRequestId = useRef<string | null>(null);
  const [demoRequestSent, setDemoRequestSent] = useState(false);
  const [step, setStep] = useState(1);
  const [specialty, setSpecialty] = useState("");
  const [revenue, setRevenue] = useState("");
  const [locations, setLocations] = useState(initialLocations);
  const [pending, setPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [conflict, setConflict] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);
  const checkoutKey = useRef<string | null>(null);
  const key = useRef<string | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const signup = mode === "signup";
  function goTo(next: number) {
    setStep(next);
    setError("");
    requestAnimationFrame(() => title.current?.focus());
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || accountCreated) return;
    if (signup && step < 3) { goTo(step + 1); return; }
    const values = new FormData(event.currentTarget);
    key.current ??= crypto.randomUUID();
    setPending(true);
    setError("");
    setConflict(false);
    try {
      const payload = signup ? {
        sourceUrl: window.location.href, tracking: getAttribution(),
        name: values.get("name"), storeName: values.get("storeName"),
        email: values.get("email"), password: values.get("password"), locations,
        onboarding: { specialty, ...(revenue ? { annualRevenue: revenue } : {}) },
        retailerTermsVersion: RETAILER_TERMS_VERSION, acceptRetailerTerms: values.get("acceptRetailerTerms") === "on",
        acceptTrialTerms: values.get("acceptTrialTerms") === "on", website: values.get("website"),
      } : { email: values.get("email"), password: values.get("password"), verificationCode: values.get("verificationCode") || undefined };
      if (signup) {
        if (januaryDemo && !demoRequestSent) {
          await sendJanuaryRequest({ submissionId: demoRequestId.current ||= crypto.randomUUID(), requestType: "trial-demo", name: values.get("name"), email: values.get("email"), company: values.get("storeName"), locations: String(locations), website: values.get("website"), sourceUrl: window.location.href });
          setDemoRequestSent(true);
        }
        checkoutKey.current ??= crypto.randomUUID();
        const destination = await signupAndCheckout(payload, { signup: key.current, checkout: checkoutKey.current });
        window.location.assign(destination);
        return;
      }
      const response = await fetch(`/api/trial/${mode}`, {
        method: "POST", headers: { "content-type": "application/json", "idempotency-key": key.current },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) {
        if ([400, 401, 409].includes(response.status)) key.current = null;
        setConflict(response.status === 409);
        throw new Error(result.message || "Please try again.");
      }
      window.location.assign("/account");
    } catch (err) {
      if (err instanceof SignupCheckoutError) {
        setAccountCreated(err.accountCreated);
        setConflict(err.status === 409);
        if (!err.accountCreated && [400, 401, 409].includes(err.status ?? 0)) key.current = null;
      }
      setError(err instanceof Error ? err.message : "We couldn’t connect. Please try again.");
    } finally { setPending(false); }
  }
  return <form className="trial-form" onSubmit={submit} aria-busy={pending}>
    {signup && <>
      <p className="trial-existing">Already use Linkd or JewelLink? <a href="https://pos.linkd.com/">Sign in</a></p>
      <ol className="trial-progress" aria-label="Signup progress">
        {["Your store", "Your business", "Your account"].map((label, i) => <li key={label} aria-current={step === i + 1 ? "step" : undefined} className={step >= i + 1 ? "is-reached" : ""}>
          <span>{i + 1}</span>{label}
        </li>)}
      </ol>
    </>}
    {signup && <div className="trial-demo-option"><label className="trial-check"><input type="checkbox" checked={januaryDemo} disabled={pending || demoRequestSent} onChange={event => setJanuaryDemo(event.target.checked)} /><span><strong>Also request a January demo</strong><br />Start my trial now and arrange a personal walkthrough in January 2027.</span></label>{januaryDemo && <p className="trial-fine">Your trial starts after checkout. Billing begins after 7 days unless you cancel; the January demo does not delay billing. Our team will contact you to confirm a time.</p>}{demoRequestSent && <p className="trial-fine" role="status">Your January demo request was sent. Continue to finish your trial signup.</p>}</div>}
    <p className="trial-step-caption">{signup ? `Step ${step} of 3 · Credit card required` : "Trial & subscription account"}</p>
    <h2 ref={title} tabIndex={-1}>{!signup ? "Welcome back" : step === 1 ? "What makes your store special?" : step === 2 ? "Tell us about your business" : "Let’s create your account"}</h2>
    {error && <div className="trial-error" role="alert">{error}{accountCreated && <> <Link href="/account">Continue from your account</Link>.</>}{conflict && <> <Link href="/login">Choose your sign-in option</Link> to continue with your existing account.</>}</div>}
    {signup && <fieldset hidden={step !== 1} disabled={pending || step !== 1} className="trial-fields">
      <legend className="trial-question">Choose the best fit for your jewelry business.</legend>
      <div className="trial-choice-grid">{specialties.map(([value, label, detail]) => <label className={`trial-choice ${specialty === value ? "is-selected" : ""}`} key={value}>
        <input type="radio" name="specialty" value={value} checked={specialty === value} onChange={() => setSpecialty(value)} required />
        <span><strong>{label}</strong><small>{detail}</small></span>
      </label>)}</div>
    </fieldset>}
    {signup && <fieldset hidden={step !== 2} disabled={pending || step !== 2} className="trial-fields">
      <label>How many locations do you have?
        <select aria-label="Number of locations" value={locations} onChange={e => setLocations(Number(e.target.value))}>
          {Array.from({ length: 100 }, (_, i) => <option value={i + 1} key={i}>{i + 1} {i === 0 ? "location" : "locations"}</option>)}
        </select>
      </label>
      <label>Annual business revenue <span className="trial-optional">Optional · USD across all locations</span>
        <select value={revenue} onChange={e => setRevenue(e.target.value)}>
          <option value="">Prefer not to say</option>
          {revenues.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>
      <p className="trial-fine">Every location gets the same Linkd features. Revenue does not change your price.</p>
    </fieldset>}
    <fieldset hidden={signup && step !== 3} disabled={pending || accountCreated || (signup && step !== 3)} className="trial-fields">
      {signup && <>
        <label>Your name<input name="name" autoComplete="name" required maxLength={120} placeholder="Alex Morgan" /></label>
        <label>Jewelry store name<input name="storeName" autoComplete="organization" required maxLength={160} placeholder="Your jewelry store" /></label>
      </>}
      <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@yourstore.com" /></label>
      <label>Password
        <span className="trial-password"><input name="password" type={showPassword ? "text" : "password"} autoComplete={signup ? "new-password" : "current-password"} required minLength={12} maxLength={128} placeholder={signup ? "At least 12 characters" : "Your password"} />
          <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword}>{showPassword ? "Hide" : "Show"}</button>
        </span>
      </label>
      {!signup && <label>Authenticator code <span className="trial-optional">If two-step verification is enabled</span><input name="verificationCode" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} placeholder="6-digit code" /></label>}
      {signup && <>
        <label className="trial-honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <label className="trial-check"><input type="checkbox" name="acceptRetailerTerms" required /><span>I can bind this business. I accept the <Link href="https://legal.linkd.com/#retailer-transfers" target="_blank" rel="noopener noreferrer">retailer data terms</Link>, including future updates under their notice procedure, release, indemnity and liability limits. I confirm authority for each source, format and transfer method.</span></label>
        <label className="trial-check"><input type="checkbox" name="acceptTrialTerms" required /><span>I agree to the <Link href="https://legal.linkd.com/#terms" target="_blank" rel="noopener noreferrer">Linkd Terms</Link>, including the <Link href="https://legal.linkd.com/#pos-responsibilities" target="_blank" rel="noopener noreferrer">POS accuracy, tax, accounting, and hold-harmless responsibilities</Link> and applicable <Link href="https://legal.linkd.com/#cfo-responsibilities" target="_blank" rel="noopener noreferrer">CFO financial-intelligence terms</Link>, and acknowledge the <Link href="https://legal.linkd.com/#privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</Link>. I agree to add a card before accessing Linkd. After 7 free days, my card will be charged {money(monthlyTotal(locations, offer.monthlyLocationCents))}/month for {locations} {locations === 1 ? "location" : "locations"} ({money(offer.monthlyLocationCents)}/month each), renewing monthly until I cancel. I can cancel in Manage billing before the trial ends to avoid a charge.</span></label>
      </>}
    </fieldset>
    {signup && step === 3 && <BetaRateNote />}
    {signup && <div className={step === 3 ? "trial-total" : "trial-summary"}><span>7 days free, then {locations} {locations === 1 ? "location" : "locations"}</span><strong>{money(monthlyTotal(locations, offer.monthlyLocationCents))}/month</strong><small>Card required. Cancel before the trial ends to avoid a charge.</small></div>}
    <div className="trial-form-actions">
      {signup && step > 1 && !accountCreated && <button className="trial-back" type="button" disabled={pending} onClick={() => goTo(step - 1)}>Back</button>}
      {!accountCreated && <button className="button button-primary" type="submit" disabled={pending}>{pending ? signup ? "Opening secure checkout…" : "Signing in…" : !signup ? "Sign in" : step < 3 ? "Continue" : "Continue to secure checkout"}</button>}
    </div>
    <p className="trial-fine">{signup ? <>Already started a trial? <Link href="/login">Pick up where you left off</Link>.</> : <>New to Linkd? <Link href="/start">Start your free trial</Link>. Need help? <a href="mailto:support@jewellink.com">Contact support</a>.</>}</p>
    {signup && <p className="trial-fine"><a href="/contact-team/index.html">Chat with our team or sign up for promotional texts</a></p>}
  </form>;
}
