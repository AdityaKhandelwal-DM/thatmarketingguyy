import Image from "next/image";
import Link from "next/link";
import { CONTACT_EMAIL, mailtoUrl, whatsappUrl } from "@/lib/contact";
import DesignRushBadge from "@/components/ui/DesignRushBadge";

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white/70 pt-12 md:pt-14 pb-8">
      <div className="w-full max-w-site mx-auto px-4 sm:px-6 lg:px-10">
        {/* Brand row on mobile — full width */}
        <div className="mb-8">
          <Image
            src="/logo-white.svg"
            alt="That Marketing Guy | Aditya Khandelwal"
            width={2028}
            height={780}
            unoptimized
            className="h-[52px] w-auto mb-4"
          />
          <p className="text-sm max-w-[300px] mb-2">
            Marketing, finally made clear. Performance marketing for SME owners. No agency required.
          </p>
          <p className="text-[13px] text-primary">Aditya Khandelwal</p>
          <a href={mailtoUrl("Enquiry from thatmarketingguyy.com")} className="text-[13px] text-white/80 hover:text-white transition-colors duration-[250ms] break-all">
            {CONTACT_EMAIL}
          </a>
          <div className="mt-5">
            <DesignRushBadge />
          </div>
        </div>

        {/* Links grid — 3 cols on mobile, 3 cols on desktop */}
        <div className="grid grid-cols-3 lg:grid-cols-3 gap-6 mb-8">
          <div className="flex flex-col gap-2.5">
            <h5 className="text-[11px] sm:text-[13px] text-white uppercase tracking-[.08em] font-medium mb-0.5">
              Explore
            </h5>
            {[
              { label: "Facebook Ads Expert", href: "/facebook-ads-expert" },
              { label: "Google Ads Expert",   href: "/google-ads-expert" },
              { label: "Results",   href: "/results" },
              { label: "Free Marketing Tools", href: "/free-digital-marketing-tools" },
              { label: "Free PDFs", href: "/resources" },
              { label: "Learn",     href: "/learn" },
              { label: "Blog",      href: "/blog" },
              { label: "Careers",   href: "/careers" },
            ].map((l) => (
              <Link key={l.href} href={l.href} className="text-[13px] sm:text-sm opacity-70 hover:opacity-100 hover:text-white transition-opacity duration-[250ms]">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <h5 className="text-[11px] sm:text-[13px] text-white uppercase tracking-[.08em] font-medium mb-0.5">
              Products
            </h5>
            {[
              { label: "Blueprints (soon)",    href: "/learn" },
              { label: "Masterclass (soon)",  href: "/learn" },
              { label: "Free guides (soon)",        href: "/resources" },
              { label: "Workshops (soon)",          href: "/#workshops" },
              { label: "About",             href: "/about" },
            ].map((l) => (
              <Link key={l.label} href={l.href} className="text-[13px] sm:text-sm opacity-70 hover:opacity-100 hover:text-white transition-opacity duration-[250ms]">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <h5 className="text-[11px] sm:text-[13px] text-white uppercase tracking-[.08em] font-medium mb-0.5">
              Connect
            </h5>
            {[
              { label: "WhatsApp",  href: whatsappUrl("Hi Aditya, I found you on thatmarketingguyy.com and want to talk about my ads.") },
              { label: "Email",     href: mailtoUrl("Enquiry from thatmarketingguyy.com") },
              { label: "Instagram", href: "https://www.instagram.com/that.marketingguyy/" },
              { label: "YouTube",   href: "https://www.youtube.com/@thatmarketinguy" },
              { label: "LinkedIn",  href: "https://www.linkedin.com/in/aditya-khandelwal-performance-marketer/" },
              { label: "Contact",   href: "/contact" },
            ].map((l) => (
              <Link key={l.label} href={l.href} className="text-[13px] sm:text-sm opacity-70 hover:opacity-100 hover:text-white transition-opacity duration-[250ms]">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row sm:justify-between gap-1.5 text-[12px] sm:text-[13px] text-white/50">
          <span>© {new Date().getFullYear()} thatmarketingguy · Aditya Khandelwal · Jaipur</span>
          <span className="flex gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors duration-[250ms]">Privacy policy</Link>
            <span>www.thatmarketingguyy.com</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
