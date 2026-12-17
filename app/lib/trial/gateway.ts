import { RETAILER_TERMS_VERSION, LINKD_PLAN, monthlyTotal, planAt } from "./plan.ts";
import { deliverIntake, normalizeIntake } from "../../../integrations/sales-force.mjs";

import { sendMetaEvent } from "../../../integrations/meta-conversions.mjs";

export const TRIAL_COOKIE = "linkd_trial_session";
const MAX_BODY = 16_384;
const MAX_RESPONSE = 32_768;
const AUTH_ACTIONS = new Set(["session", "signout", "checkout", "portal"]);
export type TrialAction =
  | "signup"
  | "signin"
  | "session"
  | "signout"
  | "checkout"
  | "portal";
export type TrialAccount = {
  name: string;
  storeName: string;
  locations: number;
  monthlyLocationCents: number;
  trialDays: number;
  trialEndsAt: string | null;
  status: "card_required" | "trialing" | "expired" | "active" | "past_due" | "canceled";
  workspaceUrl: string | null;
  checkoutAvailable: boolean;
  portalAvailable: boolean;
};
export class TrialError extends Error {
  readonly status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
export type TrialRuntime = Record<string, string | undefined>;

export function trialConfig(env: TrialRuntime) {
  const raw = env.LINKD_TRIAL_API_URL;
  const key = env.LINKD_TRIAL_API_KEY;
  if (!raw || !key || key.length < 32)
    throw new TrialError(
      503,
      "Online trial signup is being prepared. You can explore the guided tour or book a personal demo now.",
    );
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new TrialError(503, "Trial access is temporarily unavailable.");
  }
  // The API is the authority for identity, isolated store provisioning, expiry,
  // subscription state and location entitlements. Never proxy to a browser URL.
  const local =
    env.NODE_ENV !== "production" &&
    url.protocol === "http:" &&
    ["localhost", "127.0.0.1"].includes(url.hostname);
  if (
    (!local &&
      (url.protocol !== "https:" || url.hostname !== "pos.linkd.com")) ||
    url.username ||
    url.password ||
    url.search ||
    url.hash
  ) {
    throw new TrialError(503, "Trial access is temporarily unavailable.");
  }
  return { url: url.toString().replace(/\/$/, ""), key };
}

export async function boundedText(
  stream: ReadableStream<Uint8Array> | null,
  max = MAX_BODY,
) {
  if (!stream) return "";
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > max) {
        await reader.cancel();
        throw new TrialError(413, "The request is too large.");
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const result = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }
  return new TextDecoder().decode(result);
}

function record(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new TrialError(400, "Please check your details and try again.");
  return value as Record<string, unknown>;
}
function field(value: unknown, max: number) {
  return typeof value === "string" &&
    value.trim().length <= max &&
    !/[\u0000-\u001f\u007f]/.test(value)
    ? value.trim()
    : "";
}
function password(value: unknown) {
  if (typeof value !== "string" || value.length < 12 || value.length > 128)
    throw new TrialError(400, "Use a password with 12 to 128 characters.");
  return value;
}
function email(value: unknown) {
  const valueStr = field(value, 254).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valueStr))
    throw new TrialError(400, "Enter a valid email address.");
  return valueStr;
}
export function validateTrialBody(action: TrialAction, value: unknown, now = Date.now()) {
  const plan = planAt(now);
  const body = record(value);
  if (action === "signup") {
    if (body.website)
      throw new TrialError(400, "Please check your details and try again.");
    const name = field(body.name, 120),
      storeName = field(body.storeName, 160);
    if (!name || !storeName || body.acceptTrialTerms !== true)
      throw new TrialError(
        400,
        "Enter your name and store name, and acknowledge the trial terms.",
      );
    if (body.acceptRetailerTerms !== true || body.retailerTermsVersion !== RETAILER_TERMS_VERSION)
      throw new TrialError(400, "Refresh and accept the current retailer data terms.");
    const locations = body.locations;
    if (typeof locations !== "number")
      throw new TrialError(400, "Choose your number of locations.");
    try {
      monthlyTotal(locations);
    } catch {
      throw new TrialError(400, "Choose between 1 and 100 locations.");
    }
    let onboarding: { specialty: string; annualRevenue?: string } | undefined;
    if (body.onboarding !== undefined) {
      const profile = record(body.onboarding);
      if (typeof profile.specialty !== "string" || !["fine-jewelry", "bridal", "watches", "estate", "custom-repair", "mixed"].includes(String(profile.specialty)) ||
        (profile.annualRevenue !== undefined && (typeof profile.annualRevenue !== "string" || !["not-yet", "under-500k", "500k-1m", "1m-2m", "2m-5m", "over-5m"].includes(String(profile.annualRevenue)))))
        throw new TrialError(400, "Check your business details.");
      onboarding = { specialty: String(profile.specialty), ...(profile.annualRevenue ? { annualRevenue: String(profile.annualRevenue) } : {}) };
    }
    // All commercial terms originate here, never in browser-submitted pricing.
    return {
      name,
      storeName,
      email: email(body.email),
      password: password(body.password),
      locations,
      ...(onboarding ? { onboarding } : {}),
      plan: LINKD_PLAN.key,
      trialDays: LINKD_PLAN.trialDays,
      monthlyLocationCents: plan.monthlyLocationCents,
      currency: LINKD_PLAN.currency,
      acceptTrialTerms: true,
      acceptRetailerTerms: true,
      retailerTermsVersion: RETAILER_TERMS_VERSION,
    };
  }
  if (action === "signin") {
    if (body.verificationCode !== undefined && (typeof body.verificationCode !== "string" || !/^\d{6}$/.test(body.verificationCode)))
      throw new TrialError(400, "Enter the six-digit authenticator code.");
    return { email: email(body.email), password: password(body.password), ...(body.verificationCode ? { verificationCode: body.verificationCode } : {}) };
  }
  if (action === "checkout") {
    if (body.acceptSubscription !== true)
      throw new TrialError(
        400,
        "Confirm the monthly subscription before continuing to checkout.",
      );
    return {
      acceptSubscription: true,
    };
  }
  return {};
}

export function safeWorkspaceUrl(value: unknown, env: TrialRuntime = process.env): string | null {
  if (value === null || value === undefined || value === "") return null;
  if (typeof value !== "string")
    throw new TrialError(
      502,
      "Your store could not be opened. Please try again.",
    );
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new TrialError(
      502,
      "Your store could not be opened. Please try again.",
    );
  }
  const local = env.NODE_ENV === "development" && !env.K_SERVICE &&
    url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname) &&
    url.origin === env.LINKD_TRIAL_LOCAL_WORKSPACE_ORIGIN;
  if (
    (!local && (url.protocol !== "https:" ||
    !["pos.linkd.com", "practice.linkd.com"].includes(url.hostname) ||
    Boolean(url.port))) ||
    url.username ||
    url.password ||
    url.hash
  )
    throw new TrialError(
      502,
      "Your store could not be opened. Please try again.",
    );
  // Launch URLs must be credential-free. Auth uses the product's normal sign-in.
  if (url.search)
    throw new TrialError(
      502,
      "Your store could not be opened. Please try again.",
    );
  return url.toString();
}
export function publicAccount(value: unknown, env: TrialRuntime = process.env): TrialAccount {
  const data = record(value);
  const name = field(data.name, 120),
    storeName = field(data.storeName, 160);
  if (
    !name ||
    !storeName ||
    typeof data.locations !== "number" ||
    (typeof data.monthlyLocationCents !== "number" || ![24900, 49900].includes(data.monthlyLocationCents)) ||
    (data.trialDays != null && data.trialDays !== 3 && data.trialDays !== 7) ||
    (data.trialEndsAt !== null && (typeof data.trialEndsAt !== "string" || !Number.isFinite(Date.parse(data.trialEndsAt as string)))) ||
    (data.status !== "card_required" && data.trialEndsAt === null) ||
    !["card_required", "trialing", "expired", "active", "past_due", "canceled"].includes(
      String(data.status),
    )
  )
    throw new TrialError(
      502,
      "Your account could not be loaded. Please try again.",
    );
  try {
    monthlyTotal(data.locations);
  } catch {
    throw new TrialError(
      502,
      "Your account could not be loaded. Please try again.",
    );
  }
  const status =
    data.status === "trialing" && Date.parse(data.trialEndsAt as string) <= Date.now()
      ? "expired"
      : (data.status as TrialAccount["status"]);
  return {
    name,
    storeName,
    locations: data.locations,
    monthlyLocationCents: Number(data.monthlyLocationCents),
    trialDays: data.trialDays === 7 ? 7 : 3,
    trialEndsAt: data.trialEndsAt as string | null,
    status,
    workspaceUrl: ["trialing", "active"].includes(status)
      ? safeWorkspaceUrl(data.workspaceUrl, env)
      : null,
    checkoutAvailable:
      data.checkoutAvailable === true &&
      ["card_required", "trialing", "expired", "canceled"].includes(status),
    portalAvailable: data.portalAvailable === true,
  };
}
function allowedCheckoutUrl(value: unknown, action: TrialAction) {
  if (typeof value !== "string")
    throw new TrialError(502, "Billing is temporarily unavailable.");
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new TrialError(502, "Billing is temporarily unavailable.");
  }
  const host =
    action === "checkout" ? "checkout.stripe.com" : "billing.stripe.com";
  if (
    url.protocol !== "https:" ||
    url.hostname !== host ||
    url.port ||
    url.username ||
    url.password
  )
    throw new TrialError(502, "Billing is temporarily unavailable.");
  return url.toString();
}
export function sessionFromCookie(request: Request) {
  const token =
    request.headers
      .get("cookie")
      ?.split(";")
      .map((x) => x.trim())
      .find((x) => x.startsWith(`${TRIAL_COOKIE}=`))
      ?.slice(TRIAL_COOKIE.length + 1) ?? "";
  return /^[A-Za-z0-9._~-]{32,4096}$/.test(token) ? token : "";
}
export async function trialRequest(
  action: TrialAction,
  request: Request,
  env: TrialRuntime,
  fetcher: typeof fetch = fetch,
) {
  const isRead = action === "session";
  if (request.method !== (isRead ? "GET" : "POST"))
    throw new TrialError(405, "Method not allowed.");
  if (!isRead) {
    if (
      request.headers.get("origin") !== new URL(request.url).origin ||
      request.headers.get("sec-fetch-site") === "cross-site"
    )
      throw new TrialError(403, "Please return to Linkd and try again.");
    if (!request.headers.get("content-type")?.startsWith("application/json"))
      throw new TrialError(415, "Use a JSON request.");
  }
  const session = sessionFromCookie(request);
  if (AUTH_ACTIONS.has(action) && !session)
    throw new TrialError(401, "Sign in to continue.");
  let input: unknown = {};
  if (!isRead) {
    try {
      input = JSON.parse(await boundedText(request.body));
    } catch (error) {
      if (error instanceof TrialError) throw error;
      throw new TrialError(400, "Please check your details and try again.");
    }
  }
  const body = isRead ? {} : validateTrialBody(action, input);
  const config = trialConfig(env);
  const idempotency = request.headers.get("idempotency-key");
  if (
    ["signup", "checkout"].includes(action) &&
    !/^[a-f0-9-]{36}$/i.test(idempotency ?? "")
  )
    throw new TrialError(400, "Please reload the form and try again.");
  if (action === "signup") {
    // Save the submitted interest before provisioning. This is deliberately a
    // signup REQUEST, not proof that an account, card-backed trial or payment
    // exists. A stable key makes retries safe on both sides of this handoff.
    const submitted = record(input);
    const validated = record(body);
    try {
      const receipt = await deliverIntake(env, "linkd", normalizeIntake({
        submissionId: `trial-signup:${idempotency}`,
        name: validated.name, email: validated.email, company: validated.storeName,
        locations: validated.locations, requestType: "trial-signup-request",
        sourceUrl: submitted.sourceUrl || "https://linkd.com/start",
        tracking: submitted.tracking,
        message: "Validated trial signup request submitted. Account creation, card setup, trial activation and payment are NOT confirmed by this lead. Follow up on setup and onboarding.",
      }, { brand: "linkd", form: "Trial signup request — checkout not confirmed", page: "/start" }), fetcher);
      if (receipt.enabled) await sendMetaEvent(request, env, {
        name: "Lead", id: `trial-signup:${idempotency}`, url: "https://linkd.com/start",
      }, fetcher);
    } catch {
      throw new TrialError(503, "We couldn’t confirm your signup request. Please retry with the same form.");
    }
  }
  let response: Response;
  try {
    response = await fetcher(`${config.url}/${action}`, {
      method: isRead ? "GET" : "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json",
        authorization: `Bearer ${config.key}`,
        ...(session ? { "x-linkd-trial-session": session } : {}),
        ...(idempotency ? { "idempotency-key": idempotency } : {}),
      },
      body: isRead ? undefined : JSON.stringify(body),
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(action === "signup" ? 90_000 : 20_000),
    });
  } catch (error) {
    if (env.NODE_ENV === "development") console.error("Trial connection failed", error instanceof Error ? error.message : "unknown");
    throw new TrialError(
      503,
      "We couldn’t reach your store. Please try again; your request will not be duplicated.",
    );
  }
  if (!response.ok) {
    const status = [400, 401, 403, 409, 429].includes(response.status)
      ? response.status
      : 503;
    const message =
      status === 401
        ? "Check your email, password, and authenticator code if enabled, or sign in again if your session expired."
        : status === 409
          ? "An account may already exist for this email. Try signing in."
          : status === 429
            ? "Too many attempts. Please wait a few minutes and try again."
            : "This action is temporarily unavailable. Please try again or contact Linkd support.";
    throw new TrialError(status, message);
  }
  let data: Record<string, unknown>;
  try {
    data = record(JSON.parse(await boundedText(response.body, MAX_RESPONSE)));
  } catch {
    throw new TrialError(
      502,
      "We couldn’t confirm your request. Please try again.",
    );
  }
  if (action === "signout") return { body: { ok: true }, clearCookie: true };
  if (action === "checkout" || action === "portal")
    return { body: { url: allowedCheckoutUrl(data.url, action) } };
  const account = publicAccount(data.account, env);
  if (action === "session") return { body: { account } };
  if (
    typeof data.sessionToken !== "string" ||
    !/^[A-Za-z0-9._~-]{32,4096}$/.test(data.sessionToken) ||
    typeof data.sessionExpiresAt !== "string"
  )
    throw new TrialError(
      502,
      "Your account session could not be confirmed. Please try signing in.",
    );
  const maxAge = Math.floor(
    (Date.parse(data.sessionExpiresAt) - Date.now()) / 1000,
  );
  if (!Number.isFinite(maxAge) || maxAge <= 0 || maxAge > 30 * 86400)
    throw new TrialError(
      502,
      "Your account session could not be confirmed. Please try signing in.",
    );
  return { body: { account }, session: { token: data.sessionToken, maxAge } };
}
