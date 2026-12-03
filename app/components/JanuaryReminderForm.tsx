"use client";
import { useRef, useState, type FormEvent } from "react";
import { sendJanuaryRequest } from "../lib/januaryRequest";

export default function JanuaryReminderForm({ onboarding = false }: { onboarding?: boolean }) {
  const salesForceId = useRef<string | null>(null);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "pending" || status === "success") return;
    const data = new FormData(event.currentTarget);
    setStatus("pending");
    try {
      setMessage(await sendJanuaryRequest({ submissionId: salesForceId.current ||= crypto.randomUUID(), requestType: onboarding ? "onboarding" : "reminder", name: data.get("name"), email: data.get("email"), company: data.get("company"), website: data.get("website"), sourceUrl: window.location.href }));
      setStatus("success");
    } catch (error) { setStatus("error"); setMessage(error instanceof Error ? error.message : "Please try again."); }
  }
  return <form className="inquiry-form" onSubmit={submit} aria-busy={status === "pending"}>
    <div className="form-heading"><span>{onboarding ? "Priority onboarding" : "January reminder"}</span><h3>{onboarding ? "Save your place. Decide in January." : "Pick this up after the holidays."}</h3><p>{onboarding ? "Join the onboarding list for a personal conversation about your store, migration and timing in January 2027." : "Leave your details and our team will email you in January 2027."}</p></div>
    <fieldset disabled={status === "pending" || status === "success"} style={{border: 0, padding: 0, margin: 0, display: "grid", gap: 18}}>
      <label>Your name<input name="name" autoComplete="name" required maxLength={120} /></label>
      <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      <label>Store or company<input name="company" autoComplete="organization" required maxLength={160} /></label>
      <input className="hidden-field" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="form-consent">{onboarding ? "No card or commitment. This request does not start a trial or billing. Our team will confirm your onboarding plan and timing with you." : "No credit card, trial, subscription, or demo booking. By submitting, you ask Linkd to email you in January about getting started."}</p>
      <button type="submit" className="button button-primary">{status === "pending" ? "Saving…" : status === "success" ? "Request received" : onboarding ? "Save my onboarding spot" : "Remind me in January"}</button>
    </fieldset>
    {message && <p className={`form-status ${status}`} role={status === "error" ? "alert" : "status"}>{message}</p>}
  </form>;
}
