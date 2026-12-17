import assert from "node:assert/strict";
import test from "node:test";
import {
  trialRequest,
  trialConfig,
  validateTrialBody,
  publicAccount,
  safeWorkspaceUrl,
  boundedText,
  TrialError,
  TRIAL_COOKIE,
  type TrialAction,
} from "../app/lib/trial/gateway.ts";
import { monthlyTotal, planAt, BETA_START, BETA_CLOSE } from "../app/lib/trial/plan.ts";
const env = {
  LINKD_TRIAL_API_URL: "https://pos.linkd.com/api/website-trials/v1",
  LINKD_TRIAL_API_KEY: "synthetic-gateway-key-not-a-real-credential",
  NODE_ENV: "production",
};
const session = "synthetic-session-for-local-tests-only-000000000000";
const signup = {
  name: "Demo Owner",
  storeName: "Synthetic Jewelers",
  email: "owner@example.invalid",
  password: "synthetic-test-password",
  locations: 2,
  acceptRetailerTerms: true, retailerTermsVersion: "2026-12-17-r3", acceptTrialTerms: true,
};
const account = {
  name: "Demo Owner",
  storeName: "Synthetic Jewelers",
  locations: 2,
  monthlyLocationCents: 24900,
  trialEndsAt: new Date(Date.now() + 3 * 86400000).toISOString(),
  status: "trialing",
  workspaceUrl: "https://practice.linkd.com/help/training",
  checkoutAvailable: true,
  portalAvailable: false,
};
function req(action: TrialAction, body: unknown = {}, extra: HeadersInit = {}) {
  return new Request(`https://linkd.com/api/trial/${action}`, {
    method: action === "session" ? "GET" : "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://linkd.com",
      cookie: `${TRIAL_COOKIE}=${session}`,
      "idempotency-key": "12345678-1234-4234-a234-123456789abc",
      ...extra,
    },
    body: action === "session" ? undefined : JSON.stringify(body),
  });
}
const success: typeof fetch = async () =>
  Response.json({
    account,
    sessionToken: session,
    sessionExpiresAt: new Date(Date.now() + 7 * 86400000).toISOString(),
  });
const rejectsStatus = (promise: Promise<unknown>, status: number) =>
  assert.rejects(
    promise,
    (e: unknown) => e instanceof TrialError && e.status === status,
  );

const salesEnv = { ...env, SALES_FORCE_ENABLED: "true", SALES_FORCE_SIGNING_KEY: "test-only-signing-secret-32-characters" };
test("consented signup sends a deduplicated Lead after CRM acceptance, before provisioning", async () => {
  const calls: string[] = [];
  await trialRequest("signup", req("signup", signup, {
    cookie: "linkd-advertising-choice-v1=allow", "user-agent": "Test browser", "cf-connecting-ip": "192.0.2.1",
  }), { ...salesEnv, META_CONVERSIONS_ACCESS_TOKEN: "test-only" }, async (url, init) => {
    calls.push(String(url));
    if (String(url).startsWith("https://sales.linkd.com/")) return Response.json({ id: "test-record" });
    if (String(url).startsWith("https://graph.facebook.com/")) {
      const data = JSON.parse(String(init?.body)).data[0];
      assert.equal(data.event_name, "Lead");
      assert.equal(data.event_id, "trial-signup:12345678-1234-4234-a234-123456789abc");
      assert.equal(data.event_source_url, "https://linkd.com/start");
      assert.doesNotMatch(String(init?.body), /owner@example|password|Synthetic|Demo Owner|StartTrial/);
      // Advertising failure must not block account provisioning.
      return Response.json({ error: "Unavailable" }, { status: 503 });
    }
    return success(url, init);
  });
  assert.deepEqual(calls, ["https://sales.linkd.com/api/webhooks/websites/linkd", "https://graph.facebook.com/v25.0/1129846359674735/events", env.LINKD_TRIAL_API_URL + "/signup"]);
});
test("CRM rejection cannot produce an advertising conversion or provision an account", async () => {
  const calls: string[] = [];
  await rejectsStatus(trialRequest("signup", req("signup", signup, {
    cookie: "linkd-advertising-choice-v1=allow", "user-agent": "Test browser", "cf-connecting-ip": "192.0.2.1",
  }), { ...salesEnv, META_CONVERSIONS_ACCESS_TOKEN: "test-only" }, async (url) => {
    calls.push(String(url)); return new Response(null, { status: 503 });
  }), 503);
  assert.ok(calls.length > 0);
  assert.ok(calls.every(url => url === "https://sales.linkd.com/api/webhooks/websites/linkd"));
});
test("validated signup interest reaches sales before provisioning without passwords or false trial claims", async () => {
  const leads: Record<string, unknown>[] = [];
  for (let attempt = 0; attempt < 2; attempt++) {
    const calls: string[] = [];
    await trialRequest("signup", req("signup", { ...signup,
      sourceUrl: "https://linkd.com/start?token=private",
      tracking: {utm_source:"instagram",utm_campaign:"launch",password:"private"},
    }), salesEnv, async (url, init) => {
      calls.push(String(url));
      if (String(url).startsWith("https://sales.linkd.com/")) {
        const lead = JSON.parse(String(init?.body)); leads.push(lead);
        assert.equal(lead.email, signup.email);
        assert.equal(lead.company, signup.storeName);
        assert.equal(lead.tracking.utm_source, "instagram");
        assert.match(lead.form, /checkout not confirmed/);
        assert.doesNotMatch(String(init?.body), /synthetic-test-password|private|password|acceptTrialTerms/);
        return Response.json({ok:true,id:"same-lead",duplicate:attempt>0});
      }
      return success(url,init);
    });
    assert.deepEqual(calls,["https://sales.linkd.com/api/webhooks/websites/linkd",`${env.LINKD_TRIAL_API_URL}/signup`]);
  }
  assert.equal(leads[0].submissionId, leads[1].submissionId);
});
test("a failed sales handoff prevents provisioning and invalid signup never enters sales", async () => {
  let upstream=0, sales=0;
  const unavailable: typeof fetch = async url => {
    if(String(url).startsWith("https://sales.linkd.com/")){sales++;return new Response(null,{status:503});}
    upstream++;return success(url);
  };
  await rejectsStatus(trialRequest("signup",req("signup",signup),salesEnv,unavailable),503);
  assert.equal(sales,3);assert.equal(upstream,0);
  sales=0;
  await rejectsStatus(trialRequest("signup",req("signup",{...signup,acceptTrialTerms:false}),salesEnv,unavailable),400);
  assert.equal(sales,0);assert.equal(upstream,0);
});

test("pricing uses integer cents and rejects invalid location counts", () => {
  assert.equal(monthlyTotal(1, 24900), 24900);
  assert.equal(monthlyTotal(2, 24900), 49800);
  assert.equal(monthlyTotal(100, 24900), 2490000);
  for (const n of [0, -1, 1.1, 101, NaN, Infinity])
    assert.throws(() => monthlyTotal(n));
});
test("signup pins approved terms and never trusts browser pricing or trial length", () => {
  const body = validateTrialBody("signup", {
    ...signup,
    monthlyLocationCents: 1,
    trialDays: 365,
    plan: "free",
    currency: "eur",
    email: " OWNER@EXAMPLE.INVALID ",
  }, BETA_START);
  assert.deepEqual(body, {
    ...signup,
    email: "owner@example.invalid",
    plan: "linkd-jewelry-monthly",
    trialDays: 7,
    monthlyLocationCents: 49900,
    currency: "usd",
  });
});
test("signup requires valid fields, whole locations, and explicit trial acknowledgement", () => {
  for (const data of [
    { ...signup, locations: 0 },
    { ...signup, locations: 1.5 },
    { ...signup, locations: "2" },
    { ...signup, acceptTrialTerms: false },
    { ...signup, name: "" },
    { ...signup, email: "invalid" },
    { ...signup, password: "short" },
    { ...signup, website: "bot" },
    null,
    [],
  ])
    assert.throws(() => validateTrialBody("signup", data));
});
test("checkout requires a separate choice to subscribe and does not accept client quantity", () => {
  assert.throws(() =>
    validateTrialBody("checkout", { acceptSubscription: false }),
  );
  assert.deepEqual(
    validateTrialBody("checkout", {
      acceptSubscription: true,
      locations: 99,
      amount: 1,
    }),
    {
      acceptSubscription: true,
    },
  );
});
test("missing configuration does not create a synthetic success or call an upstream", async () => {
  let calls = 0;
  await rejectsStatus(
    trialRequest("signup", req("signup", signup), {}, async () => {
      calls++;
      return success("https://unused.invalid");
    }),
    503,
  );
  assert.equal(calls, 0);
});
test("production account authority is constrained to Linkd", () => {
  for (const url of [
    "https://evil.invalid",
    "http://pos.linkd.com",
    "https://pos.linkd.com.evil.invalid",
    "https://secret@pos.linkd.com",
    "https://pos.linkd.com/api?token=secret",
  ])
    assert.throws(() => trialConfig({ ...env, LINKD_TRIAL_API_URL: url }));
});
test("cross-origin mutation and non-JSON requests are denied before forwarding", async () => {
  await rejectsStatus(
    trialRequest(
      "signup",
      req("signup", signup, { origin: "https://evil.invalid" }),
      env,
      success,
    ),
    403,
  );
  await rejectsStatus(
    trialRequest(
      "signup",
      req("signup", signup, { "content-type": "text/plain" }),
      env,
      success,
    ),
    415,
  );
});
test("all protected actions require the server session", async () => {
  for (const action of ["session", "checkout", "portal", "signout"] as const)
    await rejectsStatus(
      trialRequest(
        action,
        req(action, { acceptSubscription: true }, { cookie: "" }),
        env,
        success,
      ),
      401,
    );
});
test("signup and checkout require stable idempotency keys", async () => {
  for (const action of ["signup", "checkout"] as const)
    await rejectsStatus(
      trialRequest(
        action,
        req(
          action,
          action === "signup" ? signup : { acceptSubscription: true },
          { "idempotency-key": "" },
        ),
        env,
        success,
      ),
      400,
    );
});
test("confirmed signup exposes only public account fields, keeping tokens server-side", async () => {
  let call: RequestInit | undefined;
  const result = await trialRequest(
    "signup",
    req("signup", signup),
    env,
    async (url, options) => {
      assert.equal(url, `${env.LINKD_TRIAL_API_URL}/signup`);
      call = options;
      return Response.json({
        account: {
          ...account,
          secret: "never-return-this",
          organizationId: "hidden",
        },
        sessionToken: session,
        sessionExpiresAt: new Date(Date.now() + 3600000).toISOString(),
      });
    },
  );
  assert.equal(
    (call?.headers as Record<string, string>)["idempotency-key"],
    "12345678-1234-4234-a234-123456789abc",
  );
  assert.equal(call?.redirect, "manual");
  assert.equal(call?.cache, "no-store");
  assert.doesNotMatch(
    JSON.stringify(result.body),
    /session|never-return-this|organizationId/,
  );
  assert.equal(result.session?.token, session);
});
test("checkout permits only Stripe checkout URLs", async () => {
  const result = await trialRequest(
    "checkout",
    req("checkout", { acceptSubscription: true }),
    env,
    async () =>
      Response.json({
        url: "https://checkout.stripe.com/c/pay/cs_test_synthetic",
      }),
  );
  assert.equal(
    result.body.url,
    "https://checkout.stripe.com/c/pay/cs_test_synthetic",
  );
  for (const url of [
    "https://evil.invalid/checkout",
    "https://checkout.stripe.com.evil.invalid",
    "https://user:pass@checkout.stripe.com",
    "http://checkout.stripe.com",
    "https://billing.stripe.com/p/session",
  ])
    await rejectsStatus(
      trialRequest(
        "checkout",
        req("checkout", { acceptSubscription: true }),
        env,
        async () => Response.json({ url }),
      ),
      502,
    );
});
test("billing portal permits only Stripe billing URLs", async () => {
  const result = await trialRequest("portal", req("portal"), env, async () =>
    Response.json({ url: "https://billing.stripe.com/p/session/synthetic" }),
  );
  assert.equal(
    result.body.url,
    "https://billing.stripe.com/p/session/synthetic",
  );
});
test("network and provider errors do not expose sensitive details", async () => {
  await assert.rejects(
    trialRequest("signin", req("signin", signup), env, async () => {
      throw new Error("secret connection detail");
    }),
    (e: unknown) =>
      e instanceof TrialError &&
      e.status === 503 &&
      !e.message.includes("secret"),
  );
  await assert.rejects(
    trialRequest("signin", req("signin", signup), env, async () =>
      Response.json({ secret: "private" }, { status: 500 }),
    ),
    (e: unknown) =>
      e instanceof TrialError &&
      e.status === 503 &&
      !e.message.includes("private"),
  );
});
test("expiry never resets on load and expired accounts have no workspace link", () => {
  const trialEndsAt = "2020-01-01T00:00:00.000Z";
  const data = publicAccount({ ...account, trialEndsAt });
  assert.equal(data.trialEndsAt, trialEndsAt);
  assert.equal(data.status, "expired");
  assert.equal(data.workspaceUrl, null);
});
test("active subscriptions cannot create a second checkout", () => {
  assert.equal(
    publicAccount({ ...account, status: "active" }).checkoutAvailable,
    false,
  );
  assert.equal(
    publicAccount({ ...account, status: "past_due" }).checkoutAvailable,
    false,
  );
});
test("workspace destinations are credential-free and first-party", () => {
  for (const url of [
    "https://evil.invalid",
    "javascript:alert(1)",
    "https://pos.linkd.com?token=secret",
    "https://pos.linkd.com#token=secret",
    "https://pos.linkd.com:8443",
  ])
    assert.throws(() => safeWorkspaceUrl(url));
  assert.equal(
    safeWorkspaceUrl("https://pos.linkd.com/"),
    "https://pos.linkd.com/",
  );
});
test("account responses reject bad dates, unsafe quantities and invalid sessions", async () => {
  for (const data of [
    { ...account, locations: 0 },
    { ...account, trialEndsAt: "invalid" },
    { ...account, status: "anything" },
  ])
    assert.throws(() => publicAccount(data));
  await rejectsStatus(
    trialRequest("signup", req("signup", signup), env, async () =>
      Response.json({
        account,
        sessionToken: "bad; cookie",
        sessionExpiresAt: "invalid",
      }),
    ),
    502,
  );
});
test("large request streams are capped", async () => {
  const stream = new ReadableStream<Uint8Array>({
    start(c) {
      c.enqueue(new Uint8Array(20_000));
      c.close();
    },
  });
  await rejectsStatus(boundedText(stream), 413);
});
test("unknown upstream rate limits and auth failures preserve safe status", async () => {
  await rejectsStatus(
    trialRequest(
      "signin",
      req("signin", signup),
      env,
      async () => new Response("private", { status: 429 }),
    ),
    429,
  );
  await rejectsStatus(
    trialRequest(
      "signin",
      req("signin", signup),
      env,
      async () => new Response("private", { status: 401 }),
    ),
    401,
  );
});
test("signout confirms revocation before clearing browser credentials", async () => {
  const result = await trialRequest("signout", req("signout"), env, async () =>
    Response.json({ ok: true }),
  );
  assert.equal(result.clearCookie, true);
});

test("signup forwards only validated optional business details", () => {
  const input = { name: "Owner", storeName: "Synthetic Jeweler", email: "owner@example.test", password: "Local-Test-Password!", locations: 2, acceptRetailerTerms: true, retailerTermsVersion: "2026-12-17-r3", acceptTrialTerms: true };
  const bridal = validateTrialBody("signup", { ...input, onboarding: { specialty: "bridal", annualRevenue: "1m-2m", price: 1 } });
  assert.ok("onboarding" in bridal);
  assert.deepEqual(bridal.onboarding, { specialty: "bridal", annualRevenue: "1m-2m" });
  const mixed = validateTrialBody("signup", { ...input, onboarding: { specialty: "mixed" } });
  assert.ok("onboarding" in mixed);
  assert.deepEqual(mixed.onboarding, { specialty: "mixed" });
  assert.throws(() => validateTrialBody("signup", { ...input, onboarding: { specialty: "unknown" } }));
  assert.throws(() => validateTrialBody("signup", { ...input, onboarding: { specialty: ["mixed"] } }));
  assert.throws(() => validateTrialBody("signup", { ...input, onboarding: { specialty: "mixed", annualRevenue: "unknown" } }));
});


test("beta enrollment closes in Central time without inventing a higher regular rate", () => {
  assert.equal(planAt(BETA_CLOSE - 1).beta, true);
  assert.equal(planAt(BETA_CLOSE).beta, false);
  assert.equal(planAt(BETA_START - 1).monthlyLocationCents, 49900);
  assert.equal(planAt(BETA_START).monthlyLocationCents, 49900);
  assert.equal(planAt(BETA_CLOSE - 1).monthlyLocationCents, 49900);
  assert.equal(planAt(BETA_CLOSE).monthlyLocationCents, 49900);
  const closed = validateTrialBody("signup", signup, BETA_CLOSE);
  assert.ok("monthlyLocationCents" in closed);
  assert.equal(closed.monthlyLocationCents, 49900);
});
test("account pricing is authoritative and invalid or absent rates fail closed", () => {
  assert.equal(publicAccount({ ...account, monthlyLocationCents: 49900 }).monthlyLocationCents, 49900);
  assert.equal(publicAccount(account).monthlyLocationCents, 24900);
  for (const monthlyLocationCents of [undefined, null, 0, 1, "24900"])
    assert.throws(() => publicAccount({ ...account, monthlyLocationCents }));
});


test("pending card setup cannot expose a workspace or a running trial", () => {
  const pending = publicAccount({ ...account, status: "card_required", trialEndsAt: null, workspaceUrl: "https://pos.linkd.com/login", checkoutAvailable: true });
  assert.equal(pending.status, "card_required");
  assert.equal(pending.workspaceUrl, null);
  assert.equal(pending.trialEndsAt, null);
  assert.equal(pending.checkoutAvailable, true);
  assert.throws(() => publicAccount({ ...account, status: "trialing", trialEndsAt: null }));
});

test("account display uses the enrolled trial length, including legacy enrollments", () => {
  assert.equal(publicAccount({...account, trialDays:7}).trialDays,7);
  assert.equal(publicAccount({...account, trialDays:3}).trialDays,3);
  assert.equal(publicAccount(account).trialDays,3);
  assert.throws(()=>publicAccount({...account, trialDays:30}));
});

test("business terms require fresh consent independent of billing", () => {
  for (const patch of [{acceptRetailerTerms: false}, {retailerTermsVersion: "stale"}, {acceptRetailerTerms: undefined}]) {
    assert.throws(() => validateTrialBody("signup", {...signup, ...patch}), /retailer data terms/);
  }
});
