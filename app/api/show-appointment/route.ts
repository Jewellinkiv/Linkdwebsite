import { appointment } from "../../../integrations/shows/appointment.mjs";

export async function POST(request: Request) {
  const { env } = await import("cloudflare:workers");
  return appointment(request, env);
}
