import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Free Meta & Google Ads Audit for UAE Businesses | thatmarketingguy" },
  description:
    "Check your ad account in six questions, then get a free audit of your Meta or Google Ads from a senior specialist. For businesses in Dubai, Abu Dhabi and Sharjah.",
  alternates: { canonical: "/uae/hire" },
  // Paid-traffic landing page (Google Ads final URL). Never indexed, never in
  // the sitemap, so it can't compete with the organic service pages.
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
