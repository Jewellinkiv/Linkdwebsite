import { NextResponse } from "next/server";
import {
  trialRequest,
  TrialError,
  TRIAL_COOKIE,
  type TrialAction,
} from "../../../lib/trial/gateway";
const actions = new Set([
  "signup",
  "signin",
  "session",
  "signout",
  "checkout",
  "portal",
]);
export const dynamic = "force-dynamic";
async function handle(
  request: Request,
  context: { params: Promise<{ action: string }> },
) {
  const { action } = await context.params;
  const headers = {
    "Cache-Control": "no-store, private",
    Vary: "Cookie",
    "X-Content-Type-Options": "nosniff",
  };
  if (!actions.has(action))
    return NextResponse.json(
      { message: "Not found." },
      { status: 404, headers },
    );
  try {
    let runtime: Record<string, string | undefined> = {};
    try {
      runtime = (await import("cloudflare:workers")).env;
    } catch {
      /* Local Next runtime. */
    }
    const result = await trialRequest(action as TrialAction, request, {
      ...process.env,
      ...runtime,
    });
    const response = NextResponse.json(result.body, { headers });
    if ("session" in result && result.session)
      response.cookies.set(TRIAL_COOKIE, result.session.token, {
        httpOnly: true,
        secure: new URL(request.url).protocol === "https:",
        sameSite: "lax",
        path: "/",
        maxAge: result.session.maxAge,
      });
    if ("clearCookie" in result)
      response.cookies.set(TRIAL_COOKIE, "", {
        httpOnly: true,
        secure: new URL(request.url).protocol === "https:",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
      });
    return response;
  } catch (error) {
    const status = error instanceof TrialError ? error.status : 503;
    const response = NextResponse.json(
      {
        message:
          error instanceof TrialError
            ? error.message
            : "Trial access is temporarily unavailable. Please try again.",
      },
      { status, headers },
    );
    if (status === 401)
      response.cookies.set(TRIAL_COOKIE, "", {
        httpOnly: true,
        secure: new URL(request.url).protocol === "https:",
        sameSite: "lax",
        path: "/",
        maxAge: 0,
      });
    return response;
  }
}
export const POST = handle;
export const GET = handle;
