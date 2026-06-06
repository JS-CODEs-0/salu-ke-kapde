"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingBag, User, Menu, X } from "lucide-react";
import { useStore } from "@/lib/store";

export default function Navbar() {
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const cart = useStore((state) => state.cart);
  const cartShake = useStore((state) => state.cartShake);
  const isHydrated = useStore((state) => state.isHydrated);

  const totalItems = isHydrated ? cart.reduce((acc, item) => acc + item.quantity, 0) : 0;

  const links = [
    { label: "HOME", path: "/" },
    { label: "SHOP", path: "/shop" },
    { label: "ABOUT", path: "/about" },
    { label: "FAQ", path: "/faq" },
    { label: "CONTACT", path: "/contact" },
  ];

  return (
    <>
      {/* ——— FLOATING PILL NAV ——— */}
      <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <div
          className="pointer-events-auto flex items-center justify-between gap-8 bg-cream-card border border-ink/15 px-6 rounded-full-2 transition-all duration-300"
          style={{
            width: "100%",
            maxWidth: "var(--page-max-width)",
            height: "var(--nav-height)",
          }}
        >
          {/* ——— LOGO ——— */}
          <Link
            href="/"
            className="text-heading-sm font-display tracking-wider text-ink select-none shrink-0 hover:text-citra-orange transition-colors duration-200"
            aria-label="Salu Ke Kapde — Home"
          >
            SALU KE KAPDE
          </Link>

          {/* ——— DESKTOP NAV LINKS ——— */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
            {links.map((link, idx) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={idx}
                  href={link.path}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`relative py-2 text-body-sm font-medium tracking-wide transition-colors duration-150 ${
                    isActive ? "text-ink" : "text-ink/60 hover:text-ink"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}

                  {/* Animated underline on hover */}
                  {hoveredIndex === idx && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-citra-orange"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      style={{ originX: 0 }}
                      transition={{ duration: 0.18 }}
                    />
                  )}

                  {/* Active dot */}
                  {isActive && hoveredIndex !== idx && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-citra-orange" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ——— ACTIONS ——— */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Account */}
            <Link
              href="/account"
              className={`hidden md:flex p-2 rounded-full transition-colors ${
                pathname === "/account" ? "text-citra-orange" : "text-ink/60 hover:text-ink"
              }`}
              title="My Account"
              aria-label="My Account"
            >
              <User className="w-5 h-5 stroke-[1.75]" />
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative p-2" title="Cart" aria-label="Shopping Cart">
              <motion.div
                animate={cartShake ? { x: [0, -4, 4, -4, 4, 0] } : {}}
                transition={{ duration: 0.3 }}
                className="text-ink/60 hover:text-ink transition-colors"
              >
                <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-citra-orange text-[9px] font-bold text-ink border border-ink/10">
                    {totalItems}
                  </span>
                )}
              </motion.div>
            </Link>

            {/* CTA — Desktop */}
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center bg-citra-orange text-ink text-body-sm font-medium px-5 py-2.5 rounded-full-2 hover:opacity-90 active:scale-95 transition-all uppercase tracking-wide select-none border border-ink/10"
            >
              SHOP NOW
            </Link>

            {/* Hamburger — Mobile */}
            <button
              className="md:hidden p-2 text-ink/70 hover:text-ink transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* ——— MOBILE MENU OVERLAY ——— */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex flex-col bg-cream-card pt-28 px-6 pb-10">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {links.map((link, idx) => (
              <Link
                key={idx}
                href={link.path}
                onClick={() => setMobileOpen(false)}
                className={`py-4 border-b border-ink/10 text-heading-sm font-display tracking-wider transition-colors ${
                  pathname === link.path ? "text-citra-orange" : "text-ink hover:text-citra-orange"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-8">
            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="btn-primary justify-center text-center"
            >
              SHOP COLLECTION
            </Link>
            <div className="flex gap-4 justify-center">
              <Link href="/account" onClick={() => setMobileOpen(false)} className="p-3 border border-ink/20 rounded-full text-ink hover:text-citra-orange transition-colors">
                <User className="w-5 h-5" />
              </Link>
              <Link href="/cart" onClick={() => setMobileOpen(false)} className="relative p-3 border border-ink/20 rounded-full text-ink hover:text-citra-orange transition-colors">
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-citra-orange text-[9px] font-bold text-ink">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
