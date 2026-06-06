"use client";

import Link from "next/link";
import { Send, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Welcome to the Salu Club. You are now subscribed to Delhi streetwear drop alerts.");
  };

  return (
    <footer className="bg-ink text-paper-white py-16 px-6 mt-20 border-t border-ink">
      <div className="max-w-(--page-max-width) mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Info */}
        <div className="md:col-span-2 flex flex-col justify-between">
          <div>
            <h2 className="text-heading-lg font-display tracking-wider text-paper-white mb-4">
              SALU KE KAPDE
            </h2>
            <p className="text-body-sm text-paper-white/70 max-w-sm font-medium">
              Delhi street market energy. Raw, confident, and unapologetic. We don&apos;t design for algorithms — we design for the streets. Made in India.
            </p>
          </div>
          
          <div className="mt-8 flex gap-4">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 border border-paper-white/20 rounded-full hover:bg-citra-orange hover:text-ink hover:border-ink transition-all" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 border border-paper-white/20 rounded-full hover:bg-citra-orange hover:text-ink hover:border-ink transition-all" aria-label="Twitter">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 border border-paper-white/20 rounded-full hover:bg-citra-orange hover:text-ink hover:border-ink transition-all" aria-label="YouTube">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
            </a>
          </div>
        </div>

        {/* Links Column */}
        <div>
          <h3 className="text-subheading font-display tracking-wide mb-6 uppercase text-paper-white">
            NAVIGATION
          </h3>
          <ul className="space-y-4">
            <li>
              <Link href="/shop" className="text-body-sm text-paper-white/80 hover:text-citra-orange transition-colors flex items-center gap-1 group">
                SHOP ALL <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-body-sm text-paper-white/80 hover:text-citra-orange transition-colors flex items-center gap-1 group">
                OUR STORY <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </li>
            <li>
              <Link href="/faq" className="text-body-sm text-paper-white/80 hover:text-citra-orange transition-colors flex items-center gap-1 group">
                FAQ & SUPPORT <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-body-sm text-paper-white/80 hover:text-citra-orange transition-colors flex items-center gap-1 group">
                CONTACT US <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </li>
            <li>
              <Link href="/admin" className="text-body-sm text-paper-white/40 hover:text-citra-orange transition-colors flex items-center gap-1 group">
                ADMIN BOARD <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div>
          <h3 className="text-subheading font-display tracking-wide mb-6 uppercase text-paper-white">
            GET THE DROP ALERTS
          </h3>
          <p className="text-body-sm text-paper-white/70 mb-6">
            Subscribe to receive notifications when new zines and streetwear drops launch.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="relative flex items-center">
            <input
              type="email"
              placeholder="ENTER YOUR EMAIL..."
              required
              className="bg-transparent text-paper-white border border-paper-white/40 rounded-full px-5 py-3 pr-12 w-full text-body-sm tracking-wide focus:outline-none focus:border-citra-orange transition-colors uppercase placeholder:text-paper-white/40"
            />
            <button
              type="submit"
              className="absolute right-2 p-2 bg-citra-orange text-ink rounded-full hover:opacity-90 transition-opacity"
              aria-label="Subscribe"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>

      {/* Bottom Legal Strip */}
      <div className="max-w-(--page-max-width) mx-auto mt-16 pt-8 border-t border-paper-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-caption text-paper-white/40 font-medium">
        <p>© {new Date().getFullYear()} SALU KE KAPDE. DESIGNED FOR THE STREETS. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-6">
          <Link href="/faq" className="hover:text-paper-white transition-colors">SHIPPING POLICY</Link>
          <Link href="/faq" className="hover:text-paper-white transition-colors">RETURNS & EXCHANGES</Link>
          <Link href="/faq" className="hover:text-paper-white transition-colors">TERMS OF SERVICE</Link>
          <Link href="/faq" className="hover:text-paper-white transition-colors">PRIVACY POLICY</Link>
        </div>
      </div>
    </footer>
  );
}
