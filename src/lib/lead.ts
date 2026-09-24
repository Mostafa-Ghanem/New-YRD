/**
 * Lead submission to the Google Sheets web app (see integrations/google-sheets).
 * Attribution (UTM / click IDs) is captured on first landing and persisted for the session.
 */
const ENDPOINT = import.meta.env.VITE_SHEETS_ENDPOINT as string | undefined;
const ATTR_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
];
const ATTR_STORE = "yrd_attr";

export type Lead = Record<string, string | number | undefined>;

export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    const qp = new URLSearchParams(window.location.search);
    const found: Record<string, string> = {};
    ATTR_KEYS.forEach((k) => {
      const v = qp.get(k);
      if (v) found[k] = v;
    });
    if (Object.keys(found).length) {
      found.referrer = document.referrer;
      sessionStorage.setItem(ATTR_STORE, JSON.stringify(found));
    } else if (!sessionStorage.getItem(ATTR_STORE)) {
      sessionStorage.setItem(ATTR_STORE, JSON.stringify({ referrer: document.referrer }));
    }
  } catch {
    /* storage unavailable */
  }
}

function attribution(): Record<string, string> {
  try {
    return JSON.parse(sessionStorage.getItem(ATTR_STORE) || "{}");
  } catch {
    return {};
  }
}

export const leadsEnabled = !!ENDPOINT;

/** Returns true when the lead was handed to the endpoint. */
export async function submitLead(source: string, lead: Lead): Promise<boolean> {
  if (!ENDPOINT) return false;
  const payload = { ...attribution(), ...lead, source, page: window.location.href };
  // text/plain avoids a CORS preflight, which Apps Script cannot answer.
  await fetch(ENDPOINT, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const w = window as unknown as { dataLayer?: unknown[] };
  (w.dataLayer ||= []).push({ event: "generate_lead", lead_source: source });
  return true;
}
