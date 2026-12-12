import { schedule } from "../../integrations/shows/page.mjs";
export const dynamic = "force-dynamic";
export function GET() {
  return schedule();
}
