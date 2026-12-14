/**
 * Portfolio numbers shown across the site and the blog. This is the ONLY place
 * they live: pages import `stats`, and blog Markdown uses {{tokens}} (see
 * `fillStats`). The numbers-sync agent updates the `raw` block after each pull.
 *
 * Method (aggregates only; the per-account working file stays outside this
 * public repo, in marketing/ads-data/):
 * - Meta: Ads API, all-time (date_preset=maximum) spend at ad-account level,
 *   plus accounts no longer readable carried at their last-known figure.
 * - Google: all-time cost and conversions for every account under the manager
 *   account (MCC).
 * - Pre-2023: two engagements from the owner's records (accounts no longer
 *   shared), fixed.
 */

const raw = {
  metaSpendInr: 6_781_249,
  metaAccounts: 87,
  metaLeads: 22_394, // Meta form leads
  metaConversations: 141_339, // WhatsApp, Messenger & Instagram DM conversations started (kept out of leads)
  googleSpendInr: 2_542_774,
  googleAccounts: 16,
  googleConversions: 122_127, // calls, direction requests, form fills
  pre2023SpendInr: 1_700_000,
  pre2023Accounts: 2,
  inrPerUsd: 83.4, // rate used for the $ figures at the last sync
  metaSyncedOn: "14 Dec 2026",
  googleSyncedOn: "14 Dec 2026",
  // Case figures: one live Meta lead campaign (the "career institute" case),
  // lifetime, refreshed by the numbers-sync agent. The campaign's identity
  // stays in the private working files, never here.
  eduLeads: 3_068,
  eduCostPerLeadInr: 34.86,
  eduSpendInr: 106_940,
  eduReach: 1_704_708,
  eduSyncedOn: "14 Dec 2026",
};

/** ₹ in lakh with one decimal, e.g. 93,38,732 → "₹93.4L". */
const lakh = (inr: number) => `₹${(inr / 100_000).toFixed(1)}L`;
/** $ in thousands, rounded, e.g. 111,975 → "$112K". */
const usdK = (inr: number) => `$${Math.round(inr / raw.inrPerUsd / 1000)}K`;
const num = (n: number) => n.toLocaleString("en-US");
/** Smaller ₹ amounts in lakh with two decimals, e.g. 1,06,940 → "₹1.07L". */
const lakh2 = (inr: number) => `₹${(inr / 100_000).toFixed(2)}L`;
/** Reach in lakh with one decimal, e.g. 17,30,084 → "17.3L". */
const reachLakh = (n: number) => `${(n / 100_000).toFixed(1)}L`;
/** Small $ amounts: under $10 to the cent ("$0.42"), else to the nearest $100 ("$1,300"). */
const usd = (inr: number) => {
  const d = inr / raw.inrPerUsd;
  return d < 10 ? `$${d.toFixed(2)}` : `$${(Math.round(d / 100) * 100).toLocaleString("en-US")}`;
};

const totalSpendInr = raw.metaSpendInr + raw.googleSpendInr + raw.pre2023SpendInr;

export const stats = {
  raw,
  spend: lakh(totalSpendInr), // ₹106.9L
  spendUsd: usdK(totalSpendInr), // $128K
  leads: num(raw.metaLeads + raw.googleConversions), // 140,524
  accounts: String(raw.metaAccounts + raw.googleAccounts + raw.pre2023Accounts), // 105
  metaSpend: lakh(raw.metaSpendInr),
  metaSpendUsd: usdK(raw.metaSpendInr),
  metaAccounts: String(raw.metaAccounts),
  metaLeads: num(raw.metaLeads),
  conversations: num(raw.metaConversations), // 135,598
  googleSpend: lakh(raw.googleSpendInr),
  googleSpendUsd: usdK(raw.googleSpendInr),
  googleAccounts: String(raw.googleAccounts),
  googleConversions: num(raw.googleConversions),
  metaSyncedOn: raw.metaSyncedOn,
  googleSyncedOn: raw.googleSyncedOn,
  // Career institute case (raw.edu*)
  eduLeads: num(raw.eduLeads), // 3,068
  eduCpl: `₹${Math.round(raw.eduCostPerLeadInr)}`, // ₹35
  eduCplUsd: usd(raw.eduCostPerLeadInr), // $0.42
  eduSpend: lakh2(raw.eduSpendInr), // ₹1.07L
  eduSpendUsd: usd(raw.eduSpendInr), // $1,300
  eduReach: reachLakh(raw.eduReach), // 17.3L
  eduReachM: `${(raw.eduReach / 1_000_000).toFixed(2)}M`, // 1.73M
  eduSyncedOn: raw.eduSyncedOn,
};

export type StatKey = Exclude<keyof typeof stats, "raw">;

/**
 * Replace {{key}} tokens (e.g. {{spend}}, {{leads}}) in blog Markdown and
 * frontmatter with the current figures. Unknown tokens are left as-is so a
 * typo shows up on the page instead of silently disappearing.
 */
export function fillStats(text: string): string {
  return text.replace(/\{\{(\w+)\}\}/g, (m, k: string) =>
    k in stats && k !== "raw" ? String(stats[k as StatKey]) : m
  );
}
