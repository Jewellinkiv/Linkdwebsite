/** Cloudflare Worker entry point for the Linkd marketing site. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import { measurementRequest, documentDimensions, recordMeasurement } from "../integrations/site-measurement.mjs";
import { metaLeadRequest } from "../integrations/meta-leads.mjs";
import { recoverMetaLeads } from "../integrations/meta-lead-recovery.mjs";

interface Env {
  ASSETS: {
    fetch(input: Request | string | URL, init?: RequestInit): Promise<Response>;
  };
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/site-measurement") return measurementRequest(request, env);
    if (url.pathname === "/api/meta/leads") return metaLeadRequest(request, env);
    if (url.pathname === "/api/meta/leads/recover") return recoverMetaLeads(request, env);

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    const response = await handler.fetch(request, env, ctx);
    const measured = documentDimensions(request, response);
    if (measured) ctx.waitUntil(recordMeasurement(env, measured, "document"));
    // Scheduled content must be evaluated at request time, including RSC navigation
    // and pre-release 404 responses. No CDN/browser cache can delay a release.
    if (url.pathname === "/" || url.pathname === "/blog" || url.pathname.startsWith("/blog/") || url.pathname === "/sitemap.xml") {
      const headers = new Headers(response.headers);
      headers.set("Cache-Control", "no-store");
      return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    }
    return response;
  },
};

export default worker;
