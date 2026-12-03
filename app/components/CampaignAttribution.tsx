"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { getAttribution } from "../../integrations/attribution.mjs";

export default function CampaignAttribution() {
  const pathname = usePathname();
  const search = useSearchParams();
  useEffect(() => { getAttribution(); }, [pathname, search]);
  return null;
}
