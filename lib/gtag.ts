// ✅ Google Ads (gtag) helpers — safe to import from client components

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GOOGLE_ADS_ID =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "";

export const GOOGLE_ADS_CONVERSION_LABEL =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || "";

/**
 * Fire a Google Ads conversion event (lead/enquiry submit).
 * Works only when the Google tag (AW-XXXX) is configured in .env.local.
 */
export function trackGoogleAdsConversion() {
  if (typeof window === "undefined") return;

  if (!GOOGLE_ADS_ID || !window.gtag) {
    console.warn(
      "[gtag] Google Ads conversion not fired — set NEXT_PUBLIC_GOOGLE_ADS_ID / NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL in .env.local"
    );
    return;
  }

  window.gtag("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
  });
}
