import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { CONTACT_EMAIL, mailtoUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "What thatmarketingguyy.com collects, why, who it's shared with, and how to ask for your details to be deleted.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "11 December 2026";

const sections: { h: string; p: React.ReactNode[] }[] = [
  {
    h: "Who runs this site",
    p: [
      <>
        thatmarketingguyy.com is run by Aditya Khandelwal, a performance marketing consultant based in Jaipur,
        India (&ldquo;I&rdquo;, &ldquo;me&rdquo;). For anything about your data, email{" "}
        <a href={mailtoUrl("Privacy request")}>{CONTACT_EMAIL}</a>.
      </>,
    ],
  },
  {
    h: "What I collect",
    p: [
      <>
        <strong>Details you choose to send.</strong> The contact and audit forms on this site don&apos;t store
        anything on my servers. When you press send, they open WhatsApp (or your email app) with your answers
        filled in: typically your name, business name, phone or WhatsApp number, email, country, the services you
        are interested in, your monthly ad budget and any answers you gave on the page. I receive them only if you
        send that message.
      </>,
      <>
        <strong>Ad click information.</strong> If you arrive from a Google ad, the page keeps Google&apos;s click
        ID (gclid) in your browser for that visit and includes it in your message, so I can tell which ad brought
        you. On ad landing pages, the Google Ads tag may set cookies to measure whether a visit led to an enquiry.
      </>,
      <>
        <strong>Basic server logs.</strong> The site is hosted on Vercel, which records standard technical data
        such as IP address, browser type and the pages requested, to keep the site running and secure.
      </>,
      <>The free calculators run entirely in your browser. Numbers you type into them are not sent anywhere.</>,
    ],
  },
  {
    h: "How I use it",
    p: [
      <>
        To reply to your enquiry, prepare the audit or proposal you asked for, and follow up about it. To measure
        which ads and pages bring enquiries, so I spend my own ad budget sensibly. I don&apos;t sell your details,
        and I don&apos;t add you to a mailing list without asking.
      </>,
    ],
  },
  {
    h: "Who else handles it",
    p: [
      <>
        <strong>WhatsApp (Meta)</strong> or your email provider, when you send a message.{" "}
        <strong>Google</strong>, through the Google Ads tag on ad landing pages, under{" "}
        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
          Google&apos;s privacy policy
        </a>
        . <strong>Vercel</strong>, which hosts the site. Each of them processes data under its own terms.
      </>,
    ],
  },
  {
    h: "How long I keep it",
    p: [
      <>
        Enquiries stay in my WhatsApp and email for as long as we are in touch, and for up to two years after the
        last conversation unless you ask me to delete them sooner. If you become a client, records needed for
        invoicing are kept as long as the law requires.
      </>,
    ],
  },
  {
    h: "Your choices",
    p: [
      <>
        You can ask what I hold about you, ask me to correct it, or ask me to delete it, by emailing{" "}
        <a href={mailtoUrl("Privacy request")}>{CONTACT_EMAIL}</a>. I&apos;ll reply within 30 days. You can block
        or clear cookies in your browser settings, and turn off personalised Google ads at{" "}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
          adssettings.google.com
        </a>
        .
      </>,
    ],
  },
  {
    h: "Changes",
    p: [<>If this policy changes, the new version will be posted here with a new date.</>],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="py-14 md:py-20">
        <article className="max-w-[720px] mx-auto px-4 sm:px-6 [&_a]:text-primary [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2">
          <h1 className="text-[clamp(30px,4vw,44px)] font-bold leading-[1.1]">Privacy policy</h1>
          <p className="mt-3 text-[14px] text-text-secondary">Last updated {UPDATED}</p>
          {sections.map((s) => (
            <section key={s.h} className="mt-10">
              <h2 className="text-[21px] font-bold">{s.h}</h2>
              {s.p.map((x, i) => (
                <p key={i} className="mt-3 text-[16px] leading-[1.75] text-text-secondary">
                  {x}
                </p>
              ))}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </>
  );
}
