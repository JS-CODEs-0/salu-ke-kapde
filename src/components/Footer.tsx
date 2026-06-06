"use client";

import Link from "next/link";
import { Send } from "lucide-react";

export default function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Welcome to the Salu Club. You are now subscribed to Delhi streetwear drop alerts.");
  };

  const navLinks = [
    { label: "SHOP ALL", href: "/shop" },
    { label: "NEW DROPS", href: "/shop?tag=new drop" },
    { label: "SALE", href: "/shop?tag=sale" },
    { label: "MEN", href: "/shop?gender=men" },
    { label: "WOMEN", href: "/shop?gender=women" },
    { label: "KIDS", href: "/shop?gender=kids" },
  ];

  const companyLinks = [
    { label: "OUR STORY", href: "/about" },
    { label: "FAQ & SUPPORT", href: "/faq" },
    { label: "CONTACT US", href: "/contact" },
    { label: "ADMIN BOARD", href: "/admin", muted: true },
  ];

  const policyLinks = [
    { label: "SHIPPING POLICY", href: "/faq" },
    { label: "RETURNS & EXCHANGES", href: "/faq" },
    { label: "TERMS OF SERVICE", href: "/faq" },
    { label: "PRIVACY POLICY", href: "/faq" },
  ];

  return (
    <footer className="bg-ink text-paper-white border-t-2 border-ink">
      <div style={{ maxWidth: "var(--page-max-width)", margin: "0 auto", padding: "80px 40px 0" }}>

        {/* ——— 4-COLUMN GRID ——— */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 pb-20 border-b border-paper-white/10">

          {/* COL 1 — Brand */}
          <div className="lg:col-span-1 flex flex-col gap-8">
            <div>
              <h2 className="text-heading-sm font-display tracking-wider text-paper-white mb-5">
                SALU KE KAPDE
              </h2>
              <p className="text-body-sm text-paper-white/55 leading-relaxed font-medium max-w-xs">
                Delhi street market energy. Raw, confident, and unapologetic. We don&apos;t design for algorithms — we design for the streets.
              </p>
            </div>

            {/* Social icons */}
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 border border-paper-white/15 rounded-full flex items-center justify-center text-paper-white/60 hover:bg-citra-orange hover:text-ink hover:border-citra-orange transition-all duration-200"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 border border-paper-white/15 rounded-full flex items-center justify-center text-paper-white/60 hover:bg-citra-orange hover:text-ink hover:border-citra-orange transition-all duration-200"
                aria-label="Twitter / X"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 border border-paper-white/15 rounded-full flex items-center justify-center text-paper-white/60 hover:bg-citra-orange hover:text-ink hover:border-citra-orange transition-all duration-200"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>

            {/* Made in India tag */}
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-citra-orange flex-shrink-0" />
              <span className="text-caption text-paper-white/40 uppercase tracking-widest">Made in India</span>
            </div>
          </div>

          {/* COL 2 — Shop */}
          <div>
            <h3 className="text-caption text-paper-white/40 uppercase tracking-[0.15em] mb-6 font-medium">
              SHOP
            </h3>
            <ul className="space-y-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-body-sm text-paper-white/65 hover:text-citra-orange transition-colors duration-150 font-medium uppercase tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 3 — Company */}
          <div>
            <h3 className="text-caption text-paper-white/40 uppercase tracking-[0.15em] mb-6 font-medium">
              COMPANY
            </h3>
            <ul className="space-y-4">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`text-body-sm hover:text-citra-orange transition-colors duration-150 font-medium uppercase tracking-wide ${
                      link.muted ? "text-paper-white/30" : "text-paper-white/65"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 4 — Newsletter */}
          <div>
            <h3 className="text-caption text-paper-white/40 uppercase tracking-[0.15em] mb-6 font-medium">
              DROP ALERTS
            </h3>
            <p className="text-body-sm text-paper-white/55 mb-6 leading-relaxed font-medium">
              Get notified first when new zines and streetwear drops go live.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  id="footer-newsletter-email"
                  placeholder="YOUR EMAIL"
                  required
                  className="w-full bg-paper-white/5 text-paper-white border border-paper-white/15 rounded-full px-5 py-3.5 pr-14 text-body-sm tracking-wide focus:outline-none focus:border-citra-orange transition-colors uppercase placeholder:text-paper-white/30 font-medium"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 bg-citra-orange text-ink rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
                  aria-label="Subscribe to newsletter"
                >
                  <Send className="w-3.5 h-3.5 stroke-[2]" />
                </button>
              </div>
              <p className="text-caption text-paper-white/25 font-medium">
                No spam. Unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>

        {/* ——— BOTTOM LEGAL BAR ——— */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
          <p className="text-caption text-paper-white/30 font-medium uppercase tracking-wide">
            © {new Date().getFullYear()} SALU KE KAPDE. DESIGNED FOR THE STREETS.
          </p>
          <div className="flex flex-wrap gap-6">
            {policyLinks.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="text-caption text-paper-white/30 hover:text-paper-white/70 transition-colors font-medium uppercase tracking-wide"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
