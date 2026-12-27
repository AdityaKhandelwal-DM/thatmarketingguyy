import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import ScrollReveal from "@/components/ui/ScrollReveal";
import LeadPopup from "@/components/lead/LeadPopup";
import { GtmScript, GtmNoScript } from "@/components/analytics/GoogleTagManager";
import { CONTACT_EMAIL } from "@/lib/contact";
import "./globals.css";
import { stats } from "@/lib/stats";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.thatmarketingguyy.com"),
  title: {
    default: "That Marketing Guy | Meta & Google Ads Consultant",
    template: "%s | That Marketing Guy",
  },
  description:
    `That Marketing Guy is Aditya Khandelwal, a Meta and Google Ads consultant for small businesses worldwide. ${stats.spendUsd}+ managed, ${stats.leads} leads, 8.2× best ROAS.`,
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "thatmarketingguy",
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/og-card.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

const BASE = "https://www.thatmarketingguyy.com";

// One linked graph so Google reads the brand, its founder and the site as
// connected entities (Organization logo, Person, WebSite with site name).
const sameAsPerson = [
  "https://www.instagram.com/that.marketingguyy/",
  "https://www.youtube.com/@thatmarketinguy",
  "https://www.linkedin.com/in/aditya-khandelwal-performance-marketer/",
  "https://www.upwork.com/freelancers/~0138bae49ebd5c0484",
  "https://www.fiverr.com/adityakads",
  "https://clutch.co/profile/marketing-guy-1",
  "https://www.designrush.com/agency/profile/that-marketing-guyy",
];

const siteLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      // People search the brand with spaces ("that marketing guy"), so that
      // spelling is the name and the one-word forms are alternates.
      "@type": "WebSite",
      "@id": `${BASE}/#website`,
      name: "That Marketing Guy",
      alternateName: ["thatmarketingguy", "thatmarketingguyy", "Aditya Khandelwal"],
      url: `${BASE}/`,
      inLanguage: "en",
      publisher: { "@id": `${BASE}/#organization` },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${BASE}/#organization`,
      name: "That Marketing Guy",
      alternateName: ["thatmarketingguy", "thatmarketingguyy"],
      url: BASE,
      logo: {
        "@type": "ImageObject",
        "@id": `${BASE}/#logo`,
        url: `${BASE}/icon.png`,
        width: 512,
        height: 512,
        caption: "That Marketing Guy",
      },
      image: `${BASE}/images/og-card.png`,
      email: CONTACT_EMAIL,
      founder: { "@id": `${BASE}/#person` },
      areaServed: ["US", "GB", "AE", "AU", "SG", "IN"],
      address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressCountry: "IN" },
      serviceType: ["Meta Ads Management", "Google Ads Management", "Local SEO"],
      knowsAbout: ["Facebook Ads", "Instagram Ads", "Meta Ads", "Google Ads", "Performance Max", "Local SEO"],
      priceRange: "₹₹",
      sameAs: [
        "https://www.instagram.com/that.marketingguyy/",
        "https://www.youtube.com/@thatmarketinguy",
        "https://clutch.co/profile/marketing-guy-1",
        "https://www.designrush.com/agency/profile/that-marketing-guyy",
      ],
    },
    {
      "@type": "Person",
      "@id": `${BASE}/#person`,
      name: "Aditya Khandelwal",
      jobTitle: "Performance Marketing Consultant",
      email: `mailto:${CONTACT_EMAIL}`,
      url: `${BASE}/about`,
      image: `${BASE}/images/aditya-square.webp`,
      worksFor: { "@id": `${BASE}/#organization` },
      sameAs: sameAsPerson,
      address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressCountry: "IN" },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <GtmNoScript />
        <GtmScript />
        <ScrollReveal />
        {children}
        <LeadPopup />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteLd) }}
        />
      </body>
    </html>
  );
}
