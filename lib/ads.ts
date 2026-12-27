/*
 * Google Tag Manager + Google Ads conversion signals.
 *
 * GTM container GTM-K65FWLMV loads on every page. The site only pushes events
 * to the dataLayer; the Google Ads tags inside GTM listen for them:
 *   lead_submit     → "Lead – Form submit"   (Primary; carries user_data for enhanced conversions)
 *   whatsapp_click  → "Lead – WhatsApp click" (Secondary)
 * Google Ads account 589-465-0900, conversion ID AW-18651605392.
 */

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-K65FWLMV";

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

function push(data: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(data);
}

/** Primary conversion: the audit form was submitted. Sends enhanced-conversion data. */
export function trackLead(user: { email?: string; phone?: string }) {
  const user_data: Record<string, string> = {};
  if (user.email) user_data.email = user.email.trim().toLowerCase();
  if (user.phone) user_data.phone_number = user.phone.replace(/[^\d+]/g, "");
  push({ event: "lead_submit", user_data });
}

/** Secondary conversion: a WhatsApp button was clicked. */
export function trackWhatsAppClick() {
  push({ event: "whatsapp_click" });
}

const GCLID_KEY = "tmg_gclid";

/** Keep the Google click ID for the visit, so it can travel with the lead. */
export function rememberGclid() {
  try {
    const id = new URLSearchParams(window.location.search).get("gclid");
    if (id) sessionStorage.setItem(GCLID_KEY, id);
  } catch {}
}

export function getGclid() {
  try {
    return sessionStorage.getItem(GCLID_KEY) || "";
  } catch {
    return "";
  }
}
