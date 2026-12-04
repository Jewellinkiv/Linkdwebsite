import { pageViewRequest } from "../../../../integrations/meta-conversions.mjs";

export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  let runtime: Record<string, string | undefined> = {};
  try { runtime = (await import("cloudflare:workers")).env; } catch { /* local runtime */ }
  return pageViewRequest(request, { ...process.env, ...runtime });
}
