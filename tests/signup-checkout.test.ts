import test from "node:test";
import assert from "node:assert/strict";
import { signupAndCheckout, SignupCheckoutError } from "../app/lib/trial/signupCheckout.ts";
const keys = { signup: "11111111-1111-4111-a111-111111111111", checkout: "22222222-2222-4222-a222-222222222222" };
const payload = { email: "synthetic@example.invalid", acceptTrialTerms: true };
const pending = () => Response.json({ account: { status: "card_required", checkoutAvailable: true } });
test("consented signup establishes a session before requesting secure checkout with its own retry key", async () => {
  const calls: { url: string; init?: RequestInit }[] = [];
  const destination = await signupAndCheckout(payload, keys, async (url, init) => {
    calls.push({ url: String(url), init });
    return calls.length === 1 ? pending() : Response.json({ url: "https://checkout.stripe.com/c/pay/cs_test_synthetic" });
  });
  assert.equal(destination, "https://checkout.stripe.com/c/pay/cs_test_synthetic");
  assert.deepEqual(calls.map(x => x.url), ["/api/trial/signup", "/api/trial/checkout"]);
  assert.equal(new Headers(calls[0].init?.headers).get("idempotency-key"), keys.signup);
  assert.equal(new Headers(calls[1].init?.headers).get("idempotency-key"), keys.checkout);
  assert.deepEqual(JSON.parse(String(calls[1].init?.body)), { acceptSubscription: true });
});
test("unchecked consent cannot create an account or checkout", async () => {
  let calls = 0;
  await assert.rejects(signupAndCheckout({ ...payload, acceptTrialTerms: false }, keys, async () => { calls++; return pending(); }), (e: unknown) => e instanceof SignupCheckoutError && !e.accountCreated);
  assert.equal(calls, 0);
});
test("existing or active accounts never start another checkout", async () => {
  let calls = 0;
  assert.equal(await signupAndCheckout(payload, keys, async () => { calls++; return Response.json({ account: { status: "active", checkoutAvailable: false } }); }), "/account");
  assert.equal(calls, 1);
});
test("signup conflict preserves existing-account recovery and never requests checkout", async () => {
  let calls = 0;
  await assert.rejects(signupAndCheckout(payload, keys, async () => { calls++; return Response.json({ message: "Sign in" }, { status: 409 }); }), (e: unknown) => e instanceof SignupCheckoutError && !e.accountCreated && e.status === 409);
  assert.equal(calls, 1);
});
test("checkout failure explicitly preserves the created account for recovery", async () => {
  let calls = 0;
  await assert.rejects(signupAndCheckout(payload, keys, async () => ++calls === 1 ? pending() : Response.json({ message: "Try later" }, { status: 503 })), (e: unknown) => e instanceof SignupCheckoutError && e.accountCreated);
});
test("checkout recovery rejects foreign or credential-bearing destinations", async () => {
  for (const url of ["https://evil.invalid/checkout", "https://checkout.stripe.com.evil.invalid", "https://secret@checkout.stripe.com", "http://checkout.stripe.com"]) {
    let calls = 0;
    await assert.rejects(signupAndCheckout(payload, keys, async () => ++calls === 1 ? pending() : Response.json({ url })), (e: unknown) => e instanceof SignupCheckoutError && e.accountCreated);
  }
});
