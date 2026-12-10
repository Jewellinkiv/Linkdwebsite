"use client";
import { trackAcceptedLead } from "../../integrations/meta-pixel.mjs";

import { getAttribution } from "../../integrations/attribution.mjs";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";

const interestOptions = [
  "Linkd CFO",
  "Payment processing",
  "Receivables and accounts",
  "Repairs and services",
  "Inventory flow and control",
  "Rapid data migration",
  "Sage and QuickBooks",
  "JewelLink System",
  "Open API or custom integrations",
];

const demoFocusOptions = [
  "Full Linkd system",
  "Linkd CFO",
  "POS and checkout",
  "CRM, bridal and timepiece wishlists",
  "Payment processing",
  "Receivables management",
  "Services and inventory",
  "JewelLink System",
  "Migration planning",
];

type SubmitState = "idle" | "submitting" | "success" | "error";

export default function InquiryForm({ initialDemoMonth = "", initialDemoFocus = "Full Linkd system" }: { initialDemoMonth?: string; initialDemoFocus?: string } = {}) {
  const cfoInquiry = initialDemoFocus === "Linkd CFO";
  const salesForceId = useRef<string | null>(null);
  const [demoMonth, setDemoMonth] = useState(initialDemoMonth);
  const [selected, setSelected] = useState<string[]>(initialDemoFocus === "Linkd CFO" ? ["Linkd CFO"] : [
    "Payment processing",
    "Inventory flow and control",
  ]);
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");
  const sourcePathRef = useRef<HTMLInputElement>(null);
  const sourceUrlRef = useRef<HTMLInputElement>(null);
  const referrerRef = useRef<HTMLInputElement>(null);

  const statusCopy = useMemo(() => {
    if (submitState === "success") return message || "Your request was sent.";
    if (submitState === "error") return message || "Something went wrong.";
    return "";
  }, [message, submitState]);

  function setSourcePath() {
    if (sourcePathRef.current) {
      sourcePathRef.current.value = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    }
    if (sourceUrlRef.current) {
      sourceUrlRef.current.value = window.location.href;
    }
    if (referrerRef.current) {
      referrerRef.current.value = document.referrer;
    }
  }

  useEffect(() => {
    setSourcePath();
  }, []);

  function toggleInterest(option: string) {
    setSelected((current) =>
      current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option],
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSourcePath();
    const data = new FormData(form);

    setSubmitState("submitting");
    setMessage("");

    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      company: String(data.get("company") || ""),
      locations: String(data.get("locations") || ""),
      currentPos: String(data.get("currentPos") || ""),
      demoFocus: String(data.get("demoFocus") || ""),
      timeline: String(data.get("timeline") || ""),
      preferredContact: String(data.get("preferredContact") || ""),
      preferredTiming: [demoMonth, String(data.get("preferredTiming") || "")].filter(Boolean).join(" — "),
      notes: String(data.get("notes") || ""),
      website: String(data.get("website") || ""),
      sourcePath: String(data.get("sourcePath") || ""),
      sourceUrl: String(data.get("sourceUrl") || ""),
      referrer: String(data.get("referrer") || ""),
      interests: selected,
    };

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...payload, tracking: getAttribution(), submissionId: salesForceId.current ||= crypto.randomUUID() }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Unable to send request.");
      }

      trackAcceptedLead(response);
      salesForceId.current = null;
      form.reset();
      setDemoMonth(initialDemoMonth);
      setSourcePath();
      setSelected(initialDemoFocus === "Linkd CFO" ? ["Linkd CFO"] : ["Payment processing", "Inventory flow and control"]);
      setSubmitState("success");
      setMessage(result.message || "Your request was sent.");
    } catch (error) {
      setSubmitState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to send request. Please try again.",
      );
    }
  }

  return (
    <>
    <form
      className="inquiry-form"
      onSubmit={handleSubmit}
      aria-busy={submitState === "submitting"}
      aria-describedby="inquiry-form-intro inquiry-form-status"
    >
      <input
        className="hidden-field"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <input name="sourcePath" type="hidden" ref={sourcePathRef} readOnly />
      <input name="sourceUrl" type="hidden" ref={sourceUrlRef} readOnly />
      <input name="referrer" type="hidden" ref={referrerRef} readOnly />
      <div className="form-heading">
        <span>{cfoInquiry ? "Request a CFO walkthrough" : "Schedule a demo"}</span>
        <h3>Start with the essentials.</h3>
        <p id="inquiry-form-intro">
          {cfoInquiry ? "Tell us about your store. Our team will contact you to arrange a Linkd CFO walkthrough focused on profitability, expenses, and your reporting needs." : "Tell us about your store. Our team will contact you to confirm a time and tailor the demo to your workflows."}
        </p>
      </div>

      <p className="required-legend"><span className="required-mark">*</span> Required field</p>

      <div className="form-grid essential-form-grid">
        <label>
          <span>Name<span className="required-mark" aria-hidden="true">*</span></span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Work email<span className="required-mark" aria-hidden="true">*</span></span>
          <input
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
          />
        </label>
        <label>
          <span>Phone<span className="required-mark" aria-hidden="true">*</span></span>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
          />
        </label>
        <label>
          <span>Store or company<span className="required-mark" aria-hidden="true">*</span></span>
          <input name="company" autoComplete="organization" required />
        </label>
        <label>
          <span>Locations<span className="required-mark" aria-hidden="true">*</span></span>
          <select name="locations" defaultValue="" required>
            <option value="" disabled>
              Select
            </option>
            <option>1 location</option>
            <option>2-3 locations</option>
            <option>4-9 locations</option>
            <option>10+ locations</option>
          </select>
        </label>
        <label>
          Main focus
          <select name="demoFocus" defaultValue={initialDemoFocus}>
            {demoFocusOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>

      <label>
        Preferred demo month
        <select name="demoMonth" value={demoMonth} onChange={(event) => setDemoMonth(event.target.value)}>
          <option value="">Choose a month (optional)</option>
          <option value="January 2027">January 2027 — after the holiday rush</option>
          <option value="December 2026">December 2026 — sooner works for me</option>
          <option value="Another time">Another time — please contact me</option>
        </select>
      </label>
      {demoMonth === "January 2027" && <p className="form-consent">Our team will contact you to confirm a January 2027 demo time.</p>}
      <label>
        Preferred demo days, times and time zone
        <input name="preferredTiming" maxLength={250} placeholder="e.g. Tuesday afternoons, Central Time" />
      </label>
      <p className="form-consent">This is a demo request, not a confirmed appointment. No credit card is needed. Requesting a demo does not start your trial or billing.</p>

      <details className="form-details">
        <summary>Add migration, timeline, or integration details</summary>
        <div className="form-grid">
          <label>
            Current POS
            <input name="currentPos" placeholder="EDGE, Lightspeed, custom, etc." />
          </label>
          <label>
            Timeline
            <select name="timeline" defaultValue="Exploring">
              <option>Exploring</option>
              <option>0-90 days</option>
              <option>3-6 months</option>
              <option>6+ months</option>
            </select>
          </label>
          <label>
            Preferred contact
            <select name="preferredContact" defaultValue="Email">
              <option>Email</option>
              <option>Phone</option>
              <option>Text</option>
            </select>
          </label>
        </div>

        <fieldset>
          <legend>Areas of interest</legend>
          <div className="interest-grid">
            {interestOptions.map((option) => (
              <label className="check-option" key={option}>
                <input
                  name="interests"
                  type="checkbox"
                  value={option}
                  checked={selected.includes(option)}
                  onChange={() => toggleInterest(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label>
          What should we know?
          <textarea
            name="notes"
            rows={4}
            placeholder="Tell us about inventory security, accounting, migration, multi-store needs, or demo timing."
          />
        </label>
      </details>

      <button
        className="button button-primary form-submit"
        type="submit"
        disabled={submitState === "submitting"}
      >
        {submitState === "submitting" ? "Sending..." : cfoInquiry ? "Request my CFO walkthrough" : demoMonth === "January 2027" ? "Request my January demo" : "Book a Demo"}
      </button>

      <p className="form-consent">
        By submitting, you agree that Linkd may contact you about this request.
        Your information is used to prepare and follow up on the demo.
      </p>

      <p
        className={`form-status ${submitState} ${statusCopy ? "" : "is-empty"}`}
        id="inquiry-form-status"
        role={submitState === "error" ? "alert" : "status"}
        aria-live={submitState === "error" ? "assertive" : "polite"}
      >
        {statusCopy}
      </p>
      <p className="form-consent"><a href="/contact-team/index.html">Chat with our team and manage text sign-up</a></p>
    </form>
    <div data-command-signup />
    </>
  );
}
