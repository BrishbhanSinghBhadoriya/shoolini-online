"use client";

import { useEffect } from "react";
import { trackGoogleAdsConversion } from "@/lib/gtag";

/**
 * ✅ Event snippet for Lead_Submit conversion (Google Ads).
 * Rendered on the Thank You page — fires once on page load.
 */
export default function GoogleAdsConversion() {
  useEffect(() => {
    trackGoogleAdsConversion();
  }, []);

  return null;
}
