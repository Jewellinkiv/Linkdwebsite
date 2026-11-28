export class SignupCheckoutError extends Error {
  readonly accountCreated: boolean;
  readonly status?: number;
  constructor(message: string, accountCreated: boolean, status?: number) {
    super(message);
    this.name = "SignupCheckoutError";
    this.accountCreated = accountCreated;
    this.status = status;
  }
}

export async function signupAndCheckout(
  payload: Record<string, unknown>,
  keys: { signup: string; checkout: string },
  send: typeof fetch = fetch,
): Promise<string> {
  if (payload.acceptTrialTerms !== true)
    throw new SignupCheckoutError("Confirm the trial and monthly subscription terms to continue.", false, 400);
  let created = false;
  try {
    const signup = await send("/api/trial/signup", {
      method: "POST", headers: { "content-type": "application/json", "idempotency-key": keys.signup },
      body: JSON.stringify(payload),
    });
    const account = await signup.json();
    if (!signup.ok) throw new SignupCheckoutError(account.message || "Please try again.", false, signup.status);
    created = true;
    // Existing completed signup retries must never start a second subscription.
    if (account.account?.status !== "card_required" || account.account?.checkoutAvailable !== true) return "/account";
    const checkout = await send("/api/trial/checkout", {
      method: "POST", headers: { "content-type": "application/json", "idempotency-key": keys.checkout },
      body: JSON.stringify({ acceptSubscription: true }),
    });
    const result = await checkout.json();
    if (!checkout.ok) throw new SignupCheckoutError(result.message || "Secure checkout could not be opened.", true, checkout.status);
    const url = new URL(result.url);
    if (url.protocol !== "https:" || url.hostname !== "checkout.stripe.com" || url.username || url.password)
      throw new Error("Invalid checkout destination");
    return url.toString();
  } catch (error) {
    if (error instanceof SignupCheckoutError) throw error;
    throw new SignupCheckoutError(created ? "Your account is ready, but secure checkout could not be opened. Continue from your account to try again." : "We couldn’t connect. Please try again.", created);
  }
}
