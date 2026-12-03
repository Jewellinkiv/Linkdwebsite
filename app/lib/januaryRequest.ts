import { trackAcceptedLead } from "../../integrations/meta-pixel.mjs";
import { getAttribution } from "../../integrations/attribution.mjs";
type JanuaryRequest = {
  submissionId?: string;
  requestType: "reminder" | "trial-demo" | "onboarding";
  name: FormDataEntryValue | null;
  email: FormDataEntryValue | null;
  company: FormDataEntryValue | null;
  locations?: string;
  website?: FormDataEntryValue | null;
  sourceUrl: string;
};

export async function sendJanuaryRequest(input: JanuaryRequest, send: typeof fetch = fetch): Promise<string> {
  // Explicitly select contact fields: account passwords and payment details never enter a lead email.
  const response = await send("/api/inquiry", {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ tracking: getAttribution(), submissionId: input.submissionId, requestType: input.requestType, name: input.name, email: input.email,
      company: input.company, locations: input.locations || "", website: input.website || "",
      preferredTiming: "January 2027", preferredContact: "Email", sourceUrl: input.sourceUrl,
      notes: input.requestType === "onboarding" ? "Please add my store to the priority onboarding list. Contact me in January 2027 to discuss white-glove onboarding, migration planning and a start timeline. I have not started a trial or subscription. Please confirm scheduling with me." : input.requestType === "reminder" ? "Please email me in January 2027. No trial or demo booking requested." : "Please arrange a January 2027 demo. Trial signup is in progress; checkout and billing are not confirmed by this request." }),
  });
  const result = await response.json() as { message?: string };
  if (!response.ok) throw new Error(result.message || "We couldn’t save your January request. Please try again.");
  trackAcceptedLead(response);
  return result.message || "Your January request was sent.";
}
