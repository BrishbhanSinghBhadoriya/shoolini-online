// ✅ Google Ads / GTM helpers — safe to import from client components

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";
export const GOOGLE_ADS_CONVERSION_LABEL =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || "";

/**
 * Fire the Google Ads "Lead_Submit" conversion event.
 * Called on the Thank You page (lead submitted).
 */
export function trackGoogleAdsConversion() {
  if (typeof window === "undefined") return;

  if (!window.gtag) {
    console.warn(
      "[gtag] Conversion not fired — gtag not initialized (check GTM/AW scripts in layout)"
    );
    return;
  }

  window.gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
    value: 1.0,
    currency: "INR",
  });
}
