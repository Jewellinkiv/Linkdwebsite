import { engagementRequest } from "../../../../integrations/meta-conversions.mjs";

export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  let runtime: Record<string, string | undefined> = {};
  try { runtime = (await import("cloudflare:workers")).env; } catch { /* local runtime */ }
  return engagementRequest(request, { ...process.env, ...runtime });
}
