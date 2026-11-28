"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import type { TrialAccount } from "../lib/trial/gateway";
import { monthlyTotal, money } from "../lib/trial/plan";

export default function Account() {
  const [account, setAccount] = useState<TrialAccount | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [clock, setClock] = useState(() => Date.now());
  const checkoutKey = useRef<string | null>(null);
  const refreshing = useRef(false);
  const refresh = useCallback(async () => {
    if (refreshing.current) return;
    refreshing.current = true;
    try {
      const response = await fetch("/api/trial/session", { cache: "no-store" });
      if (response.status === 401) {
        setAccount(null);
        window.location.replace("/login");
        return;
      }
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.message || "Your account could not be loaded.");
      setAccount(data.account);
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setLoading(false);
      refreshing.current = false;
    }
  }, []);
  useEffect(() => {
    // The state changes inside refresh follow its asynchronous network request.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refresh();
    const onVisibility = () => {
      if (document.visibilityState === "visible") void refresh();
    };
    const timer = setInterval(() => {
      setClock(Date.now());
      if (document.visibilityState === "visible") void refresh();
    }, 15_000);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [refresh]);
  async function act(action: "checkout" | "portal" | "signout") {
    if (pending) return;
    setPending(true);
    setError("");
    checkoutKey.current ??= crypto.randomUUID();
    try {
      const response = await fetch(`/api/trial/${action}`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "idempotency-key": checkoutKey.current,
        },
        body: JSON.stringify(
          action === "checkout" ? { acceptSubscription: accepted } : {},
        ),
      });
      if (response.status === 401) {
        setAccount(null);
        window.location.replace("/login");
        return;
      }
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Please try again.");
      window.location.assign(action === "signout" ? "/login" : data.url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Please try again.");
    } finally {
      setPending(false);
    }
  }
  const expired =
    account?.status === "expired" ||
    (account?.status === "trialing" &&
      Date.parse(account.trialEndsAt!) <= clock);
  const canOpen =
    account &&
    !expired &&
    ["active", "trialing"].includes(account.status) &&
    account.workspaceUrl;
  return (
    <main className="premier-page trial-layout">
      <SiteHeader />
      <div className="trial-content">
      <div className="trial-account-header">
        <div>
          <p className="eyebrow">Your Linkd account</p>
          <h1>{account?.storeName || "Welcome to Linkd"}</h1>
        </div>
        {account && (
          <div className="account-actions">
            <button disabled={pending} onClick={() => void act("signout")}>
              Sign out
            </button>
          </div>
        )}
      </div>
      {loading && <p role="status">Loading your account…</p>}
      {error && (
        <div className="trial-error" role="alert">
          {error}{" "}
          <button onClick={() => void refresh()} disabled={pending}>
            Try again
          </button>
        </div>
      )}
      {account && (
        <>
          <section className="account-panel">
            <p className="account-label">
              {expired
                ? "Trial complete"
                : account.status === "trialing"
                  ? "Your three-day trial"
                  : account.status.replaceAll("_", " ")}
            </p>
            <h2>
              {expired
                ? "Ready for your next chapter?"
                : account.status === "active"
                  ? "Your store is ready to continue."
                  : account.status === "trialing"
                    ? "Make yourself at home."
                    : account.status === "card_required"
                      ? "Add your card to start your free trial."
                      : "Let’s get your subscription back on track."}
            </h2>
            <p>
              {expired
                ? "Your free trial has ended. Choose a subscription to continue."
                : account.status === "trialing"
                  ? `Your trial ends ${new Date(account.trialEndsAt!).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}. Your subscription then renews at ${money(monthlyTotal(account.locations, account.monthlyLocationCents))}/month unless you cancel in Manage billing.`
                  : account.status === "card_required"
                    ? "Your store stays locked until Stripe confirms your card. Your three free days start after secure checkout."
                    : "Manage your Linkd subscription and store access here."}
            </p>
            {canOpen && (
              <a className="button button-primary" href={account.workspaceUrl!}>
                Open your store
              </a>
            )}
            {!canOpen && !expired && account.status === "trialing" && (
              <p role="status">
                Your store is being prepared. Refresh to check its status.
              </p>
            )}
            <p className="account-meta">
              {account.locations}{" "}
              {account.locations === 1 ? "location" : "locations"} ·{" "}
              {money(monthlyTotal(account.locations, account.monthlyLocationCents))}/month
            </p>
          </section>
          <section className="account-panel">
            <h2>
              {account.portalAvailable
                ? "Manage your subscription"
                : account.status === "card_required" ? "Start your three-day free trial" : "Continue with Linkd"}
            </h2>
            <p>
              {money(account.monthlyLocationCents)} per month per location. Connected services and payment
              processing may have separate fees.
            </p>
            {account.checkoutAvailable && (
              <>
                <label
                  className="trial-check"
                  style={{
                    display: "flex",
                    gap: 10,
                    alignItems: "flex-start",
                    fontSize: 14,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={accepted}
                    onChange={(e) => setAccepted(e.target.checked)}
                    style={{ marginTop: 5 }}
                  />
                  <span>
                    I choose a recurring subscription at{" "}
                    {money(monthlyTotal(account.locations, account.monthlyLocationCents))}/month for{" "}
                    {account.locations}{" "}
                    {account.locations === 1 ? "location" : "locations"}. My card is required before access. My subscription starts after three free days unless I cancel in Manage billing. I’ll review and confirm these terms in Stripe.
                  </span>
                </label>
                <button
                  className="button button-primary"
                  disabled={pending || !accepted}
                  onClick={() => void act("checkout")}
                >
                  {pending
                    ? "Opening secure checkout…"
                    : "Continue to secure checkout"}
                </button>
              </>
            )}
            {account.portalAvailable && (
              <button
                className="button button-primary"
                disabled={pending}
                onClick={() => void act("portal")}
              >
                Manage billing
              </button>
            )}
            {!account.checkoutAvailable && !account.portalAvailable && (
              <p>
                Online billing is not available for this account yet.{" "}
                <Link className="trial-text-link" href="/#early-access">
                  Contact the Linkd team
                </Link>{" "}
                to continue.
              </p>
            )}
          </section>
        </>
      )}
      </div>
      <SiteFooter />
    </main>
  );
}
