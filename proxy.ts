import { NextResponse } from "next/server";

const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

export function proxy(request: Request) {
  const url = new URL(request.url);
  // One canonical host keeps the HttpOnly signup session available after Stripe
  // returns to /account, including visitors who enter through www.
  if (url.hostname === "www.linkd.com") {
    url.hostname = "linkd.com";
    url.protocol = "https:";
    return NextResponse.redirect(url, 308);
  }
  const response = NextResponse.next();

  for (const [key, value] of Object.entries(securityHeaders)) {
    response.headers.set(key, value);
  }

  return response;
}

export const config = {
  matcher: ["/((?!assets/).*)"],
};
