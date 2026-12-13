import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import ScrollReveal from "@/components/ui/ScrollReveal";
import LeadPopup from "@/components/lead/LeadPopup";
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
    default: "Meta & Google Ads Consultant for Small Business | Aditya K",
    template: "%s | thatmarketingguy",
  },
  description:
    `I run Meta and Google Ads for small businesses worldwide. ${stats.spendUsd}+ managed, ${stats.leads} leads, 8.2× best ROAS.`,
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "thatmarketingguy",
    type: "website",
    locale: "en_US",
    images: [{ url: "/images/og-card.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aditya Khandelwal",
  jobTitle: "Performance Marketing Consultant",
  email: `mailto:${CONTACT_EMAIL}`,
  url: "https://www.thatmarketingguyy.com",
  image: "https://www.thatmarketingguyy.com/images/aditya-square.webp",
  sameAs: [
    "https://www.instagram.com/that.marketingguyy/",
    "https://www.youtube.com/@thatmarketinguy",
    "https://www.linkedin.com/in/aditya-khandelwal-performance-marketer/",
    "https://www.upwork.com/freelancers/~0138bae49ebd5c0484",
    "https://www.fiverr.com/adityakads",
    "https://clutch.co/profile/marketing-guy-1",
    "https://www.designrush.com/agency/profile/that-marketing-guyy",
  ],
  address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressCountry: "IN" },
};

// Site name for Google's results. People search the brand with spaces
// ("that marketing guy"), so that spelling is the name and the one-word
// forms are alternates.
const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "That Marketing Guy",
  alternateName: ["thatmarketingguy", "thatmarketingguyy", "Aditya Khandelwal"],
  url: "https://www.thatmarketingguyy.com/",
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "thatmarketingguy",
  alternateName: "That Marketing Guy",
  url: "https://www.thatmarketingguyy.com",
  founder: { "@type": "Person", name: "Aditya Khandelwal" },
  areaServed: ["US", "GB", "AE", "AU", "SG", "IN"],
  address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressCountry: "IN" },
  serviceType: ["Meta Ads Management", "Google Ads Management", "Local SEO"],
  priceRange: "₹₹",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <ScrollReveal />
        {children}
        <LeadPopup />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
      </body>
    </html>
  );
}
