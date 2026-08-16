export const GOOGLE_ADS_ID = "AW-16474759584";
export const QUOTE_CONVERSION_LABEL = "VgCqCKD3ltQcEKDD4689";
export const WHATSAPP_CONVERSION_LABEL = "lvurCKPv3t4cEKDD4689";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
  }
}

function pushDataLayer(payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

export function trackQuoteSuccess(meta: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${QUOTE_CONVERSION_LABEL}`,
  });
  pushDataLayer({ event: "yrd_quote_success", ...meta });
}

export function trackWhatsAppClick(meta: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", "conversion", {
    send_to: `${GOOGLE_ADS_ID}/${WHATSAPP_CONVERSION_LABEL}`,
    value: 1,
    currency: "EGP",
  });
  pushDataLayer({ event: "yrd_whatsapp_click", ...meta });
}

export function collectAttribution() {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  const keys = [
    "gclid",
    "gbraid",
    "wbraid",
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ] as const;
  return Object.fromEntries(keys.map((key) => [key, p.get(key) || ""]).filter(([, value]) => value));
}
