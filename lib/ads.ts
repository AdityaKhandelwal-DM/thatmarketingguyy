/*
 * Google Ads conversion tracking for the paid landing pages (/uae/*).
 *
 * Nothing loads until the IDs exist. When Aditya's own Google Ads account is
 * set up, add these in Vercel → Settings → Environment Variables:
 *   NEXT_PUBLIC_GADS_ID           e.g. AW-123456789   (Google tag ID)
 *   NEXT_PUBLIC_GADS_LEAD_LABEL   label of the "Lead – Form submit" action (Primary)
 *   NEXT_PUBLIC_GADS_WA_LABEL     label of the "Lead – WhatsApp click" action (Secondary)
 * then redeploy. Until then every call below is a no-op.
 */

export const GADS_ID = process.env.NEXT_PUBLIC_GADS_ID || "";
const LEAD_LABEL = process.env.NEXT_PUBLIC_GADS_LEAD_LABEL || "";
const WA_LABEL = process.env.NEXT_PUBLIC_GADS_WA_LABEL || "";

type Gtag = (...args: unknown[]) => void;

function gtag(): Gtag | null {
  if (typeof window === "undefined") return null;
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  return GADS_ID && typeof g === "function" ? g : null;
}

/** Primary conversion: the audit form was submitted. Sends enhanced-conversion data. */
export function trackLead(user: { email?: string; phone?: string }) {
  const g = gtag();
  if (!g || !LEAD_LABEL) return;
  const user_data: Record<string, string> = {};
  if (user.email) user_data.email = user.email.trim().toLowerCase();
  if (user.phone) user_data.phone_number = user.phone.replace(/[^\d+]/g, "");
  if (Object.keys(user_data).length) g("set", "user_data", user_data);
  g("event", "conversion", { send_to: `${GADS_ID}/${LEAD_LABEL}` });
}

/** Secondary conversion: a WhatsApp button was clicked. */
export function trackWhatsAppClick() {
  const g = gtag();
  if (!g || !WA_LABEL) return;
  g("event", "conversion", { send_to: `${GADS_ID}/${WA_LABEL}` });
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
